import { api, USE_MOCK } from './apiClient'
import { adminMock } from './mock/adminMock'

export const adminService = {
  async getAnalytics() {
    if (USE_MOCK) return adminMock.getAnalytics()
    return api.get('/admin/analytics')
  },

  async getUsers(params) {
    if (USE_MOCK) return adminMock.getUsers(params)
    return api.get(`/admin/users?${new URLSearchParams(params).toString()}`)
  },

  async getUser(id) {
    if (USE_MOCK) return adminMock.getUser(id)
    return api.get(`/admin/users/${id}`)
  },

  async updateUserStatus(id, status) {
    if (USE_MOCK) return adminMock.updateUserStatus(id, status)
    return api.patch(`/admin/users/${id}/status`, { status })
  },

  async getAiOutputs(params) {
    if (USE_MOCK) return adminMock.getAiOutputs(params)
    return api.get(`/admin/ai-outputs?${new URLSearchParams(params).toString()}`)
  },

  async reviewOutput(id, action) {
    if (USE_MOCK) return adminMock.reviewOutput(id, action)
    return api.post(`/admin/ai-outputs/${id}/review`, { action })
  },

  async getPromptTemplates() {
    if (USE_MOCK) return adminMock.getPromptTemplates()
    return api.get('/admin/prompts')
  },

  async getPromptCategories() {
    if (USE_MOCK) return adminMock.getPromptCategories()
    return api.get('/admin/prompts/categories')
  },

  async savePromptTemplate(template) {
    if (USE_MOCK) return adminMock.savePromptTemplate(template)
    return api.put(`/admin/prompts/${template.id}`, template)
  },

  async getModerationImages(params) {
    if (USE_MOCK) return adminMock.getModerationImages(params)
    return api.get(`/admin/moderation/images?${new URLSearchParams(params).toString()}`)
  },

  async moderateImage(id, action) {
    if (USE_MOCK) return adminMock.moderateImage(id, action)
    return api.post(`/admin/moderation/images/${id}/${action}`)
  },

  async getPlans() {
    if (USE_MOCK) return adminMock.getPlans()
    return api.get('/admin/plans')
  },

  async getPlanEditor(id) {
    if (USE_MOCK) return adminMock.getPlanEditor(id)
    return api.get(`/admin/plans/${id}/editor`)
  },

  async savePlan(plan) {
    if (USE_MOCK) return adminMock.savePlan(plan)
    return api.put(`/admin/plans/${plan.id}`, plan)
  },

  async createPlan(plan) {
    if (USE_MOCK) return adminMock.createPlan(plan)
    return api.post('/admin/plans', plan)
  },

  async togglePlanStatus(id, status) {
    if (USE_MOCK) return adminMock.togglePlanStatus(id, status)
    return api.patch(`/admin/plans/${id}/status`, { status })
  },

  async duplicatePlan(id) {
    if (USE_MOCK) return adminMock.duplicatePlan(id)
    return api.post(`/admin/plans/${id}/duplicate`)
  },

  async assignPlan(planId, userIds) {
    if (USE_MOCK) return adminMock.assignPlan(planId, userIds)
    return api.post(`/admin/plans/${planId}/assign`, { userIds })
  },

  async getChatLogs(params) {
    if (USE_MOCK) return adminMock.getChatLogs(params)
    return api.get(`/admin/chat?${new URLSearchParams(params).toString()}`)
  },

  async getConversation(id) {
    if (USE_MOCK) return adminMock.getConversation(id)
    return api.get(`/admin/chat/${id}`)
  },

  async flagChat(id, flagged) {
    if (USE_MOCK) return adminMock.flagChat(id, flagged)
    return api.post(`/admin/chat/${id}/flag`, { flagged })
  },

  async blockUser(id) {
    if (USE_MOCK) return adminMock.blockUser(id)
    return api.post(`/admin/chat/users/${id}/block`)
  },

  async getLogs(params) {
    if (USE_MOCK) return adminMock.getLogs(params)
    return api.get(`/admin/logs?${new URLSearchParams(params).toString()}`)
  },

  async getAiSettings() {
    if (USE_MOCK) return adminMock.getAiSettings()
    return api.get('/admin/ai-settings')
  },

  async updateAiSettings(patch) {
    if (USE_MOCK) return adminMock.updateAiSettings(patch)
    return api.put('/admin/ai-settings', patch)
  },

  async getSystemSettings() {
    if (USE_MOCK) return adminMock.getSystemSettings()
    return api.get('/admin/settings')
  },

  async updateSystemSettings(patch) {
    if (USE_MOCK) return adminMock.updateSystemSettings(patch)
    return api.put('/admin/settings', patch)
  },
}
