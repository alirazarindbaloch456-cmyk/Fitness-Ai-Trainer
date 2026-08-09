import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, ShieldCheck, Dumbbell, Utensils, Activity, Brain, CheckCircle2, Zap, Trophy, Flame } from 'lucide-react'
import { ProgressRing } from '@/components/common/ProgressRing'

export default function Landing() {
  return (
    <div className="overflow-hidden bg-[#F5F7FA] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        {/* Background visual accents */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Small AI Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shadow-sm animate-fade-in">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
                <span>AI-Powered Health Platform</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Your Personal <br />
                <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  AI Fitness Coach
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Personalized workouts, nutrition, progress insights and intelligent coaching — built around you.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-emerald-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/features"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#151D2E] hover:bg-slate-50 dark:hover:bg-slate-800/80 px-7 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-all duration-200"
                >
                  <Brain className="h-4 w-4 text-emerald-500" />
                  <span>Explore AI Coaching</span>
                </Link>
              </div>

              {/* Trust highlights */}
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>Custom AI Plans</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>Computer Vision Analysis</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>24/7 AI Coach</span>
                </div>
              </div>
            </div>

            {/* Right Hero Column - Interactive Mock UI Cards */}
            <div className="lg:col-span-5 relative">
              {/* Primary Signature Fitness Score Card */}
              <div className="relative rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-6 shadow-lift space-y-6 z-10 animate-fade-in-scale">
                
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">Fitness Score</h2>
                      <p className="text-[11px] text-slate-400">Updated today at 8:00 AM</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-400">
                    Optimal
                  </span>
                </div>

                {/* Score Circular Gauge */}
                <div className="flex items-center justify-center py-2">
                  <ProgressRing value={87} size={150} stroke={12} color="#10B981" gradientEnd="#34D399">
                    <div className="text-center">
                      <span className="font-display text-4xl font-extrabold text-slate-900 dark:text-white">87</span>
                      <span className="text-xs font-semibold text-slate-400 block -mt-1">/ 100</span>
                    </div>
                  </ProgressRing>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-2xl bg-slate-50 dark:bg-navy-950 p-3 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-semibold text-slate-400 block">Strength</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">92%</span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-navy-950 p-3 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-semibold text-slate-400 block">Consistency</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">88%</span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-navy-950 p-3 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-semibold text-slate-400 block">Nutrition</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">84%</span>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-navy-950 p-3 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-semibold text-slate-400 block">Recovery</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">85%</span>
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge 1: Streak */}
              <div className="absolute -top-6 -left-6 rounded-2xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-3.5 shadow-lift flex items-center gap-3 z-20 hidden sm:flex">
                <div className="h-9 w-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Streak</span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">14 Days Active</span>
                </div>
              </div>

              {/* Floating Stat Badge 2: AI Recommendation */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-4 shadow-lift max-w-xs z-20 hidden sm:flex items-start gap-3">
                <div className="h-8 w-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">AI Coach Insight</span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">"Increase protein intake by 15g to support muscular recovery today."</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="py-20 bg-white dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Intelligent Ecosystem</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Built to elevate your body & mind
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Combine cutting-edge AI coaching with real-time biometric tracking for optimal performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Dumbbell}
              title="Hyper-Personalized Workouts"
              description="Adaptive training protocols designed dynamically based on your strength output, energy levels, and recovery score."
            />
            <FeatureCard
              icon={Utensils}
              title="Smart Macro Nutrition"
              description="Scannable meal logging with automated macro breakdown, daily calorie targets, and intelligent food recommendations."
            />
            <FeatureCard
              icon={Brain}
              title="Conversational AI Assistant"
              description="Ask questions, adjust plans on the fly, and receive instant science-backed fitness advice tuned to your current profile."
            />
          </div>
        </div>
      </section>

      {/* CTA BOTTOM BANNER */}
      <section className="py-20 bg-gradient-to-br from-[#0B1120] via-[#151D2E] to-[#0B1120] text-white border-t border-slate-800">
        <div className="container mx-auto px-4 text-center space-y-6 max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">Ready to transform your routine?</h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Join thousands of athletes using AI to optimize their health, strength, and longevity.
          </p>
          <div className="pt-2">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-emerald-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-3xl bg-[#F5F7FA] dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-card">
      <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  )
}
