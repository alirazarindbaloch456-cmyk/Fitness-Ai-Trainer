import React from 'react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Trend } from './Trend'

export function StatCard({ icon: Icon, label, value, suffix, trend, trendLabel, loading, delay = 0, accent }) {
  if (loading) {
    return (
      <Card className="p-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-4 h-9 w-32" />
        <Skeleton className="mt-3 h-3 w-20" />
      </Card>
    )
  }
  return (
    <Card className="card-hover p-6 animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 flex items-baseline gap-1 font-display text-3xl font-bold tracking-tight">
            {value}
            {suffix && <span className="text-lg font-semibold text-muted-foreground">{suffix}</span>}
          </p>
        </div>
        <span
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg',
            accent === 'warning'
              ? 'bg-warning/10 text-warning'
              : accent === 'destructive'
                ? 'bg-destructive/10 text-destructive'
                : accent === 'sky'
                  ? 'bg-sky-500/10 text-sky-500'
                  : 'bg-primary/10 text-primary',
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {trend != null && (
        <div className="mt-3 flex items-center gap-2">
          <Trend value={trend} />
          <span className="text-xs text-muted-foreground">{trendLabel ?? 'vs last week'}</span>
        </div>
      )}
    </Card>
  )
}
