import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/** Liste encadrée de lignes libellé / valeur (les chiffres d'un objet sélectionné) : un `<dl>` aux lignes séparées
    par le filet `rule`, valeurs à droite en chiffres tabulaires. */
export function PropertyList({ className, ...props }: HTMLAttributes<HTMLDListElement>) {
  return (
    <dl
      className={cn('m-0 divide-y divide-(--rule) overflow-hidden rounded-control border border-(--card-border) bg-card text-sm text-card-foreground', className)}
      {...props}
    />
  )
}

const valueTone = {
  default: '',
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
} as const

export interface PropertyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode
  children: ReactNode
  /** Couleur de la valeur quand elle porte un verdict ; le dire aussi en mots (jamais la couleur seule). */
  tone?: keyof typeof valueTone
}

/** Une ligne de `PropertyList` : libellé estompé à gauche, valeur en demi-gras à droite. */
export function Property({ label, children, tone = 'default', className, ...props }: PropertyProps) {
  return (
    <div className={cn('flex items-baseline justify-between gap-3 px-3 py-1.5', className)} {...props}>
      <dt className="m-0 text-muted-foreground">{label}</dt>
      <dd className={cn('m-0 text-right font-semibold tabular-nums', valueTone[tone])}>{children}</dd>
    </div>
  )
}
