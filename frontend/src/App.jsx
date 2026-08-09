import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { UserLayout } from '@/components/layout/UserLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { RequireAuth, RedirectIfAuthed } from '@/components/layout/RouteGuards'

import Landing from '@/pages/public/Landing'
import Features from '@/pages/public/Features'
import About from '@/pages/public/About'
import Contact from '@/pages/public/Contact'

import Login from '@/pages/auth/Login'
import Signup from '@/pages/auth/Signup'
import ForgotPassword from '@/pages/auth/ForgotPassword'

import Onboarding from '@/pages/onboarding/Onboarding'

import Dashboard from '@/pages/user/Dashboard'
import Diet from '@/pages/user/Diet'
import Workout from '@/pages/user/Workout'
import Habits from '@/pages/user/Habits'
import Progress from '@/pages/user/Progress'
import Chat from '@/pages/user/Chat'
import BodyAnalysis from '@/pages/user/BodyAnalysis'
import Profile from '@/pages/user/Profile'
import Settings from '@/pages/user/Settings'

import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminAnalytics from '@/pages/admin/AdminAnalytics'
import AdminUsers from '@/pages/admin/AdminUsers'
import AdminUserDetail from '@/pages/admin/AdminUserDetail'
import AdminAiOutputs from '@/pages/admin/AdminAiOutputs'
import AdminImages from '@/pages/admin/AdminImages'
import AdminPlans from '@/pages/admin/AdminPlans'
import AdminChat from '@/pages/admin/AdminChat'
import AdminLogs from '@/pages/admin/AdminLogs'
import AdminAiSettings from '@/pages/admin/AdminAiSettings'
import AdminSystemSettings from '@/pages/admin/AdminSystemSettings'

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <p className="font-display text-7xl font-bold gradient-text">404</p>
      <h1 className="mt-3 font-display text-xl font-semibold">Page not found</h1>
      <p className="mt-1 text-sm text-muted-foreground">The page you are looking for doesn&apos;t exist.</p>
      <a href="/" className="mt-6 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        Back to home
      </a>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<RedirectIfAuthed />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Onboarding */}
      <Route element={<RequireAuth />}>
        <Route path="/onboarding" element={<Onboarding />} />
      </Route>

      {/* User application */}
      <Route element={<RequireAuth />}>
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/habits" element={<Habits />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/body-analysis" element={<BodyAnalysis />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Admin panel */}
      <Route element={<RequireAuth role="admin" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/users/:id" element={<AdminUserDetail />} />
          <Route path="/admin/ai-outputs" element={<AdminAiOutputs />} />
          <Route path="/admin/images" element={<AdminImages />} />
          <Route path="/admin/plans" element={<AdminPlans />} />
          <Route path="/admin/chat" element={<AdminChat />} />
          <Route path="/admin/logs" element={<AdminLogs />} />
          <Route path="/admin/ai-settings" element={<AdminAiSettings />} />
          <Route path="/admin/settings" element={<AdminSystemSettings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
