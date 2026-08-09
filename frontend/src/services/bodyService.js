import { api, USE_MOCK } from './apiClient'
import { bodyMock } from './mock/bodyMock'

export const bodyService = {
  async getAnalysis() {
    if (USE_MOCK) return bodyMock.getAnalysis()
    return api.get('/body-analysis/current')
  },

  async uploadImage(angle, file) {
    if (USE_MOCK) return bodyMock.uploadImage(angle, file)
    const formData = new FormData()
    formData.append('angle', angle)
    formData.append('image', file)
    return api.post('/body-analysis/upload', formData)
  },

  async removeImage(angle) {
    if (USE_MOCK) return bodyMock.removeImage(angle)
    return api.delete(`/body-analysis/images/${angle}`)
  },

  async analyze(images) {
    if (USE_MOCK) return bodyMock.analyze(images)
    return api.post('/body-analysis/analyze', { images })
  },
}
