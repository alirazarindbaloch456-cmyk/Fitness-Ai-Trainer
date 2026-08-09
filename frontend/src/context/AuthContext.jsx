import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { authService } from '@/services/authService'
import { supabase, isSupabaseConfigured, fetchProfileFromSupabase } from '@/lib/supabase'

const AuthContext = createContext(null)

const STORAGE_KEY = 'afc-user'

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null)
  const [initializing, setInitializing] = useState(true)

  const persist = useCallback((u) => {
    setUserState(u)
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  useEffect(() => {
    // ── Supabase Auth: subscribe to session changes ──────────────────────────
    if (isSupabaseConfigured && supabase) {
      // Get initial session
      supabase.auth.getSession().then(async ({ data: { session } }) => {
        if (session?.user) {
          const profile = await fetchProfileFromSupabase(session.user.id)
          const merged = buildUserObject(session.user, profile)
          persist(merged)
        } else {
          // No active session — clear any stale local storage
          localStorage.removeItem(STORAGE_KEY)
          localStorage.removeItem('afc_profile_data')
          setUserState(null)
        }
        setInitializing(false)
      })

      // Listen for auth changes (sign in, sign out, token refresh)
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        async (event, session) => {
          if (event === 'SIGNED_IN' && session?.user) {
            const profile = await fetchProfileFromSupabase(session.user.id)
            const merged = buildUserObject(session.user, profile)
            persist(merged)
          } else if (event === 'SIGNED_OUT' || event === 'USER_DELETED') {
            localStorage.removeItem(STORAGE_KEY)
            localStorage.removeItem('afc_profile_data')
            setUserState(null)
          } else if (event === 'TOKEN_REFRESHED' && session?.user) {
            // Silently refresh — update stored token without re-fetching profile
            const stored = localStorage.getItem(STORAGE_KEY)
            if (stored) {
              const parsed = JSON.parse(stored)
              persist({ ...parsed, _token: session.access_token })
            }
          }
        },
      )

      return () => subscription.unsubscribe()
    }

    // ── Fallback: restore from localStorage (mock mode) ─────────────────────
    async function restoreSession() {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        try {
          const parsedUser = JSON.parse(stored)
          const freshProfile = await fetchProfileFromSupabase(parsedUser.id)
          const merged = {
            ...parsedUser,
            ...(freshProfile
              ? {
                  onboarding_completed: freshProfile.onboarding_completed,
                  plan_tier: freshProfile.plan_tier,
                  workout_location: freshProfile.workout_location,
                  age: freshProfile.age,
                  weight: freshProfile.weight,
                  allergies: freshProfile.allergies,
                  diseases: freshProfile.diseases,
                }
              : {}),
          }
          setUserState(merged)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
        } catch {
          localStorage.removeItem(STORAGE_KEY)
        }
      }
      setInitializing(false)
    }
    restoreSession()
  }, [persist])

  const login = useCallback(
    async (email, password) => {
      const result = await authService.login(email, password)
      persist(result.user)
      return result
    },
    [persist],
  )

  const signup = useCallback(
    async (data) => {
      const result = await authService.signup(data)
      persist(result.user)
      return result
    },
    [persist],
  )

  const logout = useCallback(async () => {
    await authService.logout()
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('afc_profile_data')
    persist(null)
  }, [persist])

  const value = useMemo(
    () => ({ user, initializing, login, signup, logout, setUser: persist }),
    [user, initializing, login, signup, logout, persist],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function buildUserObject(sbUser, profile) {
  return {
    id: sbUser.id,
    email: sbUser.email,
    name: profile?.name || sbUser.email?.split('@')[0] || 'Fitness Explorer',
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
}
