import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

/** Touche ou raccourci clavier : <Kbd>⌘ K</Kbd>. */
export function Kbd({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        'inline-block whitespace-nowrap rounded-inner border border-b-2 border-border bg-accent px-1.5 py-px font-sans text-[10.5px] font-medium leading-[1.3] text-muted-foreground',
        className
      )}
      {...props}
    />
  )
}
