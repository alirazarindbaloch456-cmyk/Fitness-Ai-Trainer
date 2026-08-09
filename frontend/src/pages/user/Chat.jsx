import React, { useState, useEffect, useRef } from 'react'
import { Sparkles, Send, Bot, User, Trash2, Dumbbell, Utensils, Activity, ChevronRight, Zap } from 'lucide-react'
import { chatService } from '@/services/chatService'
import { Avatar } from '@/components/ui/avatar'
import { useToast } from '@/context/ToastContext'
import { useAuth } from '@/context/AuthContext'

export default function Chat() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const messagesEndRef = useRef(null)
  const toast = useToast()

  const suggestedPrompts = [
    'Suggest a 20-min leg workout',
    'Analyze my current macro intake',
    'How do I break a weight plateau?',
    'What should I eat post-workout today?',
  ]

  useEffect(() => {
    async function load() {
      try {
        const history = await chatService.getHistory()
        setMessages(history || [])
      } catch (err) {
        console.error(err)
      } finally {
        setInitialLoading(false)
      }
    }
    load()
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async (textToSend) => {
    const query = textToSend || input
    if (!query.trim() || loading) return

    const userMsg = { id: `u_${Date.now()}`, role: 'user', content: query, timestamp: new Date().toISOString() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await chatService.sendMessage(query, user || {})
      if (res?.assistantMessage) {
        setMessages((prev) => [...prev, res.assistantMessage])
      }
    } catch (err) {
      toast.error('Failed to receive response from AI Coach')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = async () => {
    await chatService.clearConversation()
    setMessages([])
    toast.info('Conversation history cleared')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-130px)] pb-6">
      
      {/* MAIN CHAT AREA (8 Cols on desktop) */}
      <div className="lg:col-span-8 flex flex-col bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-card overflow-hidden">
        
        {/* Chat Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 p-4 px-6 bg-slate-50/50 dark:bg-navy-950/50">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                <Bot className="h-5 w-5" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#151D2E]" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">FitAI Intelligent Coach</h2>
              <span className="text-[10px] font-semibold text-emerald-500">Online • Context Synchronized</span>
            </div>
          </div>

          <button
            onClick={handleClear}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-white transition-colors"
            title="Clear Chat"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {initialLoading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-16 w-3/4 rounded-2xl skeleton" />
              <div className="h-16 w-1/2 rounded-2xl skeleton ml-auto" />
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="h-16 w-16 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 ring-1 ring-emerald-500/20">
                <Sparkles className="h-8 w-8 animate-pulse" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">Ask your AI Fitness Coach</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                Get real-time exercise corrections, meal macro analysis, and personalized workout suggestions.
              </p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div
                  className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-slate-800 text-white'
                      : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  }`}
                >
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div
                  className={`rounded-2xl p-4 text-xs font-medium leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-emerald-500 text-white shadow-emerald-sm'
                      : 'bg-slate-100 dark:bg-navy-950 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-navy-950 p-4 border border-slate-200/60 dark:border-slate-800 flex items-center gap-1.5">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-6 py-2 flex items-center gap-2 overflow-x-auto border-t border-slate-100 dark:border-slate-800/60">
          {suggestedPrompts.map((prompt, pIdx) => (
            <button
              key={pIdx}
              onClick={() => handleSend(prompt)}
              className="whitespace-nowrap rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-emerald-500/10 hover:text-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-white dark:bg-[#151D2E]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI Coach anything about training, diet, or recovery..."
            className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="h-11 w-11 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 flex items-center justify-center text-white shadow-emerald-sm transition-all shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* AI COACH CONTEXT PANEL (4 Cols on desktop) */}
      <div className="lg:col-span-4 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
            <Zap className="h-5 w-5 text-emerald-500" />
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">AI Coach Context</h3>
          </div>

          <div className="space-y-4">
            <ContextItem icon={Activity} label="Current Goal" value="Hypertrophy Muscle Gain" />
            <ContextItem icon={Dumbbell} label="Today's Workout" value="Chest & Triceps (2/4 Done)" />
            <ContextItem icon={Utensils} label="Nutrition Budget" value="1,850 / 2,400 kcal Logged" />
            <ContextItem icon={Sparkles} label="Active Streak" value="14 Days Consistently" />
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500 block">Personalized Guidance</span>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            Your coach automatically factors in your recent exercise sets, caloric intake, and target weight when responding.
          </p>
        </div>
      </div>

    </div>
  )
}

function ContextItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-100 dark:border-slate-800">
      <div className="h-9 w-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <span className="text-[10px] font-bold text-slate-400 block">{label}</span>
        <span className="text-xs font-bold text-slate-900 dark:text-white">{value}</span>
      </div>
    </div>
  )
}
