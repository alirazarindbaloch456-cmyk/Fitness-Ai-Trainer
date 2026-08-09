import { delay } from '../apiClient'
import { habits, habitWeek } from '@/mockData/habits'

export const habitMock = {
  async getHabits() {
    await delay(550)
    return JSON.parse(JSON.stringify(habits))
  },

  async getWeek() {
    await delay(400)
    return JSON.parse(JSON.stringify(habitWeek))
  },

  async toggleHabit(habitId, increment = 1) {
    await delay(300)
    return { habitId, increment, message: 'Habit updated' }
  },

  async resetDay() {
    await delay(350)
    return { message: 'Day progress reset' }
  },
}
