import { delay } from '../apiClient'
import { workoutPlans } from '@/mockData/workout'

export const workoutMock = {
  async getPlans() {
    await delay(600)
    return JSON.parse(JSON.stringify(workoutPlans))
  },

  async getPlan(location) {
    await delay(450)
    const key = location === 'gym' ? 'gym' : 'home'
    return JSON.parse(JSON.stringify(workoutPlans[key]))
  },

  async completeExercise(dayIndex, exerciseIndex, done) {
    await delay(350)
    return { dayIndex, exerciseIndex, done }
  },

  async startWorkout(planLocation) {
    await delay(500)
    return { startedAt: new Date().toISOString(), location: planLocation }
  },

  async finishWorkout(planLocation, completedCount) {
    await delay(500)
    return { finishedAt: new Date().toISOString(), completed: completedCount, message: 'Great session! Logged to your progress.' }
  },
}
