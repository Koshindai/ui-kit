import type { InputHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

/* Classes partagées par Input et Select. */
export const fieldControl =
  'h-(--field-height) w-full min-w-0 rounded-control border border-input bg-card px-3 text-[13px] text-foreground placeholder:text-muted-foreground hover:border-muted-foreground/50 focus-visible:border-ring aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50'

/** Champ de texte. À placer dans un `Field` pour avoir son étiquette. */
export function Input({ className, type = 'text', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(fieldControl, className)} {...props} />
}
