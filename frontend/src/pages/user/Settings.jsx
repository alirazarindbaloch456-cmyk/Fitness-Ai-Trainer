import React, { useState } from 'react'
import { Bell, Lock, Shield, Moon, Smartphone } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export default function Settings() {
  const [notifications, setNotifications] = useState(true)
  const [workoutReminders, setWorkoutReminders] = useState(true)
  const toast = useToast()

  const handleSave = () => {
    toast.success('Preferences updated successfully!')
  }

  return (
    <div className="space-y-8 pb-12 max-w-3xl mx-auto">
      <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-card space-y-6">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Account Settings</h1>

        <div className="space-y-6 divide-y divide-slate-100 dark:divide-slate-800">
          <div className="pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-900 dark:text-white block">AI Push Notifications</span>
              <span className="text-[11px] text-slate-400 block">Receive real-time macro alerts and workout prompts</span>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="h-5 w-5 rounded accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-900 dark:text-white block">Daily Workout Reminders</span>
              <span className="text-[11px] text-slate-400 block">Notify me 30 mins prior to scheduled training session</span>
            </div>
            <input
              type="checkbox"
              checked={workoutReminders}
              onChange={(e) => setWorkoutReminders(e.target.checked)}
              className="h-5 w-5 rounded accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow-emerald-sm transition-all"
        >
          Save Settings
        </button>
      </div>
    </div>
  )
}
