import React, { useState } from 'react'
import { cn } from '@/lib/utils'

export function Tabs({ items, value, onChange, className }) {
  const active = value ?? items[0]?.value
  return (
    <div role="tablist" className={cn('flex flex-wrap gap-1 rounded-lg bg-muted p-1', className)}>
      {items.map((item) => (
        <button
          key={item.value}
          role="tab"
          aria-selected={active === item.value}
          onClick={() => onChange?.(item.value)}
          className={cn(
            'focus-ring rounded-md px-3 py-1.5 text-sm font-medium transition-all',
            active === item.value
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
