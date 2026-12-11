import type { ReactNode } from 'react'

export interface AppShellProps {
  appBar: ReactNode
  rail?: ReactNode
  inspector?: ReactNode
  statusBar?: ReactNode
  /** La zone de travail (le dessin, la scène…). */
  children: ReactNode
  /** Fond pointillé de la zone de travail (par défaut : oui). */
  dotted?: boolean
  /** Lien d'évitement (français par défaut). */
  skipLabel?: string
}

/* Pointillé du plan de travail : un point net de 1 px centré dans chaque case de 20 px
   (le dégradé radial par défaut, centré sur le coin, donnait un point flou et coupé).
   `bg-local` : la grille défile avec le contenu, comme une feuille. */
const dots =
  'bg-[radial-gradient(circle_at_center,var(--border)_1.1px,transparent_1.6px)] bg-size-[20px_20px] bg-position-[-10px_-10px] bg-local'

/** Gabarit Atelier : barre en haut, rail à gauche, zone de travail, inspecteur à droite,
    barre d'état en bas. Occupe toute la fenêtre. */
export function AppShell({ appBar, rail, inspector, statusBar, children, dotted = true, skipLabel = 'Aller au contenu' }: AppShellProps) {
  return (
    <div className="flex h-dvh min-h-0 flex-col bg-background">
      <a className="skip-link" href="#main">{skipLabel}</a>
      {appBar}
      <div className="flex min-h-0 flex-1 max-[900px]:flex-col-reverse">
        {rail}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col max-[900px]:order-1">
          <main
            id="main"
            tabIndex={-1}
            className={
              'min-h-0 flex-1 overflow-auto overscroll-contain p-5 outline-none [scrollbar-color:var(--border)_transparent] [scrollbar-gutter:stable] [scrollbar-width:thin] max-md:p-3' +
              (dotted ? ' ' + dots : '')
            }
          >
            {children}
          </main>
          {statusBar}
        </div>
        {/* Sous 900 px (colonne inversée) : zone de travail en haut, puis l'inspecteur en
            tiroir, puis le rail en barre du bas (l'ordre 1 remonte la zone de travail). */}
        {inspector}
      </div>
    </div>
  )
}
