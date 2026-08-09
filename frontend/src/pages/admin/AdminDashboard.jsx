import React, { useState, useEffect } from 'react'
import { Users, Activity, Bot, ShieldCheck, AlertTriangle, ArrowUpRight, TrendingUp } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts'

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await adminService.getAnalytics()
        setAnalytics(res)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="h-28 rounded-2xl skeleton" />
          <div className="h-28 rounded-2xl skeleton" />
          <div className="h-28 rounded-2xl skeleton" />
          <div className="h-28 rounded-2xl skeleton" />
        </div>
        <div className="h-80 rounded-2xl skeleton" />
      </div>
    )
  }

  const usageData = [
    { day: 'Mon', calls: 1200 },
    { day: 'Tue', calls: 1450 },
    { day: 'Wed', calls: 1300 },
    { day: 'Thu', calls: 1680 },
    { day: 'Fri', calls: 1900 },
    { day: 'Sat', calls: 2100 },
    { day: 'Sun', calls: 2400 },
  ]

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER */}
      <div className="flex items-center justify-between bg-[#151D2E] border border-slate-800 p-6 rounded-2xl shadow-card text-white">
        <div>
          <h1 className="font-display text-xl font-bold">Admin Control Center</h1>
          <p className="text-xs text-slate-400">System Operations, AI Inference Metrics, and User Moderation</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          System Operational
        </span>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStat title="Total Active Users" value="12,450" change="+12.4%" icon={Users} color="#10B981" />
        <AdminStat title="Daily AI Queries" value="48,920" change="+8.1%" icon={Bot} color="#34D399" />
        <AdminStat title="Flagged Content" value="3 Pending" change="Requires Review" icon={AlertTriangle} color="#F59E0B" />
        <AdminStat title="API Health Score" value="99.98%" change="Optimal" icon={ShieldCheck} color="#3B82F6" />
      </div>

      {/* CHART */}
      <div className="bg-[#151D2E] border border-slate-800 rounded-2xl p-6 shadow-card text-white space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-400" />
            AI Pipeline Latency & Query Rate (7 Days)
          </h2>
          <span className="text-xs font-semibold text-slate-400">Avg Latency: 240ms</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '8px', fontSize: '12px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="calls" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#aiGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function AdminStat({ title, value, change, icon: Icon, color }) {
  return (
    <div className="bg-[#151D2E] border border-slate-800 p-5 rounded-2xl shadow-card text-white flex items-start justify-between">
      <div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{title}</span>
        <span className="text-xl font-extrabold block mt-1">{value}</span>
        <span className="text-[11px] font-bold text-emerald-400 block mt-1">{change}</span>
      </div>
      <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
        <Icon className="h-4 w-4" />
      </div>
    </div>
  )
}
