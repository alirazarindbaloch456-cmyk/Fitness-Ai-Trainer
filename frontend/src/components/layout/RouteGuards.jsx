import React from 'react'
import { Navigate, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Spinner } from '@/components/common/Spinner'

export function RequireAuth({ role }) {
  const { user, initializing } = useAuth()
  const location = useLocation()

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (role && user.role !== role) {
    const redirectTo = user.role === 'admin' ? '/admin' : '/dashboard'
    return <Navigate to={redirectTo} replace />
  }

  // Handle single-time onboarding route protection
  const isOnboardingCompleted = Boolean(user.onboarding_completed || user.onboardingComplete)
  const isTargetingOnboarding = location.pathname === '/onboarding'

  if (user.role !== 'admin') {
    if (!isOnboardingCompleted && !isTargetingOnboarding) {
      return <Navigate to="/onboarding" replace />
    }
    if (isOnboardingCompleted && isTargetingOnboarding) {
      return <Navigate to="/dashboard" replace />
    }
  }

  return <Outlet />
}

export function RedirectIfAuthed() {
  const { user, initializing } = useAuth()

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Spinner className="h-8 w-8 text-primary" />
      </div>
    )
  }

  if (user) {
    const isOnboardingCompleted = Boolean(user.onboarding_completed || user.onboardingComplete)
    const redirectTo = user.role === 'admin' ? '/admin' : isOnboardingCompleted ? '/dashboard' : '/onboarding'
    return <Navigate to={redirectTo} replace />
  }

  return <Outlet />
}
