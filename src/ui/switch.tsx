import type { ButtonHTMLAttributes, Ref } from 'react'
import { cn } from '../lib/cn'

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role' | 'type'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  ref?: Ref<HTMLButtonElement>
}

/** Interrupteur marche/arrêt d'un réglage qui s'applique tout de suite (`role="switch"`).
    Le nom vient d'une étiquette (`aria-label` ou `<label htmlFor>`). La pastille glisse et la
    piste prend la couleur de l'app quand il est allumé ; la cible fait 44 px au doigt. */
export function Switch({ checked, onCheckedChange, className, onClick, ref, ...props }: SwitchProps) {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) onCheckedChange(!checked)
      }}
      className={cn(
        'group relative m-0 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-pill border-0 bg-[color-mix(in_oklab,var(--muted-foreground)_45%,transparent)] p-0.5 transition-control',
        'aria-checked:bg-primary disabled:pointer-events-none disabled:opacity-45',
        /* Cible au doigt : 44 px autour de la piste. */
        'before:absolute before:-inset-3 before:content-[""] pointer-fine:before:hidden',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-4 rounded-pill bg-card shadow-sm motion-safe:transition-[translate] motion-safe:duration-(--duration-base) motion-safe:ease-(--ease-standard) group-aria-checked:translate-x-4"
      />
    </button>
  )
}
