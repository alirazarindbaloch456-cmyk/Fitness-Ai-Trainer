import React, { createContext, useContext, useState, useRef, useEffect, useId } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown, Check } from 'lucide-react'

const SelectCtx = createContext(null)

export function Select({ value, onChange, children, className, placeholder = 'Select an option', ...props }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const rootRef = useRef(null)
  const id = useId()

  useEffect(() => {
    function handleClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const ctxValue = {
    open,
    setOpen,
    value,
    onChange,
    search,
    setSearch,
  }

  return (
    <SelectCtx.Provider value={ctxValue}>
      <div ref={rootRef} className={cn('relative', className)} {...props}>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-labelledby={id}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            'focus-ring flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm',
            !value && 'text-muted-foreground',
          )}
        >
          <span>{value ?? placeholder}</span>
          <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} />
        </button>
        {open && (
          <div
            role="listbox"
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-lift animate-fade-in-scale"
          >
            {children}
          </div>
        )}
      </div>
    </SelectCtx.Provider>
  )
}

export function SelectOption({ value, children, disabled }) {
  const { setOpen, value: current, onChange, search } = useContext(SelectCtx)
  const label = typeof children === 'string' ? children : String(value)
  const hidden = search && !label.toLowerCase().includes(search.toLowerCase())
  const selected = current === value
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      disabled={disabled}
      className={cn(
        'flex w-full items-center justify-between rounded px-2.5 py-2 text-left text-sm transition-colors',
        selected ? 'bg-primary/10 font-medium text-primary' : 'hover:bg-muted',
        (disabled || hidden) && 'hidden',
      )}
      onClick={() => {
        onChange(value)
        setOpen(false)
      }}
    >
      <span>{label}</span>
      {selected && <Check className="h-4 w-4" />}
    </button>
  )
}

export function SelectSearch() {
  const { search, setSearch } = useContext(SelectCtx)
  return (
    <div className="px-1 pb-1">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
        className="focus-ring h-8 w-full rounded border border-input bg-background px-2 text-sm"
      />
    </div>
  )
}
