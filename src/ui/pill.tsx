import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'

/* Pastille d'état : texte en couleur pleine sur son fond -soft. Toujours un mot, jamais
   la couleur seule. (Badge chez shadcn.) */
export const pillVariants = cva(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-pill px-2 py-px text-caption font-semibold leading-[1.5]',
  {
    variants: {
      tone: {
        neutral: 'bg-muted text-muted-foreground',
        brand: 'bg-primary-soft text-primary-ink',
        success: 'bg-success-soft text-success',
        caution: 'bg-caution-soft text-caution',
        warning: 'bg-warning-soft text-warning',
        destructive: 'bg-destructive-soft text-destructive',
      },
    },
    defaultVariants: { tone: 'neutral' },
  }
)

export interface PillProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof pillVariants> {}

export function Pill({ tone, className, ...props }: PillProps) {
  return <span className={cn(pillVariants({ tone }), className)} {...props} />
}
