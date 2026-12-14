import { useId, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface TabItem<T extends string> {
  value: T
  label: ReactNode
  /** Id du bouton de l'onglet (son panneau le cite dans `aria-labelledby`). Par défaut, un id
      unique dérivé de `value`. */
  id?: string
  /** Id du panneau que l'onglet montre. */
  controls?: string
  disabled?: boolean
  title?: string
  /** Attributs `data-*` posés sur le bouton de l'onglet. */
  data?: Record<`data-${string}`, string>
}

export interface TabListProps<T extends string> {
  /** Nom de la liste pour les lecteurs d'écran (« Volets »). */
  label: string
  tabs: TabItem<T>[]
  value: T
  onValueChange?: (value: T) => void
  /** @deprecated 0.2.15 : `onValueChange` (retiré en 0.3.0). */
  onChange?: (value: T) => void
  id?: string
  className?: string
}

/** Onglets d'un volet (inspecteur, réglages) : liste d'onglets ARIA en colonnes égales ; l'onglet choisi est une carte au filet `input` (3:1), pas seulement une nuance de fond.
    Seul l'onglet choisi est dans l'ordre du clavier ; les flèches, Début et Fin changent d'onglet
    et le choisissent (activation automatique). L'app garde ses panneaux (`TabPanel`), pour
    qu'ils restent dans la page, cachés, quand d'autres éléments les citent. */
export function TabList<T extends string>({ label, tabs, value, onValueChange, onChange, id, className }: TabListProps<T>) {
  const base = useId()
  const choose = (v: T) => (onValueChange ?? onChange)?.(v)
  const listRef = useRef<HTMLDivElement>(null)
  const enabled = tabs.filter((t) => t.disabled !== true)
  const tabStop = enabled.find((t) => t.value === value) ?? enabled[0]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = enabled.length
    if (n === 0) return
    const i = Math.max(0, enabled.findIndex((t) => t.value === value))
    const next =
      e.key === 'ArrowRight' ? (i + 1) % n
      : e.key === 'ArrowLeft' ? (i - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : -1
    const target = enabled[next]
    if (!target) return
    e.preventDefault()
    choose(target.value)
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[tabs.indexOf(target)]?.focus()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      id={id}
      onKeyDown={onKeyDown}
      className={cn('grid auto-cols-fr grid-flow-col gap-1 bg-muted p-1', className)}
    >
      {tabs.map((t) => {
        const selected = t.value === value
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            id={t.id ?? `${base}-${t.value}`}
            aria-controls={t.controls}
            aria-selected={selected}
            tabIndex={t === tabStop ? 0 : -1}
            disabled={t.disabled}
            title={t.title}
            {...t.data}
            onClick={() => choose(t.value)}
            className={cn(
              /* m-0, border-0, bg-transparent, [font-family:inherit] : sans le reset de Tailwind (preflight), le bouton garderait le style du navigateur. */
              'transition-control m-0 min-h-(--control-height) min-w-0 cursor-pointer select-none hyphens-auto text-balance rounded-control border-0 bg-transparent px-1 py-1 [font-family:inherit] text-sm font-semibold leading-tight text-muted-foreground',
              'hover:text-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-[0_0_0_1px_var(--input),var(--shadow-sm)]',
              'focus-visible:outline-offset-[-2px] disabled:pointer-events-none disabled:opacity-45'
            )}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Id de l'onglet qui nomme ce panneau. */
  labelledBy: string
}

/** Panneau d'un onglet : caché par `hidden` quand son onglet n'est pas choisi. */
export function TabPanel({ labelledBy, ...props }: TabPanelProps) {
  return <div role="tabpanel" aria-labelledby={labelledBy} {...props} />
}
