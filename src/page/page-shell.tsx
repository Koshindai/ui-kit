import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface PageShellProps {
  /** Logo ou nom de l'app, à gauche de la barre. */
  brand: ReactNode
  /** Liens de navigation (<a> ou <Link> d'Inertia), avec aria-current="page" sur l'actif. */
  nav?: ReactNode
  /** À droite : recherche, compte, bascule clair/sombre. */
  actions?: ReactNode
  /** `wide` : 1080 px (tableaux, grilles) ; `reading` : 720 px (texte). */
  width?: 'wide' | 'reading'
  children: ReactNode
  className?: string
}

/** Gabarit Page : barre de 48 px puis une colonne centrée. Pour les apps sans rail ni
    inspecteur (EcoStack, adonis-starter, le hub, cagnotte), dans les deux styles. */
export function PageShell({ brand, nav, actions, width = 'wide', children, className }: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main">Aller au contenu</a>
      <header className="sticky top-0 z-10 border-b border-border bg-card/90 backdrop-blur-sm">
        <div className="mx-auto flex h-(--appbar-height) max-w-[1080px] items-center gap-4 px-4">
          <div className="flex shrink-0 items-center gap-2">{brand}</div>
          {nav ? (
            <nav aria-label="Principale" className="flex min-w-0 items-center gap-1 overflow-x-auto [&_a]:rounded-control [&_a]:px-2.5 [&_a]:py-1.5 [&_a]:text-muted-foreground [&_a]:no-underline [&_a:hover]:bg-accent [&_a[aria-current=page]]:font-semibold [&_a[aria-current=page]]:text-foreground">
              {nav}
            </nav>
          ) : null}
          <div className="ml-auto flex items-center gap-2">{actions}</div>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className={cn('mx-auto flex w-full flex-1 flex-col gap-5 px-4 py-6 outline-none', width === 'reading' ? 'max-w-[720px]' : 'max-w-[1080px]', className)}
      >
        {children}
      </main>
    </div>
  )
}
