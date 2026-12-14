import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../lib/cn'

/* Classes partagées par Input et Select. */
export const fieldControl = [
  'transition-control h-(--field-height) w-full min-w-0 rounded-control border border-input bg-card px-3 text-(length:--field-font-size) text-foreground shadow-none',
  'placeholder:text-muted-foreground placeholder:opacity-80',
  /* Survol : bord un peu plus marqué (vers l'encre, dans les deux modes). */
  'hover:border-[color-mix(in_oklab,var(--input),var(--foreground)_30%)]',
  /* Focus : trait ring de 2 px (bord + anneau plein de 1 px), comme l'anneau du reste du kit,
     puis un halo ; l'outline transparent reste pour le mode contraste élevé. */
  'focus-visible:border-ring focus-visible:shadow-[0_0_0_1px_var(--ring),0_0_0_4px_color-mix(in_oklab,var(--ring)_22%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-transparent',
  /* Erreur : pas seulement la teinte du bord (en Organic, la couleur de l'app en est voisine) :
     bord doublé, fond teinté, et une icône devant le message (Field). */
  'aria-invalid:border-destructive aria-invalid:bg-[color-mix(in_oklab,var(--destructive-soft)_55%,var(--card))] aria-invalid:shadow-[inset_0_0_0_1px_var(--destructive)] aria-invalid:hover:border-destructive',
  'aria-invalid:focus-visible:shadow-[inset_0_0_0_1px_var(--destructive),0_0_0_1px_var(--destructive),0_0_0_4px_color-mix(in_oklab,var(--destructive)_22%,transparent)]',
  'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 disabled:hover:border-input',
].join(' ')

/** Champ de texte. À placer dans un `Field` pour avoir son étiquette. */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Pour donner le focus au champ (un champ en erreur, une recherche). */
  ref?: Ref<HTMLInputElement>
}

export function Input({ className, type = 'text', ref, ...props }: InputProps) {
  return <input ref={ref} type={type} className={cn(fieldControl, className)} {...props} />
}
