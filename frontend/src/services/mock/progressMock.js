import { delay } from '../apiClient'
import { progressData } from '@/mockData/progress'

export const progressMock = {
  async getProgress() {
    await delay(700)
    return JSON.parse(JSON.stringify(progressData))
  },

  async getPhotoComparison() {
    await delay(500)
    return JSON.parse(JSON.stringify(progressData.photos))
  },

  async getInsights() {
    await delay(450)
    return JSON.parse(JSON.stringify(progressData.aiInsights))
  },
}
