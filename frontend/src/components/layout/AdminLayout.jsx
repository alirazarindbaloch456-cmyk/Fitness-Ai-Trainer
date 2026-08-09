import React from 'react'
import { Outlet } from 'react-router-dom'
import {
  Gauge,
  BarChart3,
  Users,
  Bot,
  ImageIcon,
  FileText,
  MessageSquareWarning,
  ScrollText,
  Cpu,
  Settings,
} from 'lucide-react'
import { AppShell } from './AppShell'
import { Logo } from '@/components/common/Logo'

const nav = [
  { to: '/admin', label: 'Overview', icon: Gauge, end: true },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/ai-outputs', label: 'AI Outputs', icon: Bot },
  { to: '/admin/images', label: 'Image Moderation', icon: ImageIcon },
  { to: '/admin/plans', label: 'Plans', icon: FileText },
  { to: '/admin/chat', label: 'Chat Moderation', icon: MessageSquareWarning },
  { to: '/admin/logs', label: 'Reports & Logs', icon: ScrollText },
  { to: '/admin/ai-settings', label: 'AI Settings', icon: Cpu },
  { to: '/admin/settings', label: 'System Settings', icon: Settings },
]

export function AdminLayout() {
  return (
    <AppShell
      nav={nav}
      brand={<Logo dark />}
      roleLabel="Administrator"
      accent="emerald"
    >
      <Outlet />
    </AppShell>
  )
}
