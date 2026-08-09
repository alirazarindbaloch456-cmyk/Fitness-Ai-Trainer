import React, { useState, useEffect } from 'react'
import { CalendarCheck, Utensils, Droplets, Dumbbell, Moon, CheckCircle2, Flame, Sparkles } from 'lucide-react'
import { ProgressRing } from '@/components/common/ProgressRing'
import { habitService } from '@/services/habitService'
import { useToast } from '@/context/ToastContext'

export default function Habits() {
  const [habitsList, setHabitsList] = useState([])
  const [week, setWeek] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    async function load() {
      try {
        const [hRes, wRes] = await Promise.all([habitService.getHabits(), habitService.getWeek()])
        setHabitsList(hRes)
        setWeek(wRes)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const toggleHabit = (id) => {
    setHabitsList((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const newCurrent = h.current >= h.target ? 0 : h.target
          const isDone = newCurrent >= h.target
          if (isDone) toast.success(`Completed habit: ${h.name}! 🔥`)
          return { ...h, current: newCurrent }
        }
        return h
      })
    )
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-20 rounded-3xl skeleton" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-44 rounded-3xl skeleton" />
          <div className="h-44 rounded-3xl skeleton" />
        </div>
      </div>
    )
  }

  const primaryHabits = [
    { key: 'nutrition', name: 'Macro Nutrition Target', icon: Utensils, id: habitsList[0]?.id || '1', current: habitsList[0]?.current || 3, target: habitsList[0]?.target || 3, streak: 12 },
    { key: 'water', name: '3.0L Water Intake', icon: Droplets, id: habitsList[1]?.id || '2', current: habitsList[1]?.current || 2.4, target: habitsList[1]?.target || 3.0, streak: 14 },
    { key: 'workout', name: 'Daily Workout Session', icon: Dumbbell, id: habitsList[2]?.id || '3', current: habitsList[2]?.current || 1, target: habitsList[2]?.target || 1, streak: 8 },
    { key: 'sleep', name: '8 Hours Sleep', icon: Moon, id: habitsList[3]?.id || '4', current: habitsList[3]?.current || 8, target: habitsList[3]?.target || 8, streak: 10 },
  ]

  const calendarDays = [
    { day: 'Mon', date: 'May 1', status: 'completed' },
    { day: 'Tue', date: 'May 2', status: 'completed' },
    { day: 'Wed', date: 'May 3', status: 'completed' },
    { day: 'Thu', date: 'May 4', status: 'completed' },
    { day: 'Fri', date: 'May 5', status: 'completed' },
    { day: 'Sat', date: 'May 6', status: 'missed' },
    { day: 'Sun', date: 'May 7', status: 'today' },
  ]

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER CARD */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Habit Consistency</h1>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
              88% Average
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Build discipline through daily tracking of core wellness habits.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-2xl">
          <Flame className="h-5 w-5 text-amber-500 animate-bounce" />
          <span className="text-xs font-extrabold text-slate-900 dark:text-white">14 Day Streak!</span>
        </div>
      </div>

      {/* 4 PRIMARY HABIT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryHabits.map((habit) => {
          const Icon = habit.icon
          const pct = Math.min(100, Math.round((habit.current / habit.target) * 100))
          const isDone = pct >= 100

          return (
            <div
              key={habit.key}
              onClick={() => toggleHabit(habit.id)}
              className={`cursor-pointer rounded-3xl border p-5 transition-all duration-300 ${
                isDone
                  ? 'bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500/40 shadow-glow'
                  : 'bg-white dark:bg-[#151D2E] border-slate-200 dark:border-slate-800 shadow-card hover:-translate-y-1'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Icon className="h-5 w-5" />
                </div>
                <ProgressRing value={pct} size={42} stroke={4} color="#10B981">
                  {isDone ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <span className="text-[10px] font-bold text-slate-500">{pct}%</span>}
                </ProgressRing>
              </div>

              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">{habit.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                {habit.current} / {habit.target} Logged
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Streak</span>
                <span className="font-bold text-amber-500 flex items-center gap-1">
                  <Flame className="h-3 w-3" /> {habit.streak} Days
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* WEEKLY CALENDAR GRID */}
      <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CalendarCheck className="h-4 w-4 text-emerald-500" />
          Weekly Completion History
        </h2>

        <div className="grid grid-cols-7 gap-3 pt-2">
          {calendarDays.map((cd, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-3 text-center space-y-2 border transition-all ${
                cd.status === 'completed'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                  : cd.status === 'missed'
                  ? 'bg-red-500/10 border-red-500/30 text-red-500'
                  : 'bg-slate-100 dark:bg-navy-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white ring-2 ring-emerald-500'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider block">{cd.day}</span>
              <span className="text-xs font-extrabold block">{cd.date}</span>
              <div className="flex justify-center pt-1">
                {cd.status === 'completed' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                {cd.status === 'missed' && <span className="text-xs font-bold text-red-500">✕</span>}
                {cd.status === 'today' && <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
