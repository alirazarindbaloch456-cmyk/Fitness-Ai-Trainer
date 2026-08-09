import React, { useState } from 'react'
import { User, Mail, Shield, Award, Edit, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Avatar } from '@/components/ui/avatar'
import { useToast } from '@/context/ToastContext'

export default function Profile() {
  const { user } = useAuth()
  const toast = useToast()
  const [name, setName] = useState(user?.name || 'Alex Morgan')
  const [email, setEmail] = useState(user?.email || 'alex@fitai.com')

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('Profile information saved!')
  }

  return (
    <div className="space-y-8 pb-12 max-w-3xl mx-auto">
      <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
          <Avatar name={name} size="xl" className="ring-4 ring-emerald-500/20" />
          <div className="text-center sm:text-left">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{name}</h1>
            <p className="text-xs text-slate-500">{email}</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-0.5 text-[10px] font-bold text-emerald-400">
              <Shield className="h-3 w-3" /> Pro Member
            </span>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow-emerald-sm transition-all"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  )
}
