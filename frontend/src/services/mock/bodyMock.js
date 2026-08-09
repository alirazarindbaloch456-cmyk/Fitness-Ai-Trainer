import { delay } from '../apiClient'
import { bodyAnalysis } from '@/mockData/body'

export const bodyMock = {
  async getAnalysis() {
    await delay(800)
    return JSON.parse(JSON.stringify(bodyAnalysis))
  },

  async uploadImage(angle, file) {
    await delay(900)
    return {
      angle,
      url: URL.createObjectURL(file),
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      name: file.name,
      status: 'uploaded',
    }
  },

  async removeImage(angle) {
    await delay(300)
    return { angle, removed: true }
  },

  async analyze(images) {
    // Simulates the AI / MediaPipe pipeline. Replace with real service later.
    await delay(2600)
    return JSON.parse(JSON.stringify(bodyAnalysis))
  },
}
