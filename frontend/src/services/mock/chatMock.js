import { delay } from '../apiClient'
import { chatHistory, suggestedQuestions, cannedResponses } from '@/mockData/chat'

export const chatMock = {
  async getHistory() {
    await delay(500)
    return JSON.parse(JSON.stringify(chatHistory))
  },

  async getSuggestedQuestions() {
    await delay(200)
    return [...suggestedQuestions]
  },

  async sendMessage(content) {
    await delay(1600)
    const reply =
      cannedResponses[content] ||
      `I've looked at your plan and recent progress. ${content.trim().replace(/[.?]$/, '')} is a great thing to focus on — check your dashboard for today's targets, and remember I'm here to keep your journey consistent and safe.`
    return {
      userMessage: { id: `u_${Date.now()}`, role: 'user', content, timestamp: new Date().toISOString() },
      assistantMessage: {
        id: `a_${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString(),
        citations: ['user_plan', 'progress_history'],
      },
    }
  },

  async clearConversation() {
    await delay(400)
    return { message: 'Conversation cleared' }
  },
}
