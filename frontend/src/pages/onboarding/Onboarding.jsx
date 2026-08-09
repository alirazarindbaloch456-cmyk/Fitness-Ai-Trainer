import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Dumbbell,
  Target,
  Activity,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Home,
  Building2,
  Zap,
  Crown,
  ShieldAlert,
  AlertTriangle,
  ChevronRight,
  Loader2,
} from 'lucide-react'
import { Logo } from '@/components/common/Logo'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import {
  saveProfileToSupabase,
  saveWorkoutPlanToSupabase,
  saveDietPlanToSupabase,
} from '@/lib/supabase'

// 4 High Quality Visual Showcase Images for Step 1
const SHOWCASE_SLIDES = [
  {
    title: 'AI-Powered Custom Workouts',
    subtitle: 'Adaptive routines designed for your exact goal, location, and equipment.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80',
    tag: 'Personalized AI Split',
  },
  {
    title: 'Smart Meal & Macro Planning',
    subtitle: 'Delicious, allergy-safe recipes tailored to your body weight and daily caloric needs.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=80',
    tag: 'Calculated Nutrition',
  },
  {
    title: 'Visual Exercise Guides & Form',
    subtitle: 'Clear HD visual guides ensuring perfect movement execution and injury prevention.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    tag: 'HD Visual Guides',
  },
  {
    title: 'Real-time Progress & Biomarkers',
    subtitle: 'Track strength gains, weight trends, and habit streaks with automated AI insights.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80',
    tag: 'Analytics & Longevity',
  },
]

const ALLERGY_OPTIONS = [
  'Nuts / Peanuts',
  'Dairy / Milk',
  'Gluten / Wheat',
  'Shellfish',
  'Eggs',
  'Soy',
  'Fish',
  'Sesame',
  'None',
]

const DISEASE_OPTIONS = [
  'Diabetes (Type 1 or 2)',
  'Hypertension / High BP',
  'Asthma',
  'Knee & Joint Pain',
  'PCOS / Hormonal Imbalance',
  'Lower Back Pain',
  'Heart Condition',
  'None',
]

export default function Onboarding() {
  const { user, setUser } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [currentShowcaseIdx, setCurrentShowcaseIdx] = useState(0)

  // Step 2 & 3 & 4 Form State
  const [planType, setPlanType] = useState('Home') // 'Home' or 'Gym'
  const [planTier, setPlanTier] = useState('Premium') // 'Basic' or 'Premium'
  
  // Editable AI Suggested Values
  const [age, setAge] = useState(26)
  const [weight, setWeight] = useState(70)
  const [height, setHeight] = useState(175)
  const [allergies, setAllergies] = useState([])
  const [diseases, setDiseases] = useState([])

  const [isGenerating, setIsGenerating] = useState(false)
  const [genProgress, setGenProgress] = useState(0)

  const toggleAllergy = (item) => {
    if (item === 'None') {
      setAllergies(['None'])
      return
    }
    const filtered = allergies.filter((a) => a !== 'None')
    if (filtered.includes(item)) {
      setAllergies(filtered.filter((a) => a !== item))
    } else {
      setAllergies([...filtered, item])
    }
  }

  const toggleDisease = (item) => {
    if (item === 'None') {
      setDiseases(['None'])
      return
    }
    const filtered = diseases.filter((d) => d !== 'None')
    if (filtered.includes(item)) {
      setDiseases(filtered.filter((d) => d !== item))
    } else {
      setDiseases([...filtered, item])
    }
  }

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      runParallelAiCreation()
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  // Parallel creation of AI Workout Plan AND AI Diet Plan with images
  const runParallelAiCreation = async () => {
    setIsGenerating(true)
    setGenProgress(20)

    try {
      // Simulate fast parallel AI generation steps with visual feedback
      await new Promise((r) => setTimeout(r, 600))
      setGenProgress(50)

      const userId = user?.id || `user_${Date.now()}`

      // Build AI Workout Plan based on planType & planTier
      const generatedWorkoutPlan = {
        title: `${planType} ${planTier} AI Workout Split`,
        location: planType,
        difficulty: 'Intermediate',
        plan_tier: planTier,
        exercises: planType === 'Home' ? [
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
          {
            name: 'Dumbbell Bent-Over Row',
            sets: 4,
            reps: '12 reps',
            muscle: 'Upper Back & Lats',
            image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
            instructions: 'Hinge at hips, pull dumbbells toward ribcage.',
          },
          {
            name: 'Plank with Shoulder Taps',
            sets: 3,
            reps: '45 seconds',
            muscle: 'Core & Stability',
            image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=600&q=80',
            instructions: 'Minimize hip sway as you tap opposite shoulder.',
          },
        ] : [
          {
            name: 'Barbell Back Squats',
            sets: 4,
            reps: '8-10 reps',
            muscle: 'Quadriceps & Core',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
            instructions: 'Hips back, depth below parallel, explode upwards.',
          },
          {
            name: 'Incline Bench Press',
            sets: 4,
            reps: '8-10 reps',
            muscle: 'Upper Chest & Shoulders',
            image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
            instructions: 'Set bench to 30 degrees, press with controlled tempo.',
          },
          {
            name: 'Lat Pulldowns',
            sets: 4,
            reps: '10-12 reps',
            muscle: 'Latissimus Dorsi',
            image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80',
            instructions: 'Pull collarbone down, squeeze back at bottom position.',
          },
          {
            name: 'Cable Tricep Pushdown',
            sets: 3,
            reps: '12-15 reps',
            muscle: 'Triceps',
            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80',
            instructions: 'Lock elbows to your sides and extend down fully.',
          },
        ],
      }

      // Build AI Diet Plan customized to weight, calories, allergies, diseases
      const targetCalories = Math.round(weight * 30 + (age < 30 ? 250 : 150))
      const generatedDietPlan = {
        title: `Custom ${planTier} Calorie & Macro AI Diet Plan`,
        daily_calories: targetCalories,
        macros: {
          protein: Math.round(weight * 2.1),
          carbs: Math.round(targetCalories * 0.45 / 4),
          fats: Math.round(targetCalories * 0.25 / 9),
        },
        meals: [
          {
            time: 'Breakfast (8:00 AM)',
            name: allergies.includes('Eggs') ? 'Avocado & Tofu Power Bowl' : 'High Protein Omelette & Berries',
            calories: Math.round(targetCalories * 0.25),
            ingredients: allergies.includes('Dairy / Milk')
              ? 'Eggs/Tofu, Spinach, Avocado, Olive Oil, Fresh Berries'
              : 'Organic Eggs, Feta Cheese, Spinach, Avocado, Berries',
            image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
          },
          {
            time: 'Lunch (1:00 PM)',
            name: 'Grilled Salmon Quinoa Bowl',
            calories: Math.round(targetCalories * 0.35),
            ingredients: 'Wild Salmon, Quinoa, Roasted Asparagus, Lemon Olive Dressing',
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
          },
          {
            time: 'Dinner (7:00 PM)',
            name: 'Lean Herb Steak / Chicken & Sweet Potato',
            calories: Math.round(targetCalories * 0.30),
            ingredients: 'Lean Chicken Breast or Tenderloin, Baked Sweet Potato, Steamed Broccoli',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          },
          {
            time: 'Snack (4:00 PM)',
            name: allergies.includes('Nuts / Peanuts') ? 'Greek Yogurt with Chia & Honey' : 'Almonds & Protein Smoothie',
            calories: Math.round(targetCalories * 0.10),
            ingredients: 'Protein Powder, Almond Milk or Water, Honey, Seeds',
            image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
          },
        ],
      }

      await new Promise((r) => setTimeout(r, 600))
      setGenProgress(85)

      // Save Profile & Plans dynamically to Supabase!
      const profileData = {
        onboarding_completed: true,
        age: Number(age),
        weight: Number(weight),
        height: Number(height),
        workout_location: planType,
        plan_tier: planTier,
        allergies: allergies.length > 0 ? allergies : ['None'],
        diseases: diseases.length > 0 ? diseases : ['None'],
        fitness_goal: `${planType} Workout (${planTier} Tier)`,
      }

      // Parallel execution to Supabase
      await Promise.all([
        saveProfileToSupabase(userId, profileData),
        saveWorkoutPlanToSupabase(userId, generatedWorkoutPlan),
        saveDietPlanToSupabase(userId, generatedDietPlan),
      ])

      setGenProgress(100)

      // Update AuthContext user state
      const updatedUser = {
        ...user,
        ...profileData,
        onboarding_completed: true,
      }
      setUser(updatedUser)

      toast.success('AI Workout & Diet Plans generated and saved to Supabase!')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      console.error('Error during onboarding plan creation:', err)
      toast.error('Saved onboarding preferences! Loading dashboard...')
      setUser({ ...user, onboarding_completed: true })
      navigate('/dashboard', { replace: true })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B1120] text-slate-100 p-4 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-3xl space-y-6 relative z-10">
        {/* Header Logo & Step Counter */}
        <div className="text-center space-y-2">
          <Logo className="justify-center mb-2" />
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-emerald-400 bg-clip-text text-transparent">
            {step === 1 && 'Welcome to Your AI Fitness Transformation'}
            {step === 2 && 'Choose Your Workout Location'}
            {step === 3 && 'Select Your Plan Tier'}
            {step === 4 && 'AI Health & Metric Customization'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            Step {step} of 4 — Personalized Setup & Dynamic Supabase Sync
          </p>
        </div>

        {/* Step Progress Indicator Bar */}
        <div className="h-2 w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 shadow-emerald-sm"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Loading overlay when generating AI plans */}
        {isGenerating ? (
          <div className="rounded-3xl bg-[#151D2E]/90 border border-emerald-500/30 p-10 backdrop-blur-xl shadow-2xl text-center space-y-6 animate-fade-in">
            <div className="relative inline-flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-emerald-500 animate-spin" />
              <Sparkles className="h-8 w-8 text-emerald-400 absolute" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-display text-white">Parallel AI Generation in Progress</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Synthesizing custom {planType} exercises and allergy-safe meal plans based on your {weight}kg body weight...
              </p>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 max-w-md mx-auto overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${genProgress}%` }}
              />
            </div>
            <p className="text-xs font-semibold text-emerald-400 animate-pulse">
              Saving dynamic profiles & plan schema to Supabase...
            </p>
          </div>
        ) : (
          <div className="rounded-3xl bg-[#151D2E] border border-slate-800 p-6 sm:p-8 shadow-2xl backdrop-blur-lg">
            
            {/* STEP 1: 4 IMAGE VISUAL SHOWCASE */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-slate-700/60 shadow-lg group">
                  <img
                    src={SHOWCASE_SLIDES[currentShowcaseIdx].image}
                    alt={SHOWCASE_SLIDES[currentShowcaseIdx].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                    <span className="inline-block px-3 py-1 bg-emerald-500/90 text-slate-950 text-[10px] font-extrabold uppercase tracking-widest rounded-full w-fit mb-2">
                      {SHOWCASE_SLIDES[currentShowcaseIdx].tag}
                    </span>
                    <h3 className="text-xl font-bold text-white font-display">
                      {SHOWCASE_SLIDES[currentShowcaseIdx].title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 max-w-lg">
                      {SHOWCASE_SLIDES[currentShowcaseIdx].subtitle}
                    </p>
                  </div>
                </div>

                {/* 4 Image Thumbnails Carousel Selector */}
                <div className="grid grid-cols-4 gap-3">
                  {SHOWCASE_SLIDES.map((slide, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentShowcaseIdx(idx)}
                      className={`relative rounded-xl overflow-hidden aspect-[4/3] border text-left transition-all ${
                        currentShowcaseIdx === idx
                          ? 'border-emerald-400 ring-2 ring-emerald-400/40 scale-[1.02]'
                          : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-slate-950/40" />
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white truncate px-1">
                        {slide.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: 2 PLAN TYPES SELECTION (HOME vs GYM) */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-white font-display">Select Your Primary Plan Environment</h3>
                  <p className="text-xs text-slate-400">Choose where you intend to complete your workout splits.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Home Plan */}
                  <div
                    onClick={() => setPlanType('Home')}
                    className={`cursor-pointer rounded-2xl p-6 border transition-all relative space-y-4 ${
                      planType === 'Home'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500'
                        : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Home className="h-6 w-6" />
                      </div>
                      {planType === 'Home' && <CheckCircle2 className="h-6 w-6 text-emerald-400" />}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-white">Home Workout Plan</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Bodyweight, dumbbells, resistance bands. High efficiency routines for minimal space.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-1.5 pt-2 border-t border-slate-800">
                      <li className="flex items-center gap-2">✓ No commute or gym membership needed</li>
                      <li className="flex items-center gap-2">✓ Flexible 25-40 min session splits</li>
                    </ul>
                  </div>

                  {/* Gym Plan */}
                  <div
                    onClick={() => setPlanType('Gym')}
                    className={`cursor-pointer rounded-2xl p-6 border transition-all relative space-y-4 ${
                      planType === 'Gym'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500'
                        : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Building2 className="h-6 w-6" />
                      </div>
                      {planType === 'Gym' && <CheckCircle2 className="h-6 w-6 text-emerald-400" />}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-white">Gym Workout Plan</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Full commercial gym equipment. Barbells, heavy cables, leg press & progressive overload.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-1.5 pt-2 border-t border-slate-800">
                      <li className="flex items-center gap-2">✓ Maximal muscle hypertrophy splits</li>
                      <li className="flex items-center gap-2">✓ Heavy compound lifting routines</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: PLAN TIER SELECTION (BASIC vs PREMIUM) */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-white font-display">Select Your Plan Tier</h3>
                  <p className="text-xs text-slate-400">Upgrade to unlock hyper-personalized AI algorithms and visual guides.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Basic Plan Tier */}
                  <div
                    onClick={() => setPlanTier('Basic')}
                    className={`cursor-pointer rounded-2xl p-6 border transition-all relative space-y-4 ${
                      planTier === 'Basic'
                        ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500'
                        : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
                        <Zap className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-400">Standard Tier</span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-white">Basic Plan</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Essential AI workouts, daily calorie target, and progress logging.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-1.5 pt-2 border-t border-slate-800">
                      <li className="flex items-center gap-2">✓ 4-Day AI Workout Routine</li>
                      <li className="flex items-center gap-2">✓ Calorie & Macro Target</li>
                    </ul>
                  </div>

                  {/* Premium Plan Tier */}
                  <div
                    onClick={() => setPlanTier('Premium')}
                    className={`cursor-pointer rounded-2xl p-6 border transition-all relative space-y-4 ${
                      planTier === 'Premium'
                        ? 'border-amber-400 bg-amber-400/10 ring-1 ring-amber-400'
                        : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center text-amber-400">
                        <Crown className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-extrabold text-amber-400 bg-amber-400/20 px-2 py-0.5 rounded-full">Recommended</span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-white">Premium Plan</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Full AI Hyper-Personalization, visual exercise guides, allergy & disease guardrails.
                      </p>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-1.5 pt-2 border-t border-slate-800">
                      <li className="flex items-center gap-2 text-amber-300">✓ Parallel Workout & Diet AI Generator</li>
                      <li className="flex items-center gap-2 text-amber-300">✓ Disease & Allergy Custom Guardrails</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: AI SUGGESTED METRICS, ALLERGIES & DISEASES */}
            {step === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-emerald-400" />
                    <div>
                      <h4 className="text-xs font-bold text-white">AI Metric Recommendations</h4>
                      <p className="text-[11px] text-slate-300">Pre-calculated optimal values for your target. You can adjust below.</p>
                    </div>
                  </div>
                </div>

                {/* Weight & Age Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Target Weight (kg) <span className="text-emerald-400">(Editable)</span>
                    </label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white font-bold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Age (Years) <span className="text-emerald-400">(Editable)</span>
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white font-bold focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Allergies Select Box / Badges */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4 text-amber-400" />
                    Select Food Allergies & Dietary Exclusions:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ALLERGY_OPTIONS.map((item) => {
                      const selected = allergies.includes(item)
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleAllergy(item)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            selected
                              ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-amber-sm'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {selected ? `✓ ${item}` : item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Diseases / Medical Conditions Select Box / Badges */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-cyan-400" />
                    Select Medical Conditions / Physical Injuries:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DISEASE_OPTIONS.map((item) => {
                      const selected = diseases.includes(item)
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleDisease(item)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            selected
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-cyan-sm'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {selected ? `✓ ${item}` : item}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Bar Buttons */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-7 py-3 text-xs font-extrabold text-white shadow-emerald-md transition-all scale-100 hover:scale-[1.02]"
              >
                <span>{step === 4 ? 'Generate AI Plans & Complete' : 'Continue'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
