import React from 'react'
import { Link } from 'react-router-dom'

export function Logo({ variant = 'full', className = '', dark = false }) {
  const isIcon = variant === 'icon' || variant === 'mobile'

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* Outer Glow */}
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 opacity-30 blur-sm"></div>
        
        {/* Badge container */}
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1120] text-emerald-400 shadow-md border border-emerald-500/20">
          <svg
            className="h-5 w-5 fill-none stroke-current stroke-[2.2]"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Dumbbell / Human body silhouette element */}
            <path d="M6.5 12h11M6.5 8.5v7M17.5 8.5v7M4 10v4M20 10v4" />
            {/* AI Spark element */}
            <circle cx="12" cy="6" r="1.5" className="fill-emerald-400 stroke-none animate-pulse" />
            <path d="M12 9v1.5" className="stroke-emerald-400 stroke-[1.8]" />
          </svg>
        </div>
      </div>

      {!isIcon && (
        <div className="flex flex-col">
          <span className={`font-display text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
            FIT<span className="text-emerald-500">AI</span>
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 -mt-1">
            Coach
          </span>
        </div>
      )}
    </Link>
  )
}

export default Logo
