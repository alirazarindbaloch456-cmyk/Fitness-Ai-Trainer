import React from 'react'
import { Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Utensils,
  Dumbbell,
  CalendarCheck,
  TrendingUp,
  Bot,
  ScanLine,
  User,
  Settings,
} from 'lucide-react'
import { AppShell } from './AppShell'
import { Logo } from '@/components/common/Logo'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/diet', label: 'My Diet', icon: Utensils },
  { to: '/workout', label: 'My Workout', icon: Dumbbell },
  { to: '/habits', label: 'Habits', icon: CalendarCheck },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
  { to: '/chat', label: 'AI Coach', icon: Bot },
  { to: '/body-analysis', label: 'Body Analysis', icon: ScanLine },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function UserLayout() {
  return (
    <AppShell
      nav={nav}
      brand={<Logo dark />}
      roleLabel="Member"
      accent="emerald"
    >
      <Outlet />
    </AppShell>
  )
}
