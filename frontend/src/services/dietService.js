import { api, USE_MOCK } from './apiClient'
import { dietMock, nutritionMock } from './mock/dietMock'

export const dietService = {
  async getPlan() {
    if (USE_MOCK) return dietMock.getPlan()
    return api.get('/plans/diet/current')
  },

  async regeneratePlan() {
    if (USE_MOCK) return dietMock.regeneratePlan()
    return api.post('/plans/diet/regenerate')
  },

  async markMealComplete(mealId, completed) {
    if (USE_MOCK) return dietMock.markMealComplete(mealId, completed)
    return api.patch(`/plans/diet/meals/${mealId}`, { completed })
  },

  async savePlan(plan) {
    if (USE_MOCK) return dietMock.savePlan(plan)
    return api.post('/plans/diet/save', plan)
  },

  async getNutritionSplit() {
    if (USE_MOCK) return nutritionMock.getNutritionSplit()
    return api.get('/plans/diet/macros')
  },
}
