import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './icon'
import { Kbd } from './kbd'
import { MenuLabel } from './popover'

export interface Command {
  id: string
  label: string
  /** Groupe affiché en titre (« Aller à », « Variantes ») ; les commandes d'un groupe se suivent. */
  group?: string
  /** Mot gris à droite du libellé (« affichée ») ; il compte dans la recherche. */
  hint?: string
  /** Raccourci affiché en `Kbd` (l'app le gère). */
  shortcut?: string
  onSelect: () => void
}

/** « Plan de masse » trouvé par « masse », « origine » par « ORIGINE » : casse et accents ne comptent pas. */
const plain = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const commandMatches = (command: Pick<Command, 'label' | 'hint'>, query: string): boolean =>
  plain(`${command.label} ${command.hint ?? ''}`).includes(plain(query.trim()))

/** Commandes visibles regroupées : un groupe ARIA (nommé par son titre) par suite de commandes du même groupe. */
const sections = (shown: Command[]): { group: string | undefined; items: { c: Command; i: number }[] }[] => {
  const out: { group: string | undefined; items: { c: Command; i: number }[] }[] = []
  shown.forEach((c, i) => {
    const last = out.at(-1)
    if (last && last.group === c.group) last.items.push({ c, i })
    else out.push({ group: c.group, items: [{ c, i }] })
  })
  return out
}

export interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  commands: Command[]
  /** Nom de la fenêtre (« Palette de commandes »). */
  label: string
  /** Nom du champ pour les lecteurs d'écran. */
  inputLabel: string
  placeholder?: string
  /** Texte quand rien ne correspond. */
  empty?: (query: string) => ReactNode
  /** Pied : aides du clavier. */
  footer?: ReactNode
  className?: string
}

/** Palette de commandes (⌘K) sur `<dialog>` natif : fond inerte, Échap et clic sur le voile
    ferment, et Échap ne va pas plus loin que la palette. Le champ est une combobox (↑ ↓ choisissent, Entrée lance) ; la recherche ignore
    casse et accents. La palette se ferme, rend le focus au déclencheur, puis lance la commande.
    Le raccourci qui l'ouvre reste à l'app. */
export function CommandPalette({ open, onOpenChange, commands, label, inputLabel, placeholder, empty, footer, className }: CommandPaletteProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const activeOption = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const listId = useId()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setQuery('')
      setActive(0)
      el.showModal()
      input.current?.focus()
    }
    if (!open && el.open) el.close()
  }, [open])

  const shown = useMemo(() => commands.filter((c) => commandMatches(c, query)), [commands, query])
  const current = Math.min(active, shown.length - 1)
  useEffect(() => {
    activeOption.current?.scrollIntoView?.({ block: 'nearest' })
  }, [current, shown])

  const run = (c: Command) => {
    onOpenChange(false)
    /* Une tâche plus tard : le focus est revenu au déclencheur et la touche Entrée est passée. */
    setTimeout(c.onSelect, 0)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
    if (step !== 0 && shown.length > 0) {
      e.preventDefault()
      setActive((current + step + shown.length) % shown.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const c = shown[current]
      if (c) run(c)
    }
  }

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        onOpenChange(false)
        const back = opener.current
        opener.current = null
        setTimeout(() => back?.focus(), 0)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false)
      }}
      /* Échap ferme la palette (le navigateur) et s'arrête là : les raccourcis de la page
         derrière (plein écran, sélection) ne la reçoivent pas. */
      onKeyDown={(e) => {
        if (e.key === 'Escape') e.stopPropagation()
      }}
      className={cn(
        'm-auto mt-[72px] w-palette max-w-[calc(100%-24px)] overflow-hidden rounded-overlay border border-(--card-border) bg-popover p-0 text-popover-foreground shadow-lift dialog-motion',
        className
      )}
    >
      <div className="flex h-13 items-center gap-2.5 border-b border-border px-4 text-muted-foreground">
        <Icon name="search" size="sm" />
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-haspopup="listbox"
          aria-controls={listId}
          aria-activedescendant={shown[current] ? `${listId}-${shown[current].id}` : undefined}
          aria-label={inputLabel}
          placeholder={placeholder}
          className="m-0 min-w-0 flex-1 border-0 bg-transparent p-0 [font-family:inherit] text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div id={listId} role="listbox" aria-label={label} className="max-h-[380px] overflow-auto p-1.5">
        {shown.length === 0 && empty ? <p className="m-0 px-2.5 py-3 text-muted-foreground">{empty(query)}</p> : null}
        {sections(shown).map((s, k) => (
          <div key={k} role={s.group ? 'group' : 'presentation'} aria-labelledby={s.group ? `${listId}-g${k}` : undefined}>
            {s.group ? <MenuLabel id={`${listId}-g${k}`} role="presentation">{s.group}</MenuLabel> : null}
            {s.items.map(({ c, i }) => (
              <div
                key={c.id}
                id={`${listId}-${c.id}`}
                ref={i === current ? activeOption : undefined}
                role="option"
                aria-selected={i === current}
                onMouseMove={() => setActive(i)}
                onClick={() => run(c)}
                className="flex min-h-8 cursor-pointer items-center gap-2.5 rounded-control px-2.5 pointer-coarse:min-h-11 aria-selected:bg-primary-soft aria-selected:font-semibold aria-selected:text-primary-ink"
              >
                <span className="min-w-0 truncate">{c.label}</span>
                {c.hint ? <span className="shrink-0 text-caption font-normal text-muted-foreground">{c.hint}</span> : null}
                {c.shortcut ? <Kbd className="ml-auto">{c.shortcut}</Kbd> : null}
              </div>
            ))}
          </div>
        ))}
      </div>
      {footer ? (
        <div className="flex gap-3.5 border-t border-border bg-muted px-3.5 py-2 text-caption text-muted-foreground">{footer}</div>
      ) : null}
    </dialog>
  )
}
