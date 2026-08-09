import { delay } from '../apiClient'
import { dietPlan, nutritionSplit } from '@/mockData/diet'

export const dietMock = {
  async getPlan() {
    await delay(650)
    return JSON.parse(JSON.stringify({ ...dietPlan }))
  },

  async regeneratePlan() {
    await delay(1800)
    const plan = JSON.parse(JSON.stringify(dietPlan))
    plan.meals = plan.meals.map((m) => ({
      ...m,
      items: m.items.map((it) => `${it} (v${Math.floor(Math.random() * 3) + 2})`),
      completed: false,
    }))
    plan.regenerating = true
    plan.updatedAt = new Date().toISOString()
    return plan
  },

  async markMealComplete(mealId, completed) {
    await delay(350)
    return { mealId, completed, message: completed ? 'Meal marked as complete' : 'Meal reopened' }
  },

  async savePlan(plan) {
    await delay(600)
    return { ...plan, saved: true, savedAt: new Date().toISOString() }
  },
}

export const nutritionMock = {
  async getNutritionSplit() {
    await delay(300)
    return nutritionSplit
  },
}
