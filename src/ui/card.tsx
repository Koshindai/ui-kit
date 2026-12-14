import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/* Les morceaux de shadcn (Card, CardHeader, CardTitle…) et un raccourci, Panel.
   Filet `--card-border` et ombre `shadow-sm` : leur force vient du style. */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Carte cliquable (lien ou action sur toute la carte) : levée au survol, appui, curseur.
      Pour le clavier, mettre un vrai <a> ou <button> dedans, ou `tabIndex` et `role`. */
  interactive?: boolean
  /** Élément rendu : une carte peut être un repère de page (`section`, `aside`, `article`). `div` par défaut. */
  as?: 'div' | 'section' | 'aside' | 'article'
}

/** La surface d'une carte (filet, fond, ombre, encre), pour un élément qui n'est pas un composant React : un
    rapport HTML écrit par un outil, un rendu côté serveur sans React. */
export const cardSurface = 'rounded-surface border border-(--card-border) bg-card shadow-sm text-card-foreground'

export function Card({ as: Tag = 'div', className, interactive, ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        cardSurface,
        interactive &&
          'relative transition-control cursor-pointer hover:border-[color-mix(in_oklab,var(--card-border),var(--foreground)_12%)] hover:shadow-md focus-within:shadow-md active:shadow-sm motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0',
        className
      )}
      {...props}
    />
  )
}
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1 px-4.5 pt-4', className)} {...props} />
}
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Niveau du titre : un cran sous la section qui contient la carte (h3 par défaut). */
  as?: 'h2' | 'h3' | 'h4'
}
export function CardTitle({ as: Tag = 'h3', className, ...props }: CardTitleProps) {
  return <Tag className={cn('m-0 text-base leading-tight', className)} {...props} />
}
export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('m-0 text-muted-foreground', className)} {...props} />
}
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-4.5 py-4', className)} {...props} />
}
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-2 border-t border-(--rule) px-4.5 py-2.5', className)} {...props} />
}

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  /** Niveau du titre (h3 par défaut). */
  titleAs?: 'h2' | 'h3' | 'h4'
  description?: ReactNode
}

/** Une section titrée : le cas le plus courant de Card. */
export function Panel({ title, titleAs: Title = 'h3', description, className, children, ...props }: PanelProps) {
  return (
    <section
      className={cn(cardSurface, 'px-4.5 py-4', className)}
      {...props}
    >
      {title ? <Title className="m-0 mb-2.5 text-base leading-tight">{title}</Title> : null}
      {description ? <p className="m-0 mb-3 text-muted-foreground">{description}</p> : null}
      {children}
    </section>
  )
}
