import React from 'react'
import { cn } from '@/lib/utils'

export function Spinner({ className }) {
  return (
    <span
      className={cn(
        'inline-block h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent',
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  )
}
