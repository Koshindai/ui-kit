import { cn } from '../lib/cn'

export interface ProgressProps {
  /** Avancement entre 0 et `max`. Sans valeur : barre indéterminée (un segment glisse, immobile
      quand le système demande moins de mouvement). */
  value?: number
  max?: number
  /** Nom pour les lecteurs d'écran (« Chargement de la maison »). Sans nom, la barre est
      décorative (`aria-hidden`) : un texte voisin dit déjà ce qui se passe. */
  label?: string
  className?: string
}

/** Barre de progression fine, à la couleur de l'app. */
export function Progress({ value, max = 100, label, className }: ProgressProps) {
  const known = value !== undefined
  const ratio = known ? Math.min(1, Math.max(0, value / max)) : 0
  return (
    <div
      role={label ? 'progressbar' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      aria-valuemin={label && known ? 0 : undefined}
      aria-valuemax={label && known ? max : undefined}
      aria-valuenow={label && known ? value : undefined}
      className={cn('h-0.75 w-full overflow-hidden rounded-pill bg-border', className)}
    >
      {known ? (
        <div className="h-full rounded-pill bg-primary motion-safe:transition-[width] motion-safe:duration-(--duration-base)" style={{ width: `${ratio * 100}%` }} />
      ) : (
        <div className="h-full w-2/5 rounded-pill bg-primary motion-safe:animate-progress" />
      )}
    </div>
  )
}
