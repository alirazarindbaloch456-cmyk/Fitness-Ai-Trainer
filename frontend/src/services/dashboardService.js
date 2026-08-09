import { api, USE_MOCK } from './apiClient'
import { dashboardMock } from './mock/dashboardMock'

export const dashboardService = {
  async getDashboard() {
    if (USE_MOCK) return dashboardMock.getDashboard()
    return api.get('/users/me/dashboard')
  },

  async getFitnessScore() {
    if (USE_MOCK) return dashboardMock.getFitnessScore()
    return api.get('/progress/fitness-score')
  },
}
