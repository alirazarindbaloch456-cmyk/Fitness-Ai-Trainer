import React from 'react'
import { Sparkles } from 'lucide-react'

export function EmptyState({
  icon: Icon = Sparkles,
  title = 'No data available',
  description = 'Complete your first action to start generating insights.',
  actionLabel,
  onAction,
  compact = false,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-[#151D2E]/50 px-6 ${
        compact ? 'py-8' : 'py-12'
      } text-center ${className}`}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20 shadow-sm">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-xs text-slate-500 dark:text-slate-400">{description}</p>}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-emerald-sm transition-all duration-200"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState
