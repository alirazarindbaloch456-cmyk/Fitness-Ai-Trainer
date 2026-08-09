import React, { useState, useEffect } from 'react'
import { Dumbbell, CheckCircle2, Clock, Play, Flame, X, Sparkles } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { fetchWorkoutPlanFromSupabase, fetchProfileFromSupabase } from '@/lib/supabase'
import { useToast } from '@/context/ToastContext'

export default function Workout() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [workoutPlan, setWorkoutPlan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeModal, setActiveModal] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(90)
  const [timerRunning, setTimerRunning] = useState(false)
  const [completedExercises, setCompletedExercises] = useState({})
  const toast = useToast()

  useEffect(() => {
    async function loadWorkoutData() {
      try {
        const userId = user?.id || 'u_1001'
        const [profData, planData] = await Promise.all([
          fetchProfileFromSupabase(userId),
          fetchWorkoutPlanFromSupabase(userId),
        ])
        setProfile(profData || user)
        setWorkoutPlan(planData)
      } catch (err) {
        console.error('Error fetching Supabase workout data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadWorkoutData()
  }, [user])

  // Timer interval
  useEffect(() => {
    let interval = null
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((s) => s - 1), 1000)
    } else if (timerSeconds === 0) {
      setTimerRunning(false)
      toast.info('Rest timer finished! Ready for next set 💪')
    }
    return () => clearInterval(interval)
  }, [timerRunning, timerSeconds, toast])

  const toggleExercise = (exIdx, exName) => {
    const isDone = Boolean(completedExercises[exIdx])
    setCompletedExercises((prev) => ({ ...prev, [exIdx]: !isDone }))

    if (!isDone) {
      toast.success(`Completed: ${exName}! 90s Rest timer started.`)
      setTimerSeconds(90)
      setTimerRunning(true)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse p-4">
        <div className="h-20 rounded-3xl skeleton" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-64 rounded-3xl skeleton" />
          <div className="h-64 rounded-3xl skeleton" />
        </div>
      </div>
    )
  }

  const workoutLocation = profile?.workout_location || user?.workout_location || 'Home'
  const planTier = profile?.plan_tier || user?.plan_tier || 'Basic'
  const title = workoutPlan?.title || `${workoutLocation} ${planTier} AI Workout Split`
  const exercises = workoutPlan?.exercises || [
    {
      name: 'Dumbbell Goblet Squat',
      sets: 4,
      reps: '12-15 reps',
      muscle: 'Quadriceps & Glutes',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80',
      instructions: 'Keep your chest tall, elbows inside knees at bottom.',
    },
    {
      name: 'Push-Ups to Chest Fly',
      sets: 4,
      reps: '15-20 reps',
      muscle: 'Chest & Triceps',
      image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80',
      instructions: 'Engage core, lower until chest touches floor smoothly.',
    },
  ]

  const doneCount = Object.values(completedExercises).filter(Boolean).length
  const progressPct = exercises.length > 0 ? Math.round((doneCount / exercises.length) * 100) : 0

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-card">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
              {planTier} Tier
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Environment: <strong className="text-emerald-500">{workoutLocation} Equipment Split</strong> • Synced with Supabase
          </p>
        </div>

        {/* Start Workout Primary CTA Button */}
        <button
          onClick={() => setActiveModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-7 py-3.5 text-xs font-bold text-white shadow-emerald-sm transition-all hover:-translate-y-0.5"
        >
          <Play className="h-4 w-4 fill-white" />
          <span>Start Active Workout Mode</span>
        </button>
      </div>

      {/* TIMER & PROGRESS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-2xl">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-bold text-emerald-400">AI Form & Visual Guides Active</span>
        </div>

        {/* Rest Timer Widget */}
        <div className="flex items-center gap-3 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-2xl shadow-card">
          <Clock className={`h-4 w-4 ${timerRunning ? 'text-emerald-500 animate-pulse' : 'text-slate-400'}`} />
          <div className="text-xs">
            <span className="text-slate-400 block text-[10px] font-bold uppercase">Rest Timer</span>
            <span className="font-extrabold text-slate-900 dark:text-white font-mono">
              {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="ml-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 px-2 py-1 text-[11px] font-bold text-emerald-500"
          >
            {timerRunning ? 'Pause' : 'Start'}
          </button>
        </div>
      </div>

      {/* TODAY'S EXERCISES LIST WITH IMAGE CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Flame className="h-4 w-4 text-emerald-500" />
            AI Generated Exercises ({doneCount} / {exercises.length} Completed)
          </h2>
          <div className="w-36 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercises.map((ex, idx) => {
            const isCompleted = Boolean(completedExercises[idx])
            return (
              <div
                key={idx}
                className={`rounded-3xl border overflow-hidden transition-all duration-300 ${
                  isCompleted
                    ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/40'
                    : 'bg-white dark:bg-[#151D2E] border-slate-200 dark:border-slate-800 shadow-card hover:border-slate-300'
                }`}
              >
                {/* Exercise Visual Image */}
                {ex.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <img src={ex.image} alt={ex.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-emerald-500/90 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                      {ex.muscle || 'Target Muscle'}
                    </span>
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{ex.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {ex.sets} Sets × {ex.reps}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleExercise(idx, ex.name)}
                      className={`h-8 w-8 rounded-xl flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-emerald-sm scale-105'
                          : 'border-2 border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-transparent'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </button>
                  </div>

                  {ex.instructions && (
                    <p className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-900/60 p-2.5 rounded-xl leading-relaxed">
                      💡 {ex.instructions}
                    </p>
                  )}

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Rest: 90 seconds</span>
                    <span className={`font-bold ${isCompleted ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {isCompleted ? 'Completed ✓' : 'Ready'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ACTIVE WORKOUT MODE MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 shadow-lift space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-emerald-500" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">Active Workout Tracker</h2>
              </div>
              <button onClick={() => setActiveModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="text-center py-4 space-y-2">
              <span className="text-xs font-bold text-emerald-500 uppercase">{workoutLocation} Routine</span>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {exercises[0]?.name || 'Current Exercise'}
              </h3>
              <p className="text-xs text-slate-400">Target: {exercises[0]?.reps || '12 Reps'}</p>
            </div>

            <div className="flex justify-center gap-4 py-4">
              <button
                onClick={() => {
                  toast.success('Exercise set logged!')
                  setActiveModal(false)
                }}
                className="rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-8 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all"
              >
                Complete Set & Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
