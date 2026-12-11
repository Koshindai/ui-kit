import { useEffect, useId, useRef, type ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  /** Phrase d'explication sous le titre. */
  description?: ReactNode
  /** Boutons du pied, l'action principale en dernier. */
  footer?: ReactNode
  children?: ReactNode
  className?: string
}

/* Sur <dialog> natif : piège du focus, Échap, fond inerte et retour du focus fournis par
   le navigateur. Clic sur le voile : ferme. Ouverture et fermeture animées en CSS
   (`dialog-motion`, base.css), réduites à un fondu si l'utilisateur limite les animations. */
export function Dialog({ open, onOpenChange, title, description, footer, children, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descId = useId()

  /* Le déclencheur, pour lui rendre le focus quelle que soit la fermeture (Échap, bouton,
     clic sur le voile). */
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      el.showModal()
    }
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={() => {
        onOpenChange(false)
        opener.current?.focus()
        opener.current = null
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false)
      }}
      className={cn(
        'm-auto mt-[72px] w-[440px] max-w-[calc(100%-24px)] overflow-hidden rounded-overlay border border-(--card-border) bg-popover p-0 text-popover-foreground shadow-lift dialog-motion',
        className
      )}
    >
      <div className="px-4.5 pt-4">
        <h2 id={titleId} className="m-0 text-[1.2rem] leading-tight">
          {title}
        </h2>
      </div>
      <div className="px-4.5 pb-4 pt-2.5 text-muted-foreground">
        {description ? <p id={descId} className="m-0">{description}</p> : null}
        {children}
      </div>
      {footer ? (
        <div className="flex justify-end gap-2 border-t border-border bg-muted px-4.5 py-2.5">{footer}</div>
      ) : null}
    </dialog>
  )
}
