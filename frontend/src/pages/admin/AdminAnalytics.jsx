import React from 'react'
import { BarChart3, Activity, Users, TrendingUp } from 'lucide-react'

export default function AdminAnalytics() {
  return (
    <div className="space-y-6 pb-12 text-white">
      <div className="bg-[#151D2E] border border-slate-800 p-6 rounded-2xl">
        <h1 className="font-display text-xl font-bold">System Analytics & Growth</h1>
        <p className="text-xs text-slate-400">Platform performance, active subscriber engagement, and token utilization</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#151D2E] border border-slate-800 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Monthly Recurring Revenue</span>
          <span className="text-2xl font-extrabold text-emerald-400">$48,200</span>
          <span className="text-xs text-slate-400 block">+14.2% from last month</span>
        </div>
        <div className="bg-[#151D2E] border border-slate-800 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Workout Completion Rate</span>
          <span className="text-2xl font-extrabold text-emerald-400">86.4%</span>
          <span className="text-xs text-slate-400 block">High retention benchmark</span>
        </div>
        <div className="bg-[#151D2E] border border-slate-800 p-5 rounded-2xl space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">AI Token Expenditure</span>
          <span className="text-2xl font-extrabold text-teal-400">14.8M</span>
          <span className="text-xs text-slate-400 block">Optimal caching efficiency</span>
        </div>
      </div>
    </div>
  )
}
