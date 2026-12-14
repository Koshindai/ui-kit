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
  /** Libellés de la chrome, en français par défaut. */
  skipLabel?: string
  navLabel?: string
  children: ReactNode
  className?: string
}

/*
  Barre en verre : le fond de la page à 80 % et un flou, collée en haut. Le filet du bas
  suit `--card-border` : visible en Atelier, absent en Organic, où un dégradé sous la barre
  la fond dans la page (comme la barre de cagnotte).
*/
const headerClass = cn(
  'sticky top-0 z-(--z-sticky) border-b border-(--card-border) bg-background/80 backdrop-blur-md backdrop-saturate-150',
  "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-4 after:bg-linear-to-b after:from-background/80 after:to-transparent after:content-['']"
)

/*
  Liens : police des contrôles (Inter en Atelier, Caprasimo en Organic) et forme des
  contrôles (rectangle à 7 px, pilule en Organic). Un seul repère pour l'actif : le texte
  primary-ink et un trait sous le lien, sur le bord de la barre. Le survol reste plus
  discret que l'actif.
*/
const navClass = cn(
  'flex min-w-0 items-center gap-1 self-stretch overflow-x-auto [scrollbar-width:none] max-sm:pr-4 max-sm:mask-r-from-[calc(100%-24px)]',
  '[&_a]:shrink-0 [&_a]:rounded-control [&_a]:px-3 [&_a]:py-1.5 [&_a]:font-control [&_a]:font-(--control-weight) [&_a]:whitespace-nowrap [&_a]:text-muted-foreground [&_a]:no-underline',
  '[&_a]:transition-control [&_a]:pressable',
  '[&_a:hover]:bg-[color-mix(in_oklab,var(--accent)_70%,transparent)] [&_a:hover]:text-foreground',
  '[&_a[aria-current=page]]:text-primary-ink [&_a[aria-current=page]:hover]:text-primary-ink',
  /* Repère sous l'actif, posé sur le bord bas de la barre : (100 % − hauteur de barre) / 2. */
  "[&_a]:relative [&_a]:after:absolute [&_a]:after:inset-x-3 [&_a]:after:bottom-[calc((100%-var(--appbar-height,100%))/2)] [&_a]:after:h-0.5 [&_a]:after:scale-x-0 [&_a]:after:rounded-pill [&_a]:after:bg-primary [&_a]:after:content-[''] motion-safe:[&_a]:after:transition-transform motion-safe:[&_a]:after:duration-(--duration-base) motion-safe:[&_a]:after:ease-(--ease-standard) [&_a[aria-current=page]]:after:scale-x-100"
)

/** Gabarit Page : barre de 48 px puis une colonne centrée. Pour les apps sans rail ni
    inspecteur (EcoStack, adonis-starter, le hub, cagnotte), dans les deux styles. */
export function PageShell({ brand, nav, actions, width = 'wide', skipLabel = 'Aller au contenu', navLabel = 'Principale', children, className }: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main">{skipLabel}</a>
      <header className={headerClass}>
        <div className="mx-auto flex h-(--appbar-height) max-w-page items-center gap-4 px-4 max-sm:gap-2">
          <div className="flex shrink-0 items-center gap-2">{brand}</div>
          {nav ? (
            <nav aria-label={navLabel} className={navClass}>
              {nav}
            </nav>
          ) : null}
          <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className={cn(
          'mx-auto flex w-full flex-1 flex-col gap-5 px-4 py-6 outline-none motion-safe:transition-[opacity,translate] motion-safe:duration-(--duration-base) motion-safe:ease-(--ease-standard) motion-safe:starting:translate-y-1.5 motion-safe:starting:opacity-0',
          width === 'reading' ? 'max-w-reading' : 'max-w-page',
          className
        )}
      >
        {children}
      </main>
    </div>
  )
}
