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
}

/** Gabarit Atelier : barre en haut, rail à gauche, zone de travail, inspecteur à droite,
    barre d'état en bas. Occupe toute la fenêtre. */
export function AppShell({ appBar, rail, inspector, statusBar, children, dotted = true }: AppShellProps) {
  return (
    <div className="flex h-dvh min-h-0 flex-col">
      <a className="skip-link" href="#main">Aller au contenu</a>
      {appBar}
      <div className="flex min-h-0 flex-1 max-[900px]:flex-col-reverse">
        {rail}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <main
            id="main"
            tabIndex={-1}
            className={
              'min-h-0 flex-1 overflow-auto p-5 outline-none' +
              (dotted ? ' bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[20px_20px]' : '')
            }
          >
            {children}
          </main>
          {statusBar}
        </div>
        {inspector}
      </div>
    </div>
  )
}
