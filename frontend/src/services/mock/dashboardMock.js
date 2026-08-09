import { delay } from '../apiClient'
import { currentUser } from '@/mockData/users'
import {
  weightHistory,
  caloriesData,
  activityData,
  fitnessScoreData,
  workoutToday,
  mealsToday,
  habitsCompletion,
  weeklySummary,
  aiInsights,
} from '@/mockData/dashboard'

export const dashboardMock = {
  async getDashboard() {
    await delay(700)
    return {
      user: { ...currentUser },
      weightHistory,
      caloriesData,
      activityData,
      fitnessScoreData,
      workoutToday,
      mealsToday,
      habitsCompletion,
      weeklySummary,
      aiInsights,
    }
  },

  async getFitnessScore() {
    await delay(400)
    return { score: currentUser.fitnessScore, series: fitnessScoreData }
  },
}
