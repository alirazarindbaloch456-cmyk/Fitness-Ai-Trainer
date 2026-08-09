import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// LocalStorage persistence helpers for seamless offline/dev operation
const STORAGE_KEYS = {
  PROFILE: 'afc_profile_data',
  WORKOUT: 'afc_workout_plan',
  DIET: 'afc_diet_plan',
}

export async function saveProfileToSupabase(userId, profileData) {
  const payload = {
    id: userId,
    ...profileData,
    updated_at: new Date().toISOString(),
  }

  // Save locally first for instant reactivity
  const existingLocal = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || '{}')
  const mergedLocal = { ...existingLocal, ...payload }
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(mergedLocal))

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert(payload, { onConflict: 'id' })
        .select()
        .single()

      if (error) console.error('Supabase profile save error:', error)
      return data || mergedLocal
    } catch (e) {
      console.error('Supabase error:', e)
    }
  }

  return mergedLocal
}

export async function fetchProfileFromSupabase(userId) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()

      if (!error && data) {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(data))
        return data
      }
    } catch (e) {
      console.error('Supabase profile fetch error:', e)
    }
  }

  const stored = localStorage.getItem(STORAGE_KEYS.PROFILE)
  return stored ? JSON.parse(stored) : null
}

export async function saveWorkoutPlanToSupabase(userId, planData) {
  const payload = {
    user_id: userId,
    ...planData,
    updated_at: new Date().toISOString(),
  }

  localStorage.setItem(STORAGE_KEYS.WORKOUT, JSON.stringify(payload))

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('workout_plans')
        .upsert(payload)
        .select()
        .single()

      if (error) console.error('Supabase workout plan error:', error)
      return data || payload
    } catch (e) {
      console.error('Supabase workout error:', e)
    }
  }

  return payload
}

export async function fetchWorkoutPlanFromSupabase(userId) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('workout_plans')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (!error && data) {
        localStorage.setItem(STORAGE_KEYS.WORKOUT, JSON.stringify(data))
        return data
      }
    } catch (e) {
      console.error('Supabase workout fetch error:', e)
    }
  }

  const stored = localStorage.getItem(STORAGE_KEYS.WORKOUT)
  return stored ? JSON.parse(stored) : null
}

export async function saveDietPlanToSupabase(userId, planData) {
  const payload = {
    user_id: userId,
    ...planData,
    updated_at: new Date().toISOString(),
  }

  localStorage.setItem(STORAGE_KEYS.DIET, JSON.stringify(payload))

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('diet_plans')
        .upsert(payload)
        .select()
        .single()

      if (error) console.error('Supabase diet plan error:', error)
      return data || payload
    } catch (e) {
      console.error('Supabase diet error:', e)
    }
  }

  return payload
}

export async function fetchDietPlanFromSupabase(userId) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('diet_plans')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (!error && data) {
        localStorage.setItem(STORAGE_KEYS.DIET, JSON.stringify(data))
        return data
      }
    } catch (e) {
      console.error('Supabase diet fetch error:', e)
    }
  }

  const stored = localStorage.getItem(STORAGE_KEYS.DIET)
  return stored ? JSON.parse(stored) : null
}
