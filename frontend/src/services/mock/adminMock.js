import { delay } from '../apiClient'
import { adminUsers, adminUserDetail } from '@/mockData/users'
import { adminAnalytics } from '@/mockData/analytics'
import { aiOutputs, promptTemplates, promptCategories } from '@/mockData/aiOutputs'
import { moderationImages, moderationStats } from '@/mockData/moderation'
import { planTemplates, planEditorExample } from '@/mockData/plans'
import { chatLogs, conversationPreview } from '@/mockData/chatLogs'
import { systemLogs, aiUsageLogs, errorLogs, logLevels, aiSettingsDefaults, systemSettingsDefaults } from '@/mockData/logs'

const clone = (v) => JSON.parse(JSON.stringify(v))

export const adminMock = {
  async getAnalytics() {
    await delay(750)
    return clone(adminAnalytics)
  },

  async getUsers({ search, role, status, page, pageSize, sort, order } = {}) {
    await delay(600)
    let list = clone(adminUsers)
    if (search) {
      const q = search.toLowerCase()
      list = list.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    }
    if (role && role !== 'all') list = list.filter((u) => u.role === role)
    if (status && status !== 'all') list = list.filter((u) => u.status === status)
    if (sort) {
      const dir = order === 'desc' ? -1 : 1
      list.sort((a, b) => {
        const va = a[sort] ?? ''
        const vb = b[sort] ?? ''
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va).localeCompare(String(vb)) * dir
      })
    }
    const total = list.length
    const p = page ?? 1
    const ps = pageSize ?? 10
    const start = (p - 1) * ps
    return { items: list.slice(start, start + ps), total, page: p, pageSize: ps }
  },

  async getUser(id) {
    await delay(500)
    return clone(adminUserDetail(id))
  },

  async updateUserStatus(id, status) {
    await delay(450)
    return { id, status, message: `User status updated to ${status}` }
  },

  async getAiOutputs({ status, type, search } = {}) {
    await delay(600)
    let list = clone(aiOutputs)
    if (status && status !== 'all') list = list.filter((o) => o.status === status)
    if (type && type !== 'all') list = list.filter((o) => o.type === type)
    if (search) {
      const q = search.toLowerCase()
      list = list.filter((o) => o.user.toLowerCase().includes(q))
    }
    return list
  },

  async reviewOutput(id, action) {
    await delay(450)
    return { id, action, message: `Output ${action === 'approve' ? 'approved' : 'flagged'}` }
  },

  async editOutput(id, patch) {
    await delay(500)
    return { id, ...patch }
  },

  async getPromptTemplates() {
    await delay(450)
    return clone(promptTemplates)
  },

  async getPromptCategories() {
    await delay(200)
    return clone(promptCategories)
  },

  async savePromptTemplate(template) {
    await delay(600)
    return { ...clone(template), savedAt: new Date().toISOString() }
  },

  async getModerationImages({ status } = {}) {
    await delay(550)
    let list = clone(moderationImages)
    if (status && status !== 'all') list = list.filter((i) => i.status === status)
    return { items: list, stats: clone(moderationStats) }
  },

  async moderateImage(id, action) {
    await delay(450)
    const statusMap = { approve: 'approved', flag: 'flagged', delete: 'deleted' }
    return { id, status: statusMap[action], message: `Image ${action}d` }
  },

  async getPlans() {
    await delay(550)
    return clone(planTemplates)
  },

  async getPlanEditor(id) {
    await delay(450)
    return clone(planEditorExample)
  },

  async savePlan(plan) {
    await delay(650)
    return { ...clone(plan), savedAt: new Date().toISOString() }
  },

  async createPlan(plan) {
    await delay(650)
    return { ...clone(plan), id: `pl_${Date.now()}`, createdAt: new Date().toISOString() }
  },

  async togglePlanStatus(id, status) {
    await delay(350)
    return { id, status }
  },

  async duplicatePlan(id) {
    await delay(500)
    return { id, duplicated: true, newId: `pl_${Date.now()}` }
  },

  async assignPlan(planId, userIds) {
    await delay(500)
    return { planId, count: userIds.length, message: `Plan assigned to ${userIds.length} user(s)` }
  },

  async getChatLogs({ status } = {}) {
    await delay(600)
    let list = clone(chatLogs)
    if (status && status !== 'all') list = list.filter((c) => c.status === status)
    return list
  },

  async getConversation(id) {
    await delay(450)
    return clone(conversationPreview)
  },

  async flagChat(id, flagged) {
    await delay(400)
    return { id, flagged, message: flagged ? 'Conversation flagged' : 'Flag cleared' }
  },

  async blockUser(id) {
    await delay(500)
    return { id, message: 'User blocked from chat' }
  },

  async getLogs({ type, severity, search } = {}) {
    await delay(550)
    let items = clone(systemLogs)
    let ai = clone(aiUsageLogs)
    let errors = clone(errorLogs)
    if (severity && severity !== 'all') items = items.filter((l) => l.severity === severity)
    if (search) {
      const q = search.toLowerCase()
      items = items.filter((l) => l.event.toLowerCase().includes(q) || l.description.toLowerCase().includes(q))
      ai = ai.filter((l) => l.call.toLowerCase().includes(q) || l.user.toLowerCase().includes(q))
      errors = errors.filter((l) => l.type.toLowerCase().includes(q) || l.endpoint.toLowerCase().includes(q))
    }
    if (type === 'ai') items = []
    if (type === 'errors') { items = []; ai = [] }
    if (type === 'system') { ai = []; errors = [] }
    return { system: items, ai, errors, levels: clone(logLevels) }
  },

  async getAiSettings() {
    await delay(450)
    return clone(aiSettingsDefaults)
  },

  async updateAiSettings(patch) {
    await delay(550)
    return { ...clone(aiSettingsDefaults), ...patch, updatedAt: new Date().toISOString() }
  },

  async getSystemSettings() {
    await delay(450)
    return clone(systemSettingsDefaults)
  },

  async updateSystemSettings(patch) {
    await delay(550)
    return { ...clone(systemSettingsDefaults), ...patch, updatedAt: new Date().toISOString() }
  },
}
