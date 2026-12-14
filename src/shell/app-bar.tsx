import type { ReactNode } from 'react'
import { Icon, type IconName } from '../ui/icon'
import { Kbd } from '../ui/kbd'
import { cn } from '../lib/cn'

export interface AppBarProps {
  /** Nom du projet ou de l'objet ouvert, en titre condensé. */
  title: ReactNode
  /** Page courante, à droite du fil d'Ariane (aria-current="page"). */
  page?: ReactNode
  /** Éléments du fil entre le titre et la page (sélecteur de version…). */
  children?: ReactNode
  /** Boutons à droite, avant la recherche. */
  actions?: ReactNode
  logo?: IconName
  /** Ouvre la palette ⌘K ; sans lui, pas de bouton de recherche. */
  onSearch?: () => void
  searchText?: string
  /** Nom annoncé ; par défaut le texte visible et le raccourci (le nom doit contenir ce qu'on lit, WCAG 2.5.3). */
  searchLabel?: string
  shortcut?: string
  crumbLabel?: string
}

/* Séparateur du fil : un chevron fin, plus net qu'une barre oblique en petite taille. Masqué sous 900 px, avec ce qu'il précède. */
const sep = (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0 text-muted-foreground/60 compact:hidden" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 3.5 4.5 4.5L6 12.5" />
  </svg>
)

/**
 * Barre du haut de la coque Atelier : logo, fil d'Ariane, actions, recherche.
 * Sous 900 px, le fil se resserre : la page n'est plus que lue (le rail la montre), et le titre aussi quand des éléments
 * du fil (`children`) suivent, pour leur laisser la largeur.
 */
/** « ⌘ K » → « Meta+K » (aria-keyshortcuts) : symboles de touches en noms, espaces en « + ». */
const KEY_NAMES: Record<string, string> = { '⌘': 'Meta', '⌃': 'Control', '⌥': 'Alt', '⇧': 'Shift', Ctrl: 'Control' }
function keyShortcuts(shortcut: string) {
  return shortcut.split(/\s+/).filter(Boolean).map((k) => KEY_NAMES[k] ?? k).join('+')
}

export function AppBar({
  title, page, children, actions, logo = 'home', onSearch,
  searchText = 'Aller à, chercher…', searchLabel,
  shortcut = '⌘ K', crumbLabel = "Fil d'Ariane",
}: AppBarProps) {
  return (
    <header className="relative z-(--z-raised) flex h-(--appbar-height) shrink-0 items-center gap-3 border-b border-border bg-card pl-3 pr-3 compact:gap-2">
      <div aria-hidden="true" className="grid size-[26px] shrink-0 place-items-center rounded-control bg-foreground text-card shadow-sm">
        <Icon name={logo} className="size-4" strokeWidth={2} />
      </div>
      <nav aria-label={crumbLabel} className="flex min-w-0 items-center gap-1 font-medium">
        <h1 className={cn('m-0 min-w-0 truncate whitespace-nowrap px-1 text-base tracking-[calc(var(--display-tracking)-0.02em)]', children ? 'compact:sr-only' : null)}>{title}</h1>
        {children ? <>{sep}<span className="flex min-w-0 items-center">{children}</span></> : null}
        {page ? (
          <>
            {sep}
            <span aria-current="page" className="min-w-0 truncate px-1 text-muted-foreground compact:sr-only">{page}</span>
          </>
        ) : null}
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-2">
        {actions}
        {onSearch ? (
          <button
            type="button"
            onClick={onSearch}
            aria-label={searchLabel ?? `${searchText} (${shortcut})`}
            aria-keyshortcuts={keyShortcuts(shortcut)}
            className="group flex h-(--control-height) min-w-[200px] cursor-pointer items-center gap-2 rounded-control border border-border bg-background px-2.5 text-muted-foreground hover:border-ring/40 hover:bg-card hover:text-foreground hover:shadow-sm transition-control compact:size-(--control-height) compact:min-w-0 compact:justify-center compact:px-0"
          >
            <Icon name="search" size="sm" className="shrink-0" />
            <span className="compact:sr-only">{searchText}</span>
            <Kbd className="ml-auto opacity-80 group-hover:opacity-100 motion-safe:transition-opacity compact:hidden">{shortcut}</Kbd>
          </button>
        ) : null}
      </div>
    </header>
  )
}
