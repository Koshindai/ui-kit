import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface InspectorTab {
  id: string
  label: string
  content: ReactNode
}

export interface InspectorProps {
  tabs?: InspectorTab[]
  tab?: string
  defaultTab?: string
  onTabChange?: (id: string) => void
  /** Contenu sans onglets. */
  children?: ReactNode
  label?: string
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
    Masqué sous 900 px (l'app le montre alors en feuille du bas). */
export function Inspector({ tabs, tab, defaultTab, onTabChange, children, label = 'Inspecteur' }: InspectorProps) {
  const base = useId()
  const listRef = useRef<HTMLDivElement>(null)
  const [inner, setInner] = useState(defaultTab ?? tabs?.[0]?.id)
  const current = tab ?? inner
  const active = tabs?.find((t) => t.id === current)

  const select = (id: string) => {
    setInner(id)
    onTabChange?.(id)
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
    if (next < 0) return
    e.preventDefault()
    select(tabs[next].id)
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus()
  }

  return (
    <aside aria-label={label} className="flex min-h-0 w-(--inspector-width) shrink-0 flex-col border-l border-border bg-card max-[900px]:hidden">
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
    </aside>
  )
}
