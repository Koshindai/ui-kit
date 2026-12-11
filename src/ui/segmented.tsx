import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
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

/* Forme prise sur le style : piste au rayon des contrôles (rectangle en Atelier, pilule en
   Organic), options 2 px plus petites ; la piste a la hauteur d'un bouton. */
const optionRadius = 'rounded-[max(0px,calc(var(--radius-control)-2px))]'

/** Choix exclusif entre 2 à 5 options courtes, toutes visibles (vue, unité).
    Groupe de boutons radio (motif WAI-ARIA) : Tab entre dans le groupe sur l'option choisie,
    les flèches, Début et Fin changent le choix. Un indicateur glisse sous l'option choisie,
    avec un filet (`--segmented-active-edge`, 3:1) ou un aplat franc pour que l'état ne repose pas sur une nuance de fond ;
    avant la première mesure, l'option choisie porte elle-même le fond. */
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
      const active = group.querySelector<HTMLElement>('[aria-checked="true"]')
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

  const select = (v: T) => {
    setInner(v)
    onChange?.(v)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = Math.max(0, options.findIndex((o) => o.value === current))
    const n = options.length
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : -1
    const target = options[next]
    if (!target) return
    e.preventDefault()
    select(target.value)
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role=radio]')[next]?.focus()
  }

  /* Couleurs de l'option choisie prises sur le style : carte bordée en Atelier, aplat de la
     couleur de l'app en Organic (comme cagnotte). */
  const selectedBg = 'bg-(--segmented-active) shadow-[0_0_0_1px_var(--segmented-active-edge),var(--shadow-sm)]'

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn('relative isolate inline-flex h-(--control-height) gap-0.5 rounded-control bg-muted p-0.5', className)}
    >
      {indicator ? (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0.5 left-0 -z-10',
            optionRadius,
            selectedBg,
            indicator.animate && 'motion-safe:transition-[translate,width] motion-safe:duration-(--duration-base) motion-safe:ease-(--ease-standard)'
          )}
          style={{ width: indicator.width, translate: `${indicator.left}px 0` }}
        />
      ) : null}
      {options.map((o) => {
        const checked = o.value === current
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => select(o.value)}
            className={cn(
              'transition-control h-full cursor-pointer select-none px-2.5 text-xs font-semibold text-muted-foreground',
              optionRadius,
              'hover:bg-[color-mix(in_oklab,var(--card)_55%,transparent)] hover:text-foreground aria-checked:text-(--segmented-active-foreground) aria-checked:hover:bg-transparent',
              'focus-visible:outline-offset-0 disabled:pointer-events-none disabled:opacity-45',
              indicator ? null : 'aria-checked:bg-(--segmented-active) aria-checked:shadow-[0_0_0_1px_var(--segmented-active-edge)]'
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
