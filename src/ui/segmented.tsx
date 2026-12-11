import { useState } from 'react'
import { cn } from '../lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

export interface SegmentedProps<T extends string> {
  /** Nom du groupe pour les lecteurs d'écran (« Vue », « Unité »). */
  label: string
  options: SegmentedOption<T>[]
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
  className?: string
}

/** Choix exclusif entre 2 à 5 options courtes, toutes visibles (vue, unité). */
export function Segmented<T extends string>({ label, options, value, defaultValue, onChange, className }: SegmentedProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue ?? options[0]?.value)
  const current = value ?? inner
  return (
    <div role="group" aria-label={label} className={cn('inline-flex gap-0.5 rounded-[calc(var(--radius-inner)+2px)] bg-muted p-0.5', className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === current}
          onClick={() => {
            setInner(o.value)
            onChange?.(o.value)
          }}
          className="h-[26px] cursor-pointer rounded-inner px-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
