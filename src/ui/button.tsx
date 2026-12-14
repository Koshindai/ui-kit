import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import { Icon, type IconName } from './icon'

/* API de shadcn (variant, size) ; la forme vient du style : hauteur `--control-height`,
   rayon `rounded-control`, police `font-control`. Atelier : rectangle de 30 px en Inter ;
   Organic : pilule de 36 px en Caprasimo. `destructive` est plein (confirmation),
   `destructive-soft` sert au bouton qui ouvre la confirmation. */
export const buttonVariants = cva(
  [
    'transition-control inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-control border font-control font-(--control-weight) [&_svg]:pointer-events-none',
    /* Désactivé : un état neutre, le même dans les deux styles et les deux modes (une opacité
       sur un aplat saturé gardait l'air actif). Les variants pleins passent sur muted. */
    'disabled:pointer-events-none disabled:shadow-none disabled:text-muted-foreground aria-disabled:pointer-events-none aria-disabled:shadow-none aria-disabled:text-muted-foreground',
  ].join(' '),
  {
    variants: {
      variant: {
        /* Survol : un cran vers l'encre (plus foncé en clair, plus clair en sombre), jamais
           plus pâle : le contraste du texte ne baisse pas. */
        default:
          'pressable border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-[color-mix(in_oklab,var(--primary),var(--foreground)_14%)] hover:shadow-md active:bg-[color-mix(in_oklab,var(--primary),var(--foreground)_22%)] active:shadow-none disabled:border-transparent disabled:bg-muted aria-disabled:border-transparent aria-disabled:bg-muted',
        outline:
          'pressable border-border bg-card text-card-foreground shadow-sm hover:border-[color-mix(in_oklab,var(--border),var(--foreground)_18%)] hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)] active:shadow-none',
        secondary: 'pressable border-transparent bg-secondary text-secondary-foreground hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)] disabled:border-transparent disabled:bg-muted aria-disabled:border-transparent aria-disabled:bg-muted',
        /* Bascule ou menu ouvert (aria-pressed, aria-expanded) : fond muted, comme un outil actif. */
        ghost: 'pressable border-transparent bg-transparent text-foreground hover:bg-accent active:bg-[color-mix(in_oklab,var(--accent),var(--foreground)_5%)] aria-pressed:bg-muted aria-expanded:bg-muted',
        /* Destructif plein : la confirmation d'un geste irréversible (pied de Dialog). */
        destructive:
          'pressable border-transparent bg-destructive text-destructive-foreground shadow-sm hover:bg-[color-mix(in_oklab,var(--destructive),var(--foreground)_14%)] hover:shadow-md active:bg-[color-mix(in_oklab,var(--destructive),var(--foreground)_22%)] active:shadow-none disabled:border-transparent disabled:bg-muted aria-disabled:border-transparent aria-disabled:bg-muted',
        /* Destructif doux : le bouton qui ouvre la confirmation. Le survol renforce sans inverser. */
        'destructive-soft':
          'pressable border-transparent bg-destructive-soft text-destructive hover:bg-[color-mix(in_oklab,var(--destructive-soft),var(--destructive)_16%)] active:bg-[color-mix(in_oklab,var(--destructive-soft),var(--destructive)_24%)] disabled:border-transparent disabled:bg-muted aria-disabled:border-transparent aria-disabled:bg-muted',
        /* Un lien ne s'enfonce pas : soulignement seulement. */
        link: 'h-auto border-transparent px-0 text-primary decoration-1 underline-offset-4 hover:underline active:opacity-80',
      },
      size: {
        /* Toutes les hauteurs dérivent du contrat : un bouton d'icône tombe sur la même ligne
           qu'un bouton texte, et tout passe à 44 px au doigt (base.css). */
        default: 'h-(--control-height) px-2.5 text-(length:--control-font-size)',
        sm: 'h-(--control-height-sm) px-2 text-[calc(var(--control-font-size)-1px)]',
        lg: 'h-[max(44px,calc(var(--control-height)+8px))] px-4 text-[calc(var(--control-font-size)+1px)]',
        icon: 'size-(--control-height) p-0',
        'icon-sm': 'size-(--control-height-sm) p-0',
      },
    },
    /* Un lien garde la hauteur et l'alignement du texte, quelle que soit la taille. */
    compoundVariants: [{ variant: 'link', class: 'h-auto px-0' }],
    defaultVariants: { variant: 'outline', size: 'default' },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Icône de nestwright placée avant le texte. */
  icon?: IconName
  children?: ReactNode
  /** Le bouton du DOM (React 19 : `ref` est une prop), pour lui rendre le focus. */
  ref?: Ref<HTMLButtonElement>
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
        'text-muted-foreground hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground aria-pressed:shadow-[inset_0_0_0_1px_var(--input)]',
        className
      )}
      {...props}
    >
      {icon ? <Icon name={icon} /> : children}
    </Button>
  )
}
