import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '../lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  disabled?: boolean
  /** Info-bulle de l'option. */
  title?: string
  /** Attributs `data-*` posés sur le bouton de l'option (repères de l'app ou de ses tests). */
  data?: Record<`data-${string}`, string>
}

export interface SegmentedProps<T extends string> {
  /** Nom du groupe pour les lecteurs d'écran (« Vue », « Unité »). */
  label: string
  options: SegmentedOption<T>[]
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  /** @deprecated 0.2.15 : `onValueChange` (retiré en 0.3.0). */
  onChange?: (value: T) => void
  /** Désactive tout le groupe (contenu pas encore prêt). */
  disabled?: boolean
  id?: string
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
    avant la première mesure, l'option choisie porte elle-même le fond.
    Sans option choisie (valeur hors liste), la première option active reste joignable au clavier. */
export function Segmented<T extends string>({ label, options, value, defaultValue, onValueChange, onChange, disabled = false, id, className }: SegmentedProps<T>) {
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

  const change = onValueChange ?? onChange
  const select = (v: T) => {
    setInner(v)
    change?.(v)
  }

  const off = (o: SegmentedOption<T>) => disabled || o.disabled === true
  const enabled = options.filter((o) => !off(o))
  /* L'option qui reçoit Tab : la choisie si elle est active, sinon la première active. */
  const tabStop = enabled.find((o) => o.value === current) ?? enabled[0]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = enabled.length
    if (n === 0) return
    const i = Math.max(0, enabled.findIndex((o) => o.value === current))
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : -1
    const target = enabled[next]
    if (!target) return
    e.preventDefault()
    select(target.value)
    const index = options.indexOf(target)
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role=radio]')[index]?.focus()
  }

  /* Couleurs de l'option choisie prises sur le style : carte bordée en Atelier, aplat de la
     couleur de l'app en Organic (comme cagnotte). */
  const selectedBg = 'bg-(--segmented-active) shadow-[0_0_0_1px_var(--segmented-active-edge),var(--shadow-sm)]'

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled || undefined}
      id={id}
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
            tabIndex={o === tabStop ? 0 : -1}
            disabled={off(o)}
            title={o.title}
            {...o.data}
            onClick={() => select(o.value)}
            className={cn(
              /* m-0, border-0, bg-transparent, [font-family:inherit] : sans le reset de Tailwind (preflight), le bouton garderait le style du navigateur. */
              'transition-control m-0 h-full cursor-pointer select-none border-0 bg-transparent px-2.5 [font-family:inherit] text-xs font-semibold text-muted-foreground',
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
