import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Trend({ value, positiveIsGood = true, className }) {
  if (value == null) return null
  const num = Number(value)
  const positive = num >= 0
  const good = positiveIsGood ? positive : !positive
  const Icon = num === 0 ? Minus : positive ? TrendingUp : TrendingDown
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
        num === 0
          ? 'bg-muted text-muted-foreground'
          : good
            ? 'bg-success/10 text-success'
            : 'bg-destructive/10 text-destructive',
        className,
      )}
      aria-label={`${positive ? 'up' : 'down'} ${Math.abs(num)}%`}
    >
      <Icon className="h-3.5 w-3.5" />
      {Math.abs(num).toFixed(1)}%
    </span>
  )
}
