import { api, USE_MOCK } from './apiClient'
import { progressMock } from './mock/progressMock'

export const progressService = {
  async getProgress() {
    if (USE_MOCK) return progressMock.getProgress()
    return api.get('/progress')
  },

  async getPhotoComparison() {
    if (USE_MOCK) return progressMock.getPhotoComparison()
    return api.get('/progress/photos/comparison')
  },

  async getInsights() {
    if (USE_MOCK) return progressMock.getInsights()
    return api.get('/progress/insights')
  },
}
