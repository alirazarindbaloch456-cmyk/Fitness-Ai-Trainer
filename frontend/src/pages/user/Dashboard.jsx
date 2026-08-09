import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Flame,
  Dumbbell,
  Utensils,
  CalendarCheck,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  ChevronRight,
  Zap,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react'
import { ProgressRing } from '@/components/common/ProgressRing'
import { useAuth } from '@/context/AuthContext'
import { fetchProfileFromSupabase, fetchWorkoutPlanFromSupabase } from '@/lib/supabase'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts'

export default function Dashboard() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [workoutPlan, setWorkoutPlan] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDynamicData() {
      try {
        const userId = user?.id || 'u_1001'
        const [profData, planData] = await Promise.all([
          fetchProfileFromSupabase(userId),
          fetchWorkoutPlanFromSupabase(userId),
        ])
        setProfile(profData || user)
        setWorkoutPlan(planData)
      } catch (err) {
        console.error('Error fetching Supabase dashboard data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadDynamicData()
  }, [user])

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse p-4">
        <div className="h-28 rounded-3xl skeleton" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-96 rounded-3xl skeleton" />
          <div className="lg:col-span-4 h-96 rounded-3xl skeleton" />
        </div>
      </div>
    )
  }

  const userName = profile?.name || user?.name || 'Athlete'
  const planTier = profile?.plan_tier || user?.plan_tier || 'Basic'
  const workoutLoc = profile?.workout_location || user?.workout_location || 'Home'
  const userWeight = profile?.weight || user?.weight || 70
  const allergiesList = profile?.allergies || user?.allergies || ['None']
  const diseasesList = profile?.diseases || user?.diseases || ['None']

  const activeWorkoutTitle = workoutPlan?.title || `${workoutLoc} ${planTier} AI Workout Split`
  const exercises = workoutPlan?.exercises || []

  const weightHist = [
    { day: 'Mon', weight: Number(userWeight) + 1.2 },
    { day: 'Tue', weight: Number(userWeight) + 0.9 },
    { day: 'Wed', weight: Number(userWeight) + 0.6 },
    { day: 'Thu', weight: Number(userWeight) + 0.4 },
    { day: 'Fri', weight: Number(userWeight) + 0.2 },
    { day: 'Sat', weight: Number(userWeight) + 0.1 },
    { day: 'Sun', weight: Number(userWeight) },
  ]

  const weeklyAct = [
    { day: 'M', value: 80 },
    { day: 'T', value: 95 },
    { day: 'W', value: 60 },
    { day: 'T', value: 100 },
    { day: 'F', value: 85 },
    { day: 'S', value: 90 },
    { day: 'S', value: 40 },
  ]

  return (
    <div className="space-y-8 pb-12">
      {/* TOP HEADER: GREETING & QUICK METRICS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-card">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Good morning, {userName.split(' ')[0]} 👋
            </h1>
            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider">
              {planTier} Tier Member
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Dynamic Supabase plan active: <strong className="text-emerald-500">{workoutLoc} Environment</strong> • Body Weight: <strong className="text-white">{userWeight} kg</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-3 md:pt-0">
          <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 px-4 py-2.5 rounded-2xl">
            <Flame className="h-5 w-5 text-amber-500 animate-bounce" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 block">Streak</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">3 Days</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 rounded-2xl">
            <Zap className="h-5 w-5 text-emerald-400" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">Location</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">{workoutLoc} Plan</span>
            </div>
          </div>
        </div>
      </div>

      {/* HEALTH GUARDRAILS BADGES (ALLERGIES & MEDICAL CONDITIONS) */}
      {(allergiesList.length > 0 || diseasesList.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider block">Active Allergy Guardrails</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5">
                {allergiesList.filter(a => a !== 'None').join(', ') || 'No food allergies specified'}
              </p>
            </div>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-cyan-400 shrink-0" />
            <div>
              <span className="text-[10px] font-extrabold uppercase text-cyan-400 tracking-wider block">Medical & Physical Adaptations</span>
              <p className="text-xs text-slate-200 font-semibold mt-0.5">
                {diseasesList.filter(d => d !== 'None').join(', ') || 'No physical conditions specified'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* GRID SECTION: SIGNATURE FITNESS SCORE & TODAY'S PLAN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIGNATURE FITNESS SCORE CARD */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card hover:border-emerald-500/30 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-500" />
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">Signature Fitness Readiness</h2>
            </div>
            <span className="text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
              Optimal
            </span>
          </div>

          {/* CIRCULAR GAUGE */}
          <div className="my-6 flex flex-col items-center justify-center">
            <ProgressRing value={88} size={170} stroke={14} color="#10B981" gradientEnd="#34D399">
              <div className="text-center">
                <span className="font-display text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">88</span>
                <span className="text-xs font-bold text-slate-400 block -mt-1">/ 100</span>
              </div>
            </ProgressRing>
            <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400 text-center">
              AI Algorithmic Score
            </p>
          </div>

          {/* BREAKDOWN CATEGORIES */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <CategoryScore label="Workout Adaptability" value={92} color="#10B981" />
            <CategoryScore label="Nutritional Precision" value={88} color="#34D399" />
            <CategoryScore label="Safety & Guardrails" value={95} color="#F59E0B" />
          </div>
        </div>

        {/* TODAY'S PLAN & PROGRESS */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* TODAY'S PLAN HERO CARD */}
          <div className="bg-gradient-to-br from-[#0B1120] to-[#151D2E] border border-slate-800 rounded-3xl p-6 text-white shadow-lift relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Dynamic AI Plan</span>
              </div>
              <span className="text-xs text-slate-400">{exercises.length} AI Exercises</span>
            </div>

            <h3 className="font-display text-xl font-bold mb-2">{activeWorkoutTitle}</h3>
            <p className="text-xs text-slate-300 max-w-md mb-6 leading-relaxed">
              Customized for {workoutLoc} equipment • {userWeight}kg target progression.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/workout"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-6 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all duration-200"
              >
                <span>View Full Workout Exercises</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* MINI METRIC CARDS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MetricProgressCard
              title="Calorie Target"
              subtitle={`${Math.round(userWeight * 30 + 200)} kcal`}
              percentage={82}
              icon={Utensils}
              color="#10B981"
            />
            <MetricProgressCard
              title="Daily Habits"
              subtitle="3 of 4 Done"
              percentage={75}
              icon={CalendarCheck}
              color="#34D399"
            />
            <MetricProgressCard
              title="Hydration Target"
              subtitle="2.8 L / 3.0 L"
              percentage={88}
              icon={Activity}
              color="#3B82F6"
            />
          </div>

          {/* AI COACH INSIGHT BANNER */}
          <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-card flex items-start gap-4">
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">AI Coach Guardrail Active</span>
                <Link to="/diet" className="text-[11px] font-bold text-slate-400 hover:text-emerald-500 flex items-center gap-1">
                  View Diet Plan <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                "Your diet plan strictly filters out {allergiesList.join(', ')}. Stay consistent with your {userWeight}kg target!"
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weight Trend Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">Weight Trend Log</h3>
              <p className="text-[11px] text-slate-400">Target Body Weight: {userWeight} kg</p>
            </div>
            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" /> Synchronized with Supabase
            </span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightHist} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="weight" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#weightGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Bar Chart */}
        <div className="lg:col-span-5 bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">Weekly Training Intensity</h3>
              <p className="text-[11px] text-slate-400">{workoutLoc} Routine Split</p>
            </div>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyAct} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                />
                <Bar dataKey="value" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  )
}

function CategoryScore({ label, value, color }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-slate-600 dark:text-slate-400">{label}</span>
        <span className="text-slate-900 dark:text-white font-bold">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

function MetricProgressCard({ title, subtitle, percentage, icon: Icon, color }) {
  return (
    <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-card flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-[11px] font-bold text-slate-400 block">{title}</span>
        <span className="text-xs font-extrabold text-slate-900 dark:text-white block">{subtitle}</span>
      </div>
      <ProgressRing value={percentage} size={42} stroke={4} color={color}>
        <Icon className="h-4 w-4 text-slate-500 dark:text-slate-300" />
      </ProgressRing>
    </div>
  )
}
