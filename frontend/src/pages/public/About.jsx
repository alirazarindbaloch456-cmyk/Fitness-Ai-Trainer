import React from 'react'
import { ShieldCheck, Target, Heart, Award } from 'lucide-react'

export default function About() {
  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1120] min-h-screen py-16 text-slate-900 dark:text-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16 max-w-5xl">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">About FitAI Coach</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Personalized coaching for everyone</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            We believe intelligent health guidance should be accessible, continuous, and tailored to every unique human body.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 space-y-3 shadow-card">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-bold">Our Mission</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              To empower individuals worldwide with intelligent, science-backed workout and nutrition plans that adapt to their real-life habits and progress.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 space-y-3 shadow-card">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-bold">Responsible AI</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Our AI insights and vision estimations are designed to assist and inform, working alongside real health guidelines with safety disclosures built in.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
