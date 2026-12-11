import type { InputHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

/* Classes partagées par Input et Select. */
export const fieldControl = [
  'transition-control h-(--field-height) w-full min-w-0 rounded-control border border-input bg-card px-3 text-[13px] text-foreground shadow-none',
  'placeholder:text-muted-foreground placeholder:opacity-80',
  /* Survol : bord un peu plus marqué (vers l'encre, dans les deux modes). */
  'hover:border-[color-mix(in_oklab,var(--input),var(--foreground)_30%)]',
  /* Focus : bord ring et halo ring ; l'outline transparent reste pour le mode contraste élevé. */
  'focus-visible:border-ring focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ring)_22%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-transparent',
  'aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--destructive)_22%,transparent)]',
  'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 disabled:hover:border-input',
].join(' ')

/** Champ de texte. À placer dans un `Field` pour avoir son étiquette. */
export function Input({ className, type = 'text', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(fieldControl, className)} {...props} />
}
