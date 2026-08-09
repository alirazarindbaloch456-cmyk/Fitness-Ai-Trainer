import { api, USE_MOCK } from './apiClient'
import { userMock } from './mock/userMock'

export const userService = {
  async getMe() {
    if (USE_MOCK) return userMock.getMe()
    return api.get('/users/me')
  },

  async updateProfile(payload) {
    if (USE_MOCK) return userMock.updateProfile(payload)
    return api.patch('/users/me/profile', payload)
  },

  async updateBodyInfo(payload) {
    if (USE_MOCK) return userMock.updateBodyInfo(payload)
    return api.patch('/users/me/body', payload)
  },

  async updateGoals(payload) {
    if (USE_MOCK) return userMock.updateGoals(payload)
    return api.patch('/users/me/goals', payload)
  },

  async getSettings() {
    if (USE_MOCK) return userMock.getSettings()
    return api.get('/users/me/settings')
  },

  async updateSettings(payload) {
    if (USE_MOCK) return userMock.updateSettings(payload)
    return api.patch('/users/me/settings', payload)
  },
}
