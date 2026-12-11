import type { ReactNode } from 'react'

export interface StatusBarProps {
  start?: ReactNode
  end?: ReactNode
  label?: string
}

/** Barre d'état sous la zone de travail : position, échelle, zoom. Chiffres tabulaires. */
export function StatusBar({ start, end, label = "Barre d'état" }: StatusBarProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex h-(--statusbar-height) shrink-0 items-center gap-3 border-t border-border bg-card px-3.5 text-xs tabular-nums text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground"
    >
      {start}
      <span className="flex-1" />
      {end}
    </div>
  )
}
