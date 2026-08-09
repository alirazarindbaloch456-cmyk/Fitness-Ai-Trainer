import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react'
import { Logo } from '@/components/common/Logo'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1120] p-4 text-slate-900 dark:text-slate-100">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Logo className="justify-center mb-4" />
          <h1 className="font-display text-2xl font-extrabold tracking-tight">Reset Password</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Enter your email to receive password reset instructions</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 shadow-lift">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="font-display text-base font-bold">Reset Email Sent!</h2>
              <p className="text-xs text-slate-500">Check your inbox at <span className="font-semibold text-slate-700 dark:text-slate-300">{email}</span> for instructions.</p>
              <Link
                to="/login"
                className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow-emerald-sm transition-all"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@fitai.com"
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-500 hover:bg-emerald-600 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                <span>Send Reset Link</span>
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-slate-500">
          <Link to="/login" className="inline-flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300 hover:text-emerald-500">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to login
          </Link>
        </p>
      </div>
    </div>
  )
}
