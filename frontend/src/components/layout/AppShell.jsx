import React, { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, LogOut, ChevronDown, Bell, Sun, Moon, Sparkles, Search } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { useMediaQuery } from '@/hooks/useHooks'
import { Avatar } from '@/components/ui/avatar'

export function AppShell({ nav, brand, accent = 'emerald', children, roleLabel }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const userMenuRef = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => {
    if (isDesktop) setDrawerOpen(false)
  }, [isDesktop])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Derive page title from path
  const getPageTitle = () => {
    const path = location.pathname
    if (path.includes('/dashboard')) return 'Dashboard'
    if (path.includes('/diet')) return 'Diet & Nutrition'
    if (path.includes('/workout')) return 'Workout Plan'
    if (path.includes('/habits')) return 'Habit Tracker'
    if (path.includes('/progress')) return 'Progress & Analytics'
    if (path.includes('/chat')) return 'AI Fitness Coach'
    if (path.includes('/body-analysis')) return 'Vision Body Analysis'
    if (path.includes('/profile')) return 'My Profile'
    if (path.includes('/settings')) return 'Account Settings'
    if (path.includes('/admin')) return 'Admin Control Center'
    return 'AI Fitness Coach'
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-[#0B1120] text-slate-300 border-r border-slate-800/80">
      {/* Brand area */}
      <div className="flex h-18 items-center justify-between px-5 pt-4 pb-2">
        {brand}
        {roleLabel && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {roleLabel}
          </span>
        )}
      </div>

      {/* Navigation items */}
      <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto px-3.5 pb-4" aria-label="Sidebar navigation">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/' || item.end}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-slate-800/90 text-white shadow-sm border border-slate-700/60'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Emerald Active Indicator */}
                {isActive && (
                  <div className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-emerald-500 shadow-[0_0_10px_#10B981]" />
                )}
                <item.icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer User Profile */}
      <div className="border-t border-slate-800/80 p-3.5 bg-[#0B1120]">
        <div className="flex items-center justify-between rounded-2xl bg-[#151D2E] p-2.5 border border-slate-800">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <Avatar name={user?.name} size="sm" className="ring-2 ring-emerald-500/30" />
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-semibold text-white">{user?.name || 'Alex Morgan'}</span>
              <span className="truncate text-[10px] text-slate-400">{user?.email || 'alex@fitai.com'}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            title="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] animate-fade-in-scale">
            <button
              onClick={() => setDrawerOpen(false)}
              className="absolute right-3 top-4 rounded-xl p-2 text-slate-400 hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </div>
        </div>
      )}

      {/* Main Content Wrap */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0B1120]/80 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              className="rounded-xl p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{getPageTitle()}</h1>
              <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                Welcome back, {user?.name?.split(' ')[0] || 'User'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Quick AI Coach Button */}
            <button
              onClick={() => navigate('/chat')}
              className="hidden sm:flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-emerald-sm transition-all duration-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-100 animate-pulse" />
              <span>Ask AI Coach</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded-xl p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
            </button>

            {/* Notification Button */}
            <button
              className="relative rounded-xl p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0B1120]" />
            </button>

            {/* User Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-xl p-1 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                <Avatar name={user?.name} size="sm" className="ring-2 ring-emerald-500/20" />
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151D2E] p-1.5 shadow-lift animate-fade-in-scale z-50">
                  <div className="border-b border-slate-100 dark:border-slate-800 px-3 py-2">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-white">{user?.name || 'User'}</p>
                    <p className="truncate text-[10px] text-slate-400">{user?.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Settings
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
                      >
                        Admin Control Panel
                      </Link>
                    )}
                  </div>
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
