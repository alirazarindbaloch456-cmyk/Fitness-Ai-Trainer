import React from 'react'
import { cn } from '@/lib/utils'

export function SectionHeading({ title, description, className, action }) {
  return (
    <div className={cn('mb-4 flex flex-wrap items-end justify-between gap-2', className)}>
      <div>
        <h2 className="font-display text-base font-semibold tracking-tight">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function InfoCallout({ icon: Icon, title, children, tone = 'info', className }) {
  const tones = {
    info: 'border-sky-500/20 bg-sky-500/5 text-sky-700 dark:text-sky-300',
    warning: 'border-warning/30 bg-warning/5 text-warning',
    success: 'border-success/30 bg-success/5 text-success',
  }
  return (
    <div className={cn('flex gap-3 rounded-lg border p-4 text-sm animate-fade-in', tones[tone], className)}>
      {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />}
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className="mt-1 opacity-90">{children}</div>
      </div>
    </div>
  )
}
