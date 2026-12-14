import type { Ref, SelectHTMLAttributes } from 'react'
import { cn } from '../lib/cn'
import { fieldControl } from './input'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options?: { value: string; label: string }[]
  ref?: Ref<HTMLSelectElement>
}

/** Liste déroulante native (clavier, mobile et lecteurs d'écran gratuits) ; flèche dessinée
    aux couleurs du contrat (`select-chevron`, base.css). */
export function Select({ className, options, children, ref, ...props }: SelectProps) {
  return (
    <select
      ref={ref}
      className={cn(
        fieldControl,
        'select-chevron cursor-pointer pr-8 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    >
      {options ? options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>) : children}
    </select>
  )
}
