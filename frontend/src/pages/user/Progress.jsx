import React, { useState, useEffect } from 'react'
import { TrendingUp, Scale, Activity, Trophy, Calendar, Sparkles, Image as ImageIcon } from 'lucide-react'
import { progressService } from '@/services/progressService'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts'

export default function Progress() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sliderPos, setSliderPos] = useState(50)

  useEffect(() => {
    async function load() {
      try {
        const res = await progressService.getProgress()
        setData(res)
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
        <div className="h-24 rounded-3xl skeleton" />
        <div className="h-96 rounded-3xl skeleton" />
      </div>
    )
  }

  const weightHistory = data?.weightHistory || [
    { date: 'Week 1', weight: 75.5 },
    { date: 'Week 2', weight: 74.8 },
    { date: 'Week 3', weight: 74.2 },
    { date: 'Week 4', weight: 73.2 },
  ]
  const frequencyData = data?.workoutFrequency || [
    { week: 'W1', sessions: 4 },
    { week: 'W2', sessions: 5 },
    { week: 'W3', sessions: 4 },
    { week: 'W4', sessions: 5 },
  ]

  return (
    <div className="space-y-8 pb-12">
      {/* TOP STATS CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Current Weight" value="73.2 kg" sub="-2.3 kg this month" icon={Scale} color="#10B981" />
        <StatCard title="Weight Change" value="-2.3 kg" sub="Target: 72.0 kg" icon={TrendingUp} color="#34D399" />
        <StatCard title="Fitness Score" value="87 / 100" sub="Top 5% of users" icon={Activity} color="#3B82F6" />
        <StatCard title="Workout Consistency" value="92%" sub="14 Workout Sessions" icon={Trophy} color="#F59E0B" />
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weight Trend Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              Weight Trend Over Time
            </h3>
            <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
              On Track
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#10B981" strokeWidth={3} dot={{ r: 5, fill: '#10B981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workout Frequency */}
        <div className="lg:col-span-5 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-500" />
            Weekly Workout Frequency
          </h3>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={frequencyData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="week" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Bar dataKey="sessions" fill="#34D399" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* PHOTO COMPARISON SLIDER COMPONENT */}
      <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-emerald-500" />
            Progress Photo Comparison
          </h3>
          <span className="text-xs font-bold text-slate-400">Day 1 vs Day 30</span>
        </div>

        {/* Interactive Slider Container */}
        <div className="relative h-80 rounded-2xl overflow-hidden select-none border border-slate-200 dark:border-slate-800 bg-slate-950">
          
          {/* Current / After Image */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-emerald-950 to-slate-900 text-white font-bold font-display text-lg">
            <span>CURRENT SCAN (DAY 30)</span>
          </div>

          {/* Previous / Before Image Clip */}
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-tr from-slate-900 to-navy-950 text-emerald-400 font-bold font-display text-lg flex items-center justify-center overflow-hidden border-r-2 border-emerald-400"
            style={{ width: `${sliderPos}%` }}
          >
            <span className="whitespace-nowrap">PREVIOUS SCAN (DAY 1)</span>
          </div>

          {/* Interactive Range Input Overlay */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />

          {/* Divider Line visual handle */}
          <div
            className="absolute inset-y-0 pointer-events-none z-10 flex items-center justify-center"
            style={{ left: `calc(${sliderPos}% - 16px)` }}
          >
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white shadow-emerald-sm flex items-center justify-center font-bold text-xs">
              ↔
            </div>
          </div>
        </div>

        <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>← Drag slider to compare past vs present posture</span>
          <span className="text-emerald-500 font-semibold">Body Composition: Lean Gains Detected</span>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, sub, icon: Icon, color }) {
  return (
    <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-card flex items-start justify-between">
      <div>
        <span className="text-[10px] font-bold text-slate-400 block">{title}</span>
        <span className="text-xl font-extrabold text-slate-900 dark:text-white block mt-1">{value}</span>
        <span className="text-[11px] font-semibold text-emerald-500 block mt-1">{sub}</span>
      </div>
      <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  )
}
