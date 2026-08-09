import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

let idCounter = 0

const toastStyles = {
  success: { icon: CheckCircle2, border: 'border-emerald-500/30', text: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  error: { icon: AlertTriangle, border: 'border-red-500/30', text: 'text-red-500', bg: 'bg-red-500/10' },
  warning: { icon: AlertTriangle, border: 'border-amber-500/30', text: 'text-amber-500', bg: 'bg-amber-500/10' },
  info: { icon: Info, border: 'border-sky-500/30', text: 'text-sky-500', bg: 'bg-sky-500/10' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const push = useCallback(
    (type, message, options = {}) => {
      const id = ++idCounter
      setToasts((prev) => [...prev, { id, type, message, duration: options.duration ?? 4000 }])
      if (options.duration !== 0) {
        setTimeout(() => remove(id), options.duration ?? 4000)
      }
    },
    [remove],
  )

  const toast = useCallback(
    {
      success: (m, o) => push('success', m, o),
      error: (m, o) => push('error', m, o),
      warning: (m, o) => push('warning', m, o),
      info: (m, o) => push('info', m, o),
    },
    [push],
  )

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-[200] flex w-full max-w-sm flex-col gap-2.5"
      >
        {toasts.map((t) => {
          const s = toastStyles[t.type] || toastStyles.info
          const Icon = s.icon
          return (
            <div
              key={t.id}
              role="status"
              className={`pointer-events-auto flex items-center gap-3 rounded-2xl border ${s.border} bg-white dark:bg-[#151D2E] p-4 shadow-lift animate-slide-in-right border-l-4 border-l-emerald-500`}
            >
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${s.bg} ${s.text} shrink-0`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="flex-1 text-xs font-semibold text-slate-800 dark:text-slate-200">{t.message}</p>
              <button
                onClick={() => remove(t.id)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
