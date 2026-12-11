import type { SelectHTMLAttributes } from 'react'
import { cn } from '../lib/cn'
import { fieldControl } from './input'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options?: { value: string; label: string }[]
}

/** Liste déroulante native (clavier, mobile et lecteurs d'écran gratuits). */
export function Select({ className, options, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        fieldControl,
        'cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%3E%3Cpath%20d=%27M7%2010l5%205%205-5z%27%20fill=%27%23888%27/%3E%3C/svg%3E")] bg-size-[18px] bg-position-[right_8px_center] bg-no-repeat pr-8',
        className
      )}
      {...props}
    >
      {options ? options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>) : children}
    </select>
  )
}
