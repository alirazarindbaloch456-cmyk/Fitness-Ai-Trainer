import React from 'react'
import { cn } from '@/lib/utils'

export function Table({ className, ...props }) {
  return (
    <div className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full caption-bottom text-sm" {...props} />
    </div>
  )
}

export const TableHeader = ({ className, ...props }) => (
  <thead className={cn('[&_tr]:border-b [&_tr]:border-border', className)} {...props} />
)

export const TableBody = ({ className, ...props }) => (
  <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props} />
)

export const TableRow = ({ className, ...props }) => (
  <tr
    className={cn('border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted', className)}
    {...props}
  />
)

export const TableHead = ({ className, ...props }) => (
  <th
    className={cn(
      'h-11 px-4 text-left align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground',
      className,
    )}
    {...props}
  />
)

export const TableCell = ({ className, ...props }) => (
  <td className={cn('px-4 py-3 align-middle', className)} {...props} />
)
