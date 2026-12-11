import type { ReactNode } from 'react'

export interface StatusBarProps {
  start?: ReactNode
  end?: ReactNode
  label?: string
}

/* Chaque groupe garde ses éléments sur une ligne ; un mince filet sépare les éléments du
   groupe de droite (échelle | zoom), comme dans une barre d'état d'outil. */
const group = 'flex min-w-0 items-center gap-2.5 whitespace-nowrap'

/** Barre d'état sous la zone de travail : position, échelle, zoom. Chiffres tabulaires. */
export function StatusBar({ start, end, label = "Barre d'état" }: StatusBarProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex h-(--statusbar-height) shrink-0 items-center gap-3 overflow-hidden border-t border-border bg-card px-3.5 text-xs tabular-nums text-muted-foreground select-none [&_b]:font-semibold [&_b]:text-foreground"
    >
      {start ? <div className={`${group} truncate`}>{start}</div> : null}
      <span className="flex-1" />
      {end ? (
        <div className={`${group} shrink-0 [&>*+*]:border-l [&>*+*]:border-border [&>*+*]:pl-2.5`}>{end}</div>
      ) : null}
    </div>
  )
}
