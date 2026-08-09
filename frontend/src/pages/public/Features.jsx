import React from 'react'
import { Link } from 'react-router-dom'
import { Dumbbell, Utensils, CalendarCheck, TrendingUp, Bot, ScanLine, ArrowRight } from 'lucide-react'

export default function Features() {
  const featuresList = [
    {
      icon: Dumbbell,
      title: 'AI Workout Planner',
      description: 'Generates progressive overload training routines targeted at your muscle groups, available equipment, and fitness level.',
    },
    {
      icon: Utensils,
      title: 'Smart Diet & Macro Tracker',
      description: 'Scannable meal timelines with instant protein, carb, and fat breakdown calculated specifically for your caloric budget.',
    },
    {
      icon: CalendarCheck,
      title: 'Habit Consistency Engine',
      description: 'Track hydration, sleep, workouts, and nutrition daily with interactive streaks and weekly completion ring calendars.',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Body Analytics',
      description: 'Visualize your weight trend, calorie expenditure, and workout frequency over 30-day and 90-day timeframes.',
    },
    {
      icon: Bot,
      title: 'Intelligent AI Coach Chat',
      description: 'Conversational assistant with contextual access to your daily workout and diet logs for accurate guidance.',
    },
    {
      icon: ScanLine,
      title: 'Vision Posture & Body Analysis',
      description: 'Upload progress images to estimate key metrics, body posture landmarks, and body composition changes safely.',
    },
  ]

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1120] min-h-screen py-16 text-slate-900 dark:text-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Platform Capabilities</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Everything you need to perform</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            A comprehensive suite of intelligent fitness tools powered by cutting-edge AI logic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 space-y-4 shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#0B1120] text-white p-10 text-center space-y-6 max-w-4xl mx-auto border border-slate-800">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Start optimizing your performance today</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Take full advantage of personalized coaching, scannable diet plans, and intelligent feedback.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-6 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
