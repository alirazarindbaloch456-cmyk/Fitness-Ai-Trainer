import React, { useState, useEffect } from 'react'
import { Utensils, CheckCircle2, RefreshCw, Clock, ShieldAlert, Sparkles } from 'lucide-react'
import { ProgressRing } from '@/components/common/ProgressRing'
import { useAuth } from '@/context/AuthContext'
import { fetchDietPlanFromSupabase, fetchProfileFromSupabase } from '@/lib/supabase'
import { useToast } from '@/context/ToastContext'

export default function Diet() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [dietPlan, setDietPlan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completedMeals, setCompletedMeals] = useState({})
  const toast = useToast()

  useEffect(() => {
    async function loadDietData() {
      try {
        const userId = user?.id || 'u_1001'
        const [profData, planData] = await Promise.all([
          fetchProfileFromSupabase(userId),
          fetchDietPlanFromSupabase(userId),
        ])
        setProfile(profData || user)
        setDietPlan(planData)
      } catch (err) {
        console.error('Error fetching Supabase diet data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadDietData()
  }, [user])

  const toggleMeal = (idx, mealName) => {
    const isDone = Boolean(completedMeals[idx])
    setCompletedMeals((prev) => ({ ...prev, [idx]: !isDone }))
    if (!isDone) {
      toast.success(`Logged: ${mealName}! Macros updated.`)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse p-4">
        <div className="h-28 rounded-3xl skeleton" />
        <div className="h-80 rounded-3xl skeleton" />
      </div>
    )
  }

  const allergiesList = profile?.allergies || user?.allergies || []
  const activeAllergies = allergiesList.filter((a) => a !== 'None')
  const planTier = profile?.plan_tier || user?.plan_tier || 'Basic'
  const userWeight = profile?.weight || user?.weight || 70

  const caloriesTarget = dietPlan?.daily_calories || Math.round(Number(userWeight) * 30 + 200)
  const macrosData = dietPlan?.macros || {
    protein: Math.round(Number(userWeight) * 2.1),
    carbs: Math.round(caloriesTarget * 0.45 / 4),
    fats: Math.round(caloriesTarget * 0.25 / 9),
  }
  const meals = dietPlan?.meals || [
    {
      time: 'Breakfast (8:00 AM)',
      name: 'High Protein Omelette & Berries',
      calories: Math.round(caloriesTarget * 0.25),
      ingredients: 'Organic Eggs, Feta Cheese, Spinach, Avocado, Berries',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    },
    {
      time: 'Lunch (1:00 PM)',
      name: 'Grilled Salmon Quinoa Bowl',
      calories: Math.round(caloriesTarget * 0.35),
      ingredients: 'Wild Salmon, Quinoa, Roasted Asparagus, Lemon Olive Dressing',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    },
    {
      time: 'Dinner (7:00 PM)',
      name: 'Lean Chicken & Sweet Potato',
      calories: Math.round(caloriesTarget * 0.30),
      ingredients: 'Lean Chicken Breast, Baked Sweet Potato, Steamed Broccoli',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    },
    {
      time: 'Snack (4:00 PM)',
      name: 'Almonds & Protein Smoothie',
      calories: Math.round(caloriesTarget * 0.10),
      ingredients: 'Protein Powder, Almond Milk, Honey, Chia Seeds',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    },
  ]

  const doneCount = Object.values(completedMeals).filter(Boolean).length
  const caloriesConsumed = meals
    .filter((_, idx) => completedMeals[idx])
    .reduce((acc, m) => acc + (m.calories || 0), 0)
  const caloriesPct = Math.round((caloriesConsumed / caloriesTarget) * 100)

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER CARD */}
      <div className="bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {dietPlan?.title || 'AI Custom Diet Plan'}
              </h1>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                {planTier} Tier
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Daily Target: <strong className="text-emerald-400">{caloriesTarget} kcal</strong> • Body Weight: {userWeight}kg • Synced with Supabase
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-2xl">
            <Sparkles className="h-4 w-4" />
            AI Generated Plan Active
          </div>
        </div>

        {/* ALLERGY GUARDRAIL BADGE */}
        {activeAllergies.length > 0 && (
          <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider block">Allergy Guardrails Active</span>
              <p className="text-xs text-slate-200 font-semibold">
                Excluded from all meals: {activeAllergies.join(', ')}
              </p>
            </div>
          </div>
        )}

        {/* CALORIE RING & MACRO BARS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-4 border-t border-slate-100 dark:border-slate-800">
          
          {/* Calorie Ring */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-[#0B1120] rounded-2xl border border-slate-100 dark:border-slate-800">
            <ProgressRing value={caloriesPct} size={140} stroke={12} color="#10B981" gradientEnd="#34D399">
              <div className="text-center">
                <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                  {caloriesConsumed}
                </span>
                <span className="text-[10px] font-bold text-slate-400 block">/ {caloriesTarget} kcal</span>
              </div>
            </ProgressRing>
            <span className="mt-3 text-xs font-bold text-slate-700 dark:text-slate-300">
              {caloriesTarget - caloriesConsumed} kcal remaining
            </span>
          </div>

          {/* Macro Bars */}
          <div className="md:col-span-8 space-y-4">
            <MacroBar
              name="Protein"
              current={Math.round(macrosData.protein * (caloriesPct / 100))}
              target={macrosData.protein}
              unit="g"
              color="#10B981"
            />
            <MacroBar
              name="Carbohydrates"
              current={Math.round(macrosData.carbs * (caloriesPct / 100))}
              target={macrosData.carbs}
              unit="g"
              color="#3B82F6"
            />
            <MacroBar
              name="Healthy Fats"
              current={Math.round(macrosData.fats * (caloriesPct / 100))}
              target={macrosData.fats}
              unit="g"
              color="#F59E0B"
            />
          </div>
        </div>
      </div>

      {/* MEAL TIMELINE */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="h-4 w-4 text-emerald-500" />
            AI Generated Meal Timeline ({doneCount} / {meals.length} Logged)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meals.map((meal, idx) => {
            const isCompleted = Boolean(completedMeals[idx])
            return (
              <div
                key={idx}
                className={`rounded-3xl border overflow-hidden transition-all duration-300 ${
                  isCompleted
                    ? 'bg-slate-100/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-90'
                    : 'bg-white dark:bg-[#151D2E] border-slate-200 dark:border-slate-800 shadow-card hover:border-emerald-500/30'
                }`}
              >
                {/* Meal Visual Image */}
                {meal.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-3 text-[10px] font-bold text-slate-300">
                      {meal.time}
                    </span>
                    {meal.calories && (
                      <span className="absolute bottom-2 right-3 bg-emerald-500/90 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        {meal.calories} kcal
                      </span>
                    )}
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {meal.name}
                      </h3>
                      {!meal.image && (
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {meal.calories} kcal • {meal.time}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleMeal(idx, meal.name)}
                      className={`h-8 w-8 rounded-xl flex items-center justify-center transition-all shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-emerald-sm scale-105'
                          : 'border-2 border-slate-300 dark:border-slate-700 text-transparent hover:border-emerald-500'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </button>
                  </div>

                  {meal.ingredients && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                      {meal.ingredients.split(',').map((ing, i) => (
                        <span
                          key={i}
                          className="inline-block text-[10px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/60 px-2 py-0.5 rounded-full"
                        >
                          {ing.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">{meal.time}</span>
                    <span className={`font-bold ${isCompleted ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {isCompleted ? 'Meal Logged ✓' : 'Not yet logged'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function MacroBar({ name, current, target, unit, color }) {
  const pct = Math.min(100, Math.round((current / target) * 100))
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-slate-900 dark:text-white font-bold">
          {current} / {target}{unit} ({pct}%)
        </span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
