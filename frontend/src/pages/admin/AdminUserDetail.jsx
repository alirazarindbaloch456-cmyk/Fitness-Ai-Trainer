import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, Shield, Activity } from 'lucide-react'

export default function AdminUserDetail() {
  const { id } = useParams()

  return (
    <div className="space-y-6 pb-12 text-white max-w-4xl mx-auto">
      <Link to="/admin/users" className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-emerald-400 font-bold">
        <ArrowLeft className="h-4 w-4" /> Back to Users list
      </Link>

      <div className="bg-[#151D2E] border border-slate-800 p-8 rounded-2xl space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
            U
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">User Audit Profile: #{id || 'usr_123'}</h1>
            <span className="text-xs text-slate-400">Registered Member • Status: Active</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
          <div className="p-3 bg-slate-900 rounded-xl">
            <span className="text-slate-400 block">Fitness Score</span>
            <span className="text-base font-bold text-emerald-400">87 / 100</span>
          </div>
          <div className="p-3 bg-slate-900 rounded-xl">
            <span className="text-slate-400 block">Workouts Logged</span>
            <span className="text-base font-bold text-white">42 Sessions</span>
          </div>
        </div>
      </div>
    </div>
  )
}
