import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import { Icon, type IconName } from './icon'

/* API de shadcn (variant, size) ; la forme vient du style : hauteur `--control-height`,
   rayon `rounded-control`, police `font-control`. Atelier : rectangle de 30 px en Inter ;
   Organic : pilule de 36 px en Caprasimo. */
export const buttonVariants = cva(
  'transition-control inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-control border font-control font-(--control-weight) disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default:
          'pressable border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary/88 hover:shadow-md active:bg-primary active:shadow-none',
        outline:
          'pressable border-border bg-card text-card-foreground shadow-sm hover:border-[color-mix(in_oklab,var(--border),var(--foreground)_18%)] hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)] active:shadow-none',
        secondary: 'pressable border-transparent bg-secondary text-secondary-foreground hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)]',
        ghost: 'pressable border-transparent bg-transparent text-foreground hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)]',
        destructive:
          'pressable border-transparent bg-destructive-soft text-destructive hover:bg-destructive hover:text-destructive-soft active:bg-destructive/90',
        /* Un lien ne s'enfonce pas : soulignement seulement. */
        link: 'h-auto border-transparent px-0 text-primary decoration-1 underline-offset-4 hover:underline active:opacity-80',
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
      className={cn(
        'text-muted-foreground hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground aria-pressed:shadow-[inset_0_0_0_1px_var(--border)]',
        className
      )}
      {...props}
    >
      {icon ? <Icon name={icon} /> : children}
    </Button>
  )
}
