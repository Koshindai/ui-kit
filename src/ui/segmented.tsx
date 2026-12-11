import { useLayoutEffect, useRef, useState } from 'react'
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

type Indicator = { left: number; width: number; animate: boolean }

/** Choix exclusif entre 2 à 5 options courtes, toutes visibles (vue, unité).
    Un indicateur glisse sous l'option choisie ; avant la première mesure (rendu serveur,
    premier affichage), l'option choisie porte elle-même le fond. */
export function Segmented<T extends string>({ label, options, value, defaultValue, onChange, className }: SegmentedProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue ?? options[0]?.value)
  const current = value ?? inner
  const groupRef = useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = useState<Indicator | null>(null)
  const optionsKey = options.map((o) => `${o.value}\u0000${o.label}`).join('\u0001')

  useLayoutEffect(() => {
    const group = groupRef.current
    if (!group) return
    const measure = () => {
      const active = group.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (!active) return setIndicator(null)
      const next = { left: active.offsetLeft, width: active.offsetWidth }
      setIndicator((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : { ...next, animate: prev !== null }
      )
    }
    measure()
    /* Les largeurs changent quand la police arrive ou que le style change. */
    const ro = new ResizeObserver(measure)
    ro.observe(group)
    group.querySelectorAll('button').forEach((b) => ro.observe(b))
    return () => ro.disconnect()
  }, [current, optionsKey])

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={label}
      className={cn('relative isolate inline-flex gap-0.5 rounded-[calc(var(--radius-inner)+2px)] bg-muted p-0.5', className)}
    >
      {indicator ? (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0.5 left-0 -z-10 rounded-inner bg-card shadow-sm',
            indicator.animate && 'transition-[translate,width] duration-(--duration-base) ease-(--ease-standard)'
          )}
          style={{ width: indicator.width, translate: `${indicator.left}px 0` }}
        />
      ) : null}
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === current}
          onClick={() => {
            setInner(o.value)
            onChange?.(o.value)
          }}
          className={cn(
            'transition-control h-[26px] cursor-pointer select-none rounded-inner px-2.5 text-xs font-semibold text-muted-foreground',
            'hover:bg-[color-mix(in_oklab,var(--card)_55%,transparent)] hover:text-foreground aria-pressed:text-foreground aria-pressed:hover:bg-transparent',
            'focus-visible:outline-offset-0 disabled:pointer-events-none disabled:opacity-45',
            indicator ? null : 'aria-pressed:bg-card aria-pressed:shadow-sm'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
