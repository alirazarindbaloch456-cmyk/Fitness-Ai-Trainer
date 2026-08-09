import { api, USE_MOCK } from './apiClient'
import { workoutMock } from './mock/workoutMock'

export const workoutService = {
  async getPlans() {
    if (USE_MOCK) return workoutMock.getPlans()
    return api.get('/plans/workout')
  },

  async getPlan(location) {
    if (USE_MOCK) return workoutMock.getPlan(location)
    return api.get(`/plans/workout/${location}`)
  },

  async completeExercise(dayIndex, exerciseIndex, done) {
    if (USE_MOCK) return workoutMock.completeExercise(dayIndex, exerciseIndex, done)
    return api.patch('/plans/workout/exercises', { dayIndex, exerciseIndex, done })
  },

  async startWorkout(location) {
    if (USE_MOCK) return workoutMock.startWorkout(location)
    return api.post('/plans/workout/start', { location })
  },

  async finishWorkout(location, completedCount) {
    if (USE_MOCK) return workoutMock.finishWorkout(location, completedCount)
    return api.post('/plans/workout/finish', { location, completedCount })
  },
}
