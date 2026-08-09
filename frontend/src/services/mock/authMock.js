import { delay } from '../apiClient'
import { currentUser, adminUser } from '@/mockData/users'
import { fetchProfileFromSupabase } from '@/lib/supabase'

export const authMock = {
  async login(email, password) {
    await delay(600)
    if (!email || !password) {
      const e = new Error('Email and password are required')
      e.status = 400
      throw e
    }
    const lower = email.toLowerCase()
    if (lower.includes('admin')) {
      return { token: 'mock-admin-token', user: { ...adminUser, email: lower, onboarding_completed: true } }
    }
    if (lower.includes('banned')) {
      const e = new Error('This account has been banned. Contact support.')
      e.status = 403
      throw e
    }

    const userId = lower.replace(/[^a-z0-9]/g, '_') || 'u_1001'
    const storedProfile = await fetchProfileFromSupabase(userId)

    const userObj = {
      ...currentUser,
      id: userId,
      email: lower,
      name: storedProfile?.name || email.split('@')[0] || 'User',
      onboarding_completed: Boolean(storedProfile?.onboarding_completed),
      plan_tier: storedProfile?.plan_tier || 'Basic',
      workout_location: storedProfile?.workout_location || 'Home',
      age: storedProfile?.age || 26,
      weight: storedProfile?.weight || 70,
      allergies: storedProfile?.allergies || [],
      diseases: storedProfile?.diseases || [],
    }

    return { token: `mock-user-token-${userId}`, user: userObj }
  },

  async signup(payload) {
    await delay(700)
    const { name, email } = payload
    if (!name || !email) {
      const e = new Error('Please fill in all required fields')
      e.status = 400
      throw e
    }
    const lower = email.toLowerCase()
    const userId = lower.replace(/[^a-z0-9]/g, '_')

    const newUser = {
      ...currentUser,
      id: userId,
      name,
      email: lower,
      role: 'user',
      onboarding_completed: false,
      age: 26,
      weight: 70,
      allergies: [],
      diseases: [],
      plan_tier: 'Basic',
      workout_location: 'Home',
    }

    return {
      token: `mock-user-token-${userId}`,
      user: newUser,
      requiresOnboarding: true,
    }
  },

  async forgotPassword(email) {
    await delay(500)
    if (!email) {
      const e = new Error('Email is required')
      e.status = 400
      throw e
    }
    return { message: 'If an account exists for that email, a reset link has been sent.' }
  },

  async resetPassword(token, password) {
    await delay(500)
    if (!password || password.length < 8) {
      const e = new Error('Password must be at least 8 characters')
      e.status = 400
      throw e
    }
    return { message: 'Password updated successfully.' }
  },
}
