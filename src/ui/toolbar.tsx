import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Nom de la barre pour les lecteurs d'écran (« Outils du plan »). */
  label: string
}

/** Barre d'outils posée sur un dessin ou une vue : une surface de carte, en ligne, avec ses outils
    (`IconButton` avec `aria-pressed`, `Button variant="ghost" size="sm"`, `Segmented`) et ses séparateurs.
    Elle passe à la ligne quand la place manque (mobile). Le placement (flottante, collée en haut…) revient à l’app, par `className`. */
export function Toolbar({ label, className, ...props }: ToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label={label}
      className={cn('inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-surface border border-(--card-border) bg-card p-1 text-card-foreground shadow-md', className)}
      {...props}
    />
  )
}

/** Filet vertical entre deux groupes d'outils. */
export function ToolbarSeparator({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('mx-1.5 h-5 w-px shrink-0 bg-border', className)} />
}
