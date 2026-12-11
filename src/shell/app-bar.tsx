import type { ReactNode } from 'react'
import { Icon, type IconName } from '../ui/icon'
import { Kbd } from '../ui/kbd'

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
  searchLabel?: string
  shortcut?: string
  crumbLabel?: string
}

/** Barre du haut de la coque Atelier : logo, fil d'Ariane, actions, recherche. */
export function AppBar({
  title, page, children, actions, logo = 'home', onSearch,
  searchText = 'Aller à, chercher…', searchLabel = 'Chercher ou lancer une commande',
  shortcut = '⌘ K', crumbLabel = "Fil d'Ariane",
}: AppBarProps) {
  const sep = <span aria-hidden="true" className="text-muted-foreground/50">/</span>
  return (
    <header className="flex h-(--appbar-height) shrink-0 items-center gap-3 border-b border-border bg-card pl-3.5 pr-3">
      <div aria-hidden="true" className="grid size-[26px] shrink-0 place-items-center rounded-control bg-foreground text-card">
        <Icon name={logo} className="size-4" strokeWidth={2} />
      </div>
      <nav aria-label={crumbLabel} className="flex min-w-0 items-center gap-1.5 font-medium">
        <h1 className="m-0 whitespace-nowrap text-base tracking-[calc(var(--display-tracking)-0.02em)]">{title}</h1>
        {children ? <>{sep}{children}</> : null}
        {page ? (
          <>
            {sep}
            <span aria-current="page" className="truncate text-muted-foreground">{page}</span>
          </>
        ) : null}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        {actions}
        {onSearch ? (
          <button
            type="button"
            onClick={onSearch}
            aria-label={searchLabel}
            className="flex h-(--control-height) min-w-[190px] cursor-pointer items-center gap-2 rounded-control border border-border bg-card px-2.5 text-muted-foreground hover:bg-accent max-md:min-w-0"
          >
            <Icon name="search" size="sm" />
            <span className="max-md:sr-only">{searchText}</span>
            <Kbd className="ml-auto max-md:hidden">{shortcut}</Kbd>
          </button>
        ) : null}
      </div>
    </header>
  )
}
