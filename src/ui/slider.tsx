import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../lib/cn'

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  ref?: Ref<HTMLInputElement>
}

/** Curseur natif (`<input type="range">`) aux couleurs de l'app (`accent-color`) : flèches,
    Début, Fin, Page haut et bas, et l'annonce de la valeur restent ceux du navigateur.
    Le nom vient d'un `<label>` ou d'`aria-label` ; la valeur affichée, d'un `<output>` voisin. */
export function Slider({ className, ref, ...props }: SliderProps) {
  return (
    <input
      ref={ref}
      type="range"
      className={cn('m-0 h-(--control-height-sm) w-full min-w-0 cursor-pointer accent-primary disabled:cursor-not-allowed disabled:opacity-45', className)}
      {...props}
    />
  )
}
