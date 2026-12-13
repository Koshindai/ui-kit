import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../lib/cn'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  ref?: Ref<HTMLInputElement>
}

/** Case à cocher native, aux couleurs de l'app (`accent-color`) : clavier, formulaire,
    état indéterminé et lecteurs d'écran restent ceux du navigateur. Le nom vient d'un `<label>`. */
export function Checkbox({ className, ref, ...props }: CheckboxProps) {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={cn('m-0 size-4 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed disabled:opacity-45', className)}
      {...props}
    />
  )
}
