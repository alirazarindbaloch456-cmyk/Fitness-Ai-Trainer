import React, { useState, useEffect } from 'react'
import { Outlet, Link, NavLink } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function PublicLayout() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled ? 'border-b bg-background/80 backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <nav className="container flex h-16 items-center justify-between" aria-label="Main navigation">
          <Logo />
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    'focus-ring rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <Button asChild variant="default">
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'}>
                  <Sparkles className="h-4 w-4" />
                  My Dashboard
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild>
                  <Link to="/signup">Get Started</Link>
                </Button>
              </>
            )}
          </div>
          <button
            className="focus-ring rounded-md p-2 text-foreground md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {mobileOpen && (
          <div className="border-t bg-background/95 backdrop-blur-xl md:hidden animate-fade-in">
            <div className="container flex flex-col gap-1 py-3">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-md px-3 py-2.5 text-sm font-medium',
                      isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground',
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t pt-3">
                {user ? (
                  <Button asChild className="flex-1">
                    <Link to="/dashboard">My Dashboard</Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline" className="flex-1">
                      <Link to="/login">Log in</Link>
                    </Button>
                    <Button asChild className="flex-1">
                      <Link to="/signup">Get Started</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t bg-navy-950 text-slate-300">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <Logo dark />
          <p className="max-w-xs text-sm text-slate-400">
            Your AI-powered fitness journey. Personalized coaching, backed by AI.
          </p>
          <p className="text-xs text-slate-500">AI guidance is informational and not medical advice.</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Product</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="transition-colors hover:text-emerald-400" to="/features">Features</Link></li>
            <li><Link className="transition-colors hover:text-emerald-400" to="/about">About</Link></li>
            <li><Link className="transition-colors hover:text-emerald-400" to="/contact">Contact</Link></li>
            <li><Link className="transition-colors hover:text-emerald-400" to="/signup">Get Started</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Platform</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="transition-colors hover:text-emerald-400" to="/login">Log in</Link></li>
            <li><Link className="transition-colors hover:text-emerald-400" to="/forgot-password">Reset password</Link></li>
            <li><Link className="transition-colors hover:text-emerald-400" to="/features">AI Body Analysis</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Safety</h3>
          <ul className="space-y-2 text-sm">
            <li className="text-slate-400">AI is not a substitute for medical care.</li>
            <li className="text-slate-400">Body analysis results are estimates.</li>
            <li className="text-slate-400">Consult a professional for health concerns.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} AI Fitness Coach. All rights reserved.</span>
          <span>Made for your fitness journey.</span>
        </div>
      </div>
    </footer>
  )
}
