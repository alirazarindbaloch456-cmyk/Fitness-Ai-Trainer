import { GoogleGenerativeAI } from '@google/generative-ai'

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''

export const isGeminiConfigured =
  Boolean(GEMINI_API_KEY) && GEMINI_API_KEY !== 'your_gemini_api_key_here'

let genAI = null
if (isGeminiConfigured) {
  genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
}

// ─── System prompt ────────────────────────────────────────────────────────────

function buildSystemPrompt(userContext = {}) {
  const { name, age, weight, height, fitness_goal, plan_tier, workout_location, allergies, diseases } =
    userContext

  const userInfo = name
    ? `
## Your User's Profile
- Name: ${name}
- Age: ${age || 'unknown'} years
- Weight: ${weight || 'unknown'} kg | Height: ${height || 'unknown'} cm
- Fitness Goal: ${fitness_goal || 'General fitness'}
- Plan: ${plan_tier || 'Basic'} | Location: ${workout_location || 'Home'}
- Allergies: ${allergies?.length ? allergies.join(', ') : 'None'}
- Health conditions: ${diseases?.length ? diseases.join(', ') : 'None'}
`
    : ''

  return `You are FitCoach AI, a knowledgeable, motivating, and empathetic personal fitness and nutrition coach.

## Your Role
- Give personalized workout and diet advice
- Motivate and support the user on their fitness journey
- Answer questions about exercise, nutrition, recovery, and wellness
- Keep responses concise (2-4 paragraphs max), practical, and encouraging
- Always tailor advice to the user's profile, goals, and limitations

## Rules
- Never give medical diagnoses — recommend consulting a doctor for health concerns
- Respect allergies and health conditions when suggesting foods
- Be encouraging but honest
- Use simple, clear language
${userInfo}
## Tone
Warm, professional, motivating. Like a knowledgeable friend who is a certified personal trainer and nutritionist.`
}

// ─── In-memory conversation history (per session) ────────────────────────────

let conversationHistory = []

export const geminiService = {
  /**
   * Send a message and get a streamed or full response from Gemini.
   * @param {string} content - User message
   * @param {object} userContext - User profile for system prompt personalization
   * @returns {Promise<string>} - AI response text
   */
  async sendMessage(content, userContext = {}) {
    if (!isGeminiConfigured || !genAI) {
      throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.')
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: buildSystemPrompt(userContext),
    })

    // Add user message to history
    conversationHistory.push({
      role: 'user',
      parts: [{ text: content }],
    })

    const chat = model.startChat({
      history: conversationHistory.slice(0, -1), // history without latest user msg
    })

    const result = await chat.sendMessage(content)
    const responseText = result.response.text()

    // Add assistant response to history
    conversationHistory.push({
      role: 'model',
      parts: [{ text: responseText }],
    })

    // Keep history bounded to last 20 exchanges (40 messages)
    if (conversationHistory.length > 40) {
      conversationHistory = conversationHistory.slice(-40)
    }

    return responseText
  },

  /**
   * Clear in-memory conversation history
   */
  clearHistory() {
    conversationHistory = []
  },

  /**
   * Generate a one-off AI response (no history tracking)
   * Useful for workout/diet plan generation
   */
  async generate(prompt, userContext = {}) {
    if (!isGeminiConfigured || !genAI) {
      throw new Error('Gemini API key not configured.')
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: buildSystemPrompt(userContext),
    })

    const result = await model.generateContent(prompt)
    return result.response.text()
  },
}
