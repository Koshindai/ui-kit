import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import { Icon, type IconName } from './icon'

/* API de shadcn (variant, size) ; la forme vient du style : hauteur `--control-height`,
   rayon `rounded-control`, police `font-control`. Atelier : rectangle de 30 px en Inter ;
   Organic : pilule de 36 px en Caprasimo. */
export const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-control border font-control font-(--control-weight) transition-colors disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/90',
        outline: 'border-border bg-card text-card-foreground hover:bg-accent',
        secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-accent',
        ghost: 'border-transparent bg-transparent text-foreground hover:bg-accent',
        destructive: 'border-transparent bg-destructive-soft text-destructive hover:bg-destructive hover:text-white',
        link: 'h-auto border-transparent px-0 text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-(--control-height) px-2.5 text-[13px]',
        sm: 'h-[26px] px-2 text-xs',
        lg: 'h-11 px-4 text-sm',
        icon: 'size-[34px] p-0',
        'icon-sm': 'size-7 p-0',
      },
    },
    defaultVariants: { variant: 'outline', size: 'default' },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Icône de nestwright placée avant le texte. */
  icon?: IconName
  children?: ReactNode
}

/** Bouton. Un seul `variant="default"` (l'action principale) par zone. */
export function Button({ className, variant, size, icon, type = 'button', children, ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {icon ? <Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} /> : null}
      {children}
    </button>
  )
}

export interface IconButtonProps extends Omit<ButtonProps, 'size' | 'children' | 'icon'> {
  /** Nom accessible, obligatoire : il est lu par les lecteurs d'écran et sert d'info-bulle. */
  label: string
  icon?: IconName
  size?: 'default' | 'sm'
  children?: ReactNode
}

/** Bouton d'icône seule. `aria-pressed` pour un outil actif. */
export function IconButton({ label, icon, size = 'default', variant = 'ghost', className, children, ...props }: IconButtonProps) {
  return (
    <Button
      aria-label={label}
      title={props.title ?? label}
      variant={variant}
      size={size === 'sm' ? 'icon-sm' : 'icon'}
      className={cn('text-muted-foreground hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground', className)}
      {...props}
    >
      {icon ? <Icon name={icon} /> : children}
    </Button>
  )
}
