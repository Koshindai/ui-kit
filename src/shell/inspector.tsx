import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface InspectorTab {
  id: string
  label: string
  content: ReactNode
}

export interface InspectorProps {
  tabs?: InspectorTab[]
  /** Onglet choisi (id), si l'app le pilote. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** @deprecated 0.2.15 : `value` (retiré en 0.3.0). */
  tab?: string
  /** @deprecated 0.2.15 : `defaultValue` (retiré en 0.3.0). */
  defaultTab?: string
  /** @deprecated 0.2.15 : `onValueChange` (retiré en 0.3.0). */
  onTabChange?: (id: string) => void
  /** Contenu sans onglets. */
  children?: ReactNode
  label?: string
  /** Sous 900 px, l'inspecteur devient un tiroir replié au-dessus de la barre du bas.
      Ouvert au départ ? (par défaut : non). */
  defaultOpen?: boolean
}

/* Onglet : soulignement qui s'étire depuis le centre (filet au survol, couleur de l'app
   quand il est actif). */
const tabClass = [
  'relative h-10 cursor-pointer px-2.5 text-xs font-medium text-muted-foreground outline-offset-[-2px] hover:text-foreground transition-control',
  'aria-selected:font-semibold aria-selected:text-foreground',
  "after:absolute after:inset-x-1.5 after:bottom-0 after:h-0.5 after:scale-x-0 after:rounded-pill after:bg-border after:content-[''] motion-safe:after:transition-[scale,background-color] motion-safe:after:duration-(--duration-base) motion-safe:after:ease-(--ease-standard)",
  'hover:after:scale-x-100 aria-selected:after:scale-x-100 aria-selected:after:bg-primary',
].join(' ')

/** Panneau de droite de la coque Atelier : réglages et vérifications de ce qui est sélectionné.
    Sous 900 px : tiroir pleine largeur au-dessus de la barre du bas, replié en une ligne
    (nom et onglet courant) qui l'ouvre sur la moitié de l'écran au plus. */
export function Inspector({ tabs, value, defaultValue, onValueChange, tab, defaultTab, onTabChange, children, label = 'Inspecteur', defaultOpen = false }: InspectorProps) {
  const base = useId()
  const [open, setOpen] = useState(defaultOpen)
  const listRef = useRef<HTMLDivElement>(null)
  const [inner, setInner] = useState(defaultValue ?? defaultTab ?? tabs?.[0]?.id)
  const current = value ?? tab ?? inner
  const active = tabs?.find((t) => t.id === current)

  const change = onValueChange ?? onTabChange
  const select = (id: string) => {
    setInner(id)
    change?.(id)
  }

  /* Flèches, Début et Fin entre les onglets (motif WAI-ARIA des onglets). */
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!tabs?.length) return
    const i = Math.max(0, tabs.findIndex((t) => t.id === current))
    const next =
      e.key === 'ArrowRight' ? (i + 1) % tabs.length
      : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
      : e.key === 'Home' ? 0
      : e.key === 'End' ? tabs.length - 1
      : -1
    const target = tabs[next]
    if (!target) return
    e.preventDefault()
    select(target.id)
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus()
  }

  return (
    <aside
      aria-label={label}
      data-open={open || undefined}
      className="group/inspector flex min-h-0 w-(--inspector-width) shrink-0 flex-col border-l border-border bg-card compact:max-h-[50dvh] compact:w-full compact:border-t compact:border-l-0"
    >
      {/* Tiroir (sous 900 px seulement) : la ligne qui l'ouvre et le referme. */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${base}-body`}
        onClick={() => setOpen(!open)}
        className="transition-control flex h-11 shrink-0 cursor-pointer items-center gap-2 px-3.5 text-left text-xs font-semibold text-foreground outline-offset-[-2px] hover:bg-accent wide:hidden"
      >
        <span>{label}</span>
        {active && !open ? <span className="truncate font-normal text-muted-foreground">· {active.label}</span> : null}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="ml-auto size-4 text-muted-foreground motion-safe:transition-[rotate] motion-safe:duration-(--duration-base) motion-safe:ease-(--ease-standard) group-data-open/inspector:rotate-180">
          <path d="M6 15l6-6 6 6" />
        </svg>
      </button>
      <div id={`${base}-body`} className="flex min-h-0 flex-1 flex-col compact:border-t compact:border-border compact:hidden compact:group-data-open/inspector:flex">
      {tabs ? (
        <div ref={listRef} role="tablist" onKeyDown={onKeyDown} className="flex shrink-0 gap-0.5 border-b border-border px-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${base}-${t.id}`}
              aria-selected={t.id === current}
              aria-controls={`${base}-panel`}
              tabIndex={t.id === current ? 0 : -1}
              onClick={() => select(t.id)}
              className={tabClass}
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : null}
      <div
        id={`${base}-panel`}
        role={tabs ? 'tabpanel' : undefined}
        aria-labelledby={active ? `${base}-${active.id}` : undefined}
        tabIndex={tabs ? 0 : undefined}
        className="min-h-0 flex-1 overflow-auto overscroll-contain p-3.5 outline-offset-[-2px] [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        {/* Clé sur l'onglet : le contenu entre en fondu à chaque changement. */}
        <div
          key={active?.id}
          className="flex flex-col gap-3 motion-safe:transition-[opacity,translate] motion-safe:duration-(--duration-base) motion-safe:ease-(--ease-standard) motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
        >
          {active ? active.content : children}
        </div>
      </div>
      </div>
    </aside>
  )
}
