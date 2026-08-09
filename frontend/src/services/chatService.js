import { api, USE_MOCK } from './apiClient'
import { chatMock } from './mock/chatMock'
import { geminiService, isGeminiConfigured } from './geminiService'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

// ─── Supabase chat helpers ────────────────────────────────────────────────────

async function getCurrentUserId() {
  if (!isSupabaseConfigured || !supabase) return null
  const { data } = await supabase.auth.getUser()
  return data?.user?.id || null
}

async function saveMessageToSupabase(userId, sessionId, role, content) {
  if (!isSupabaseConfigured || !supabase || !userId) return null
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        session_id: sessionId,
        user_id: userId,
        role,
        content,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()
    if (error) console.warn('Could not save chat message to Supabase:', error.message)
    return data
  } catch (e) {
    console.warn('Supabase chat save error:', e)
    return null
  }
}

async function getOrCreateSession(userId) {
  if (!isSupabaseConfigured || !supabase || !userId) return null
  try {
    // Try to get the most recent active session
    const { data: existing } = await supabase
      .from('chat_sessions')
      .select('id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (existing) return existing.id

    // Create new session
    const { data: created } = await supabase
      .from('chat_sessions')
      .insert({ user_id: userId })
      .select('id')
      .single()

    return created?.id || null
  } catch {
    return null
  }
}

// ─── Exported service ─────────────────────────────────────────────────────────

export const chatService = {
  async getHistory() {
    if (USE_MOCK || (!isSupabaseConfigured && !isGeminiConfigured)) {
      return chatMock.getHistory()
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const userId = await getCurrentUserId()
        if (!userId) return []

        const { data, error } = await supabase
          .from('chat_messages')
          .select('id, role, content, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: true })
          .limit(100)

        if (!error && data) {
          return data.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            timestamp: m.created_at,
          }))
        }
      } catch (e) {
        console.warn('Could not fetch chat history:', e)
      }
    }

    return []
  },

  async getSuggestedQuestions() {
    // Always return static suggestions (no API needed)
    return [
      "What's the best workout for fat loss?",
      'How many calories should I eat to build muscle?',
      'Can you create a 7-day meal plan for me?',
      "What's a good morning routine to boost energy?",
      'How do I track my fitness progress effectively?',
    ]
  },

  async sendMessage(content, userContext = {}) {
    // ── Gemini path ────────────────────────────────────────────────────────────
    if (isGeminiConfigured && !USE_MOCK) {
      try {
        const userId = await getCurrentUserId()
        const sessionId = await getOrCreateSession(userId)

        // Persist user message
        const userMsg = {
          id: `u_${Date.now()}`,
          role: 'user',
          content,
          timestamp: new Date().toISOString(),
        }
        await saveMessageToSupabase(userId, sessionId, 'user', content)

        // Get AI response
        const aiText = await geminiService.sendMessage(content, userContext)

        // Persist AI response
        const assistantMsg = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: aiText,
          timestamp: new Date().toISOString(),
        }
        await saveMessageToSupabase(userId, sessionId, 'assistant', aiText)

        return { userMessage: userMsg, assistantMessage: assistantMsg }
      } catch (e) {
        console.error('Gemini error:', e)
        // Fall through to mock if Gemini fails
      }
    }

    // ── Mock path ──────────────────────────────────────────────────────────────
    if (USE_MOCK) return chatMock.sendMessage(content)

    // ── Backend API path ───────────────────────────────────────────────────────
    return api.post('/chat/message', { content })
  },

  async clearConversation() {
    // Clear in-memory Gemini history
    if (isGeminiConfigured) {
      geminiService.clearHistory()
    }

    if (USE_MOCK) return chatMock.clearConversation()

    if (isSupabaseConfigured && supabase) {
      try {
        const userId = await getCurrentUserId()
        if (userId) {
          // Delete all sessions for this user (cascades to messages)
          await supabase.from('chat_sessions').delete().eq('user_id', userId)
        }
      } catch (e) {
        console.warn('Could not clear chat history from Supabase:', e)
      }
    }

    return { message: 'Conversation cleared' }
  },
}
