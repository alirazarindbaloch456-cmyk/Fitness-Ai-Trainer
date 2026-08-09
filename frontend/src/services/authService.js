import { api, USE_MOCK } from './apiClient'
import { authMock } from './mock/authMock'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

// ─── Supabase Auth helpers ───────────────────────────────────────────────────

async function supabaseLogin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    const e = new Error(error.message)
    e.status = 400
    throw e
  }
  const sbUser = data.user
  // Fetch profile from DB
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', sbUser.id)
    .maybeSingle()

  const user = {
    id: sbUser.id,
    email: sbUser.email,
    name: profile?.name || sbUser.email.split('@')[0],
    role: profile?.role || 'user',
    onboarding_completed: profile?.onboarding_completed ?? false,
    plan_tier: profile?.plan_tier || 'Basic',
    workout_location: profile?.workout_location || 'Home',
    age: profile?.age || 26,
    weight: profile?.weight || 70,
    height: profile?.height || 175,
    allergies: profile?.allergies || [],
    diseases: profile?.diseases || [],
    fitness_score: profile?.fitness_score || 85,
    streak: profile?.streak || 0,
    avatar_url: profile?.avatar_url || null,
  }
  return { token: data.session?.access_token, user }
}

async function supabaseSignup({ name, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  })
  if (error) {
    const message = [error.message, error.details].filter(Boolean).join(': ')
    const e = new Error(message || 'Signup failed')
    e.status = error.status || 400
    e.details = error.details
    throw e
  }

  const sbUser = data.user
  const newUser = {
    id: sbUser?.id,
    email,
    name,
    role: 'user',
    onboarding_completed: false,
    plan_tier: 'Basic',
    workout_location: 'Home',
    age: 26,
    weight: 70,
    height: 175,
    allergies: [],
    diseases: [],
    fitness_score: 85,
    streak: 0,
    avatar_url: null,
  }
  return { token: data.session?.access_token, user: newUser, requiresOnboarding: true }
}

async function supabaseForgotPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) throw new Error(error.message)
  return { message: 'If an account exists for that email, a reset link has been sent.' }
}

async function supabaseResetPassword(token, password) {
  const { error } = await supabase.auth.updateUser({ password })
  if (error) throw new Error(error.message)
  return { message: 'Password updated successfully.' }
}

// ─── Exported service ─────────────────────────────────────────────────────────

export const authService = {
  async login(email, password) {
    if (USE_MOCK || !isSupabaseConfigured) return authMock.login(email, password)
    return supabaseLogin(email, password)
  },

  async signup(payload) {
    if (USE_MOCK || !isSupabaseConfigured) return authMock.signup(payload)
    return supabaseSignup(payload)
  },

  async forgotPassword(email) {
    if (USE_MOCK || !isSupabaseConfigured) return authMock.forgotPassword(email)
    return supabaseForgotPassword(email)
  },

  async resetPassword(token, password) {
    if (USE_MOCK || !isSupabaseConfigured) return authMock.resetPassword(token, password)
    return supabaseResetPassword(token, password)
  },

  async verifyToken(token) {
    if (USE_MOCK || !isSupabaseConfigured) {
      return { valid: true, user: JSON.parse(localStorage.getItem('afc-user')) }
    }
    const { data } = await supabase.auth.getUser(token)
    return { valid: Boolean(data?.user), user: data?.user || null }
  },

  async logout() {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
  },
}
