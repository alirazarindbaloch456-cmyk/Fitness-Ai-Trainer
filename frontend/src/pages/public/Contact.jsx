import React, { useState } from 'react'
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#F5F7FA] dark:bg-[#0B1120] min-h-screen py-16 text-slate-900 dark:text-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-xl space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Contact Support</span>
          <h1 className="font-display text-3xl font-extrabold">Get in touch</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">Have questions about our AI fitness coaching platform? Send us a message.</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#151D2E] border border-slate-200 dark:border-slate-800 p-8 shadow-card">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="font-display text-base font-bold">Message Sent!</h2>
              <p className="text-xs text-slate-500">Our support team will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  required
                  type="email"
                  placeholder="alex@fitai.com"
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-500 hover:bg-emerald-600 py-3 text-xs font-bold text-white shadow-emerald-sm transition-all flex items-center justify-center gap-2"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
