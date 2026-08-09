import { delay } from '../apiClient'
import { currentUser, adminUser } from '@/mockData/users'

export const userMock = {
  async getMe() {
    await delay(300)
    return { ...currentUser }
  },

  async updateProfile(payload) {
    await delay(600)
    return { ...currentUser, ...payload }
  },

  async updateBodyInfo(payload) {
    await delay(600)
    return { ...currentUser, profile: { ...currentUser.profile, ...payload } }
  },

  async updateGoals(payload) {
    await delay(500)
    return { ...currentUser, ...payload }
  },

  async getSettings() {
    await delay(350)
    return { ...currentUser.preferences }
  },

  async updateSettings(payload) {
    await delay(500)
    return { ...currentUser.preferences, ...payload }
  },

  async getAdminIfAdmin() {
    await delay(300)
    return { ...adminUser }
  },
}
