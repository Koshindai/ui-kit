import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

/* Les morceaux de shadcn (Card, CardHeader, CardTitle…) et un raccourci, Panel.
   Filet `--card-border` : visible en Atelier, transparent en Organic (surface pleine). */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-surface border border-(--card-border) bg-card text-card-foreground', className)}
      {...props}
    />
  )
}
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1 px-4.5 pt-4', className)} {...props} />
}
export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn('m-0 text-[1.15rem] leading-tight', className)} {...props} />
}
export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('m-0 text-muted-foreground', className)} {...props} />
}
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-4.5 py-4', className)} {...props} />
}
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-2 border-t border-border px-4.5 py-2.5', className)} {...props} />
}

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  description?: ReactNode
}

/** Une section titrée : le cas le plus courant de Card. */
export function Panel({ title, description, className, children, ...props }: PanelProps) {
  return (
    <section
      className={cn('rounded-surface border border-(--card-border) bg-card px-4.5 py-4 text-card-foreground', className)}
      {...props}
    >
      {title ? <h2 className="m-0 mb-2.5 text-[1.15rem] leading-tight">{title}</h2> : null}
      {description ? <p className="m-0 mb-3 text-muted-foreground">{description}</p> : null}
      {children}
    </section>
  )
}
