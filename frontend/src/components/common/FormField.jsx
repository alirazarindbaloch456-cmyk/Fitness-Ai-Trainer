import React from 'react'
import { cn } from '@/lib/utils'

export function FormField({ label, error, hint, required, children, className, id }) {
  const fieldId = id || React.useId()
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={fieldId} className="text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>}
      </label>
      {React.cloneElement(children, { id: fieldId, 'aria-invalid': !!error, 'aria-describedby': error ? `${fieldId}-error` : undefined })}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${fieldId}-error`} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
