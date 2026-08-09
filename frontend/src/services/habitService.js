import { api, USE_MOCK } from './apiClient'
import { habitMock } from './mock/habitMock'

export const habitService = {
  async getHabits() {
    if (USE_MOCK) return habitMock.getHabits()
    return api.get('/habits')
  },

  async getWeek() {
    if (USE_MOCK) return habitMock.getWeek()
    return api.get('/habits/week')
  },

  async toggleHabit(habitId, increment = 1) {
    if (USE_MOCK) return habitMock.toggleHabit(habitId, increment)
    return api.post(`/habits/${habitId}/log`, { increment })
  },

  async resetDay() {
    if (USE_MOCK) return habitMock.resetDay()
    return api.post('/habits/reset-day')
  },
}
