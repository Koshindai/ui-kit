import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'

export interface FieldProps {
  label: ReactNode
  /** Aide sous le champ (unité, format attendu). */
  hint?: ReactNode
  /** Message d'erreur : remplace l'aide, passe le champ en `aria-invalid`. */
  error?: ReactNode
  /** Un seul contrôle : Input, Select ou textarea. */
  children: ReactElement<{ id?: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }>
  className?: string
}

/** Étiquette, contrôle et aide reliés (for/id, aria-describedby) sans rien câbler à la main. */
export function Field({ label, hint, error, children, className }: FieldProps) {
  const auto = useId()
  const id = (isValidElement(children) && children.props.id) || auto
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-xs font-semibold text-foreground">
        {label}
      </label>
      {/* Attributs posés seulement s'ils ont une valeur (exactOptionalPropertyTypes). */}
      {cloneElement(children, { id, ...(describedBy && { 'aria-describedby': describedBy }), ...(error && { 'aria-invalid': true }) })}
      {error ? (
        <span id={`${id}-error`} className="flex items-start gap-1 text-xs font-medium text-destructive">
          <Icon name="alert" size="sm" className="mt-px size-[14px]" />
          <span>{error}</span>
        </span>
      ) : hint ? (
        <span id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </span>
      ) : null}
    </div>
  )
}
