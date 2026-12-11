import { useId, useState, type ReactNode } from 'react'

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

/** Panneau de droite de la coque Atelier : réglages et vérifications de ce qui est sélectionné.
    Masqué sous 900 px (l'app le montre alors en feuille du bas). */
export function Inspector({ tabs, tab, defaultTab, onTabChange, children, label = 'Inspecteur' }: InspectorProps) {
  const base = useId()
  const [inner, setInner] = useState(defaultTab ?? tabs?.[0]?.id)
  const current = tab ?? inner
  const active = tabs?.find((t) => t.id === current)
  return (
    <aside aria-label={label} className="flex min-h-0 w-(--inspector-width) shrink-0 flex-col border-l border-border bg-card max-[900px]:hidden">
      {tabs ? (
        <div role="tablist" className="flex gap-0.5 border-b border-border px-2.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${base}-${t.id}`}
              aria-selected={t.id === current}
              aria-controls={`${base}-panel`}
              onClick={() => {
                setInner(t.id)
                onTabChange?.(t.id)
              }}
              className="h-10 cursor-pointer px-2 text-xs font-medium text-muted-foreground shadow-[inset_0_-2px_0_transparent] hover:text-foreground aria-selected:font-semibold aria-selected:text-foreground aria-selected:shadow-[inset_0_-2px_0_var(--primary)]"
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
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3.5"
      >
        {active ? active.content : children}
      </div>
    </aside>
  )
}
