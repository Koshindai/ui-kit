import { Fragment, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { Icon, type IconName } from '../ui/icon'

export interface RailItem {
  id: string
  label: string
  icon: IconName
  href?: string
  /** Placé après un filet, en bas du groupe (étapes, sources…). */
  secondary?: boolean
}

export interface RailProps {
  items: RailItem[]
  current?: string
  label?: string
  /** Pour Inertia : (item, props) => <Link href={item.href} {...props} />. Par défaut : <a>. */
  renderLink?: (item: RailItem, props: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) => ReactNode
  onSelect?: (id: string) => void
}

/* Bureau : tuile pleine pour la section courante, avec un repère sur le bord gauche du rail.
   Sous 900 px : barre du bas, la section courante en pastille autour de l'icône (comme une
   barre d'onglets native), sans aplat sur toute la case. */
const linkClass = [
  'group relative flex w-[60px] cursor-pointer select-none flex-col items-center gap-[3px] rounded-surface pb-1.5 pt-2 text-[11px] font-medium text-muted-foreground no-underline',
  'hover:bg-accent hover:text-foreground motion-safe:transition-[background-color,color,scale] motion-safe:duration-150 motion-safe:active:scale-[0.96]',
  'aria-[current=page]:bg-foreground aria-[current=page]:font-semibold aria-[current=page]:text-card',
  /* Repère : un trait sur le bord du rail, qui pousse depuis le centre. */
  "before:absolute before:top-1/2 before:-left-1.5 before:h-5 before:w-[3px] before:-translate-y-1/2 before:scale-y-0 before:rounded-pill before:bg-foreground before:content-[''] motion-safe:before:transition-transform motion-safe:before:duration-200 aria-[current=page]:before:scale-y-100",
  'max-[900px]:w-auto max-[900px]:min-w-0 max-[900px]:flex-1 max-[900px]:gap-1 max-[900px]:rounded-control max-[900px]:pt-1.5 max-[900px]:pb-1 max-[900px]:text-[10px] max-[900px]:before:hidden',
  'max-[900px]:hover:bg-transparent max-[900px]:aria-[current=page]:bg-transparent max-[900px]:aria-[current=page]:text-foreground',
].join(' ')

const iconClass =
  'grid place-items-center rounded-pill motion-safe:transition-[background-color,color,translate] motion-safe:duration-150 motion-safe:group-hover:-translate-y-px group-aria-[current=page]:translate-y-0 max-[900px]:h-7 max-[900px]:w-12 max-[900px]:group-hover:bg-accent max-[900px]:group-aria-[current=page]:bg-foreground max-[900px]:group-aria-[current=page]:text-card'

/** Rail des sections, à gauche (en bas sous 900 px). */
export function Rail({ items, current, label = 'Sections', renderLink, onSelect }: RailProps) {
  return (
    <nav
      aria-label={label}
      className="flex w-(--rail-width) shrink-0 flex-col items-center gap-0.5 border-r border-border bg-card py-2.5 max-[900px]:w-auto max-[900px]:flex-row max-[900px]:justify-around max-[900px]:gap-1 max-[900px]:border-r-0 max-[900px]:border-t max-[900px]:px-1.5 max-[900px]:pt-1 max-[900px]:pb-[max(--spacing(1),env(safe-area-inset-bottom))]"
    >
      {items.map((it, i) => {
        const props = {
          href: it.href ?? `#${it.id}`,
          'aria-current': current === it.id ? ('page' as const) : undefined,
          className: linkClass,
          onClick: onSelect
            ? (e: { preventDefault(): void }) => {
                e.preventDefault()
                onSelect(it.id)
              }
            : undefined,
          children: (
            <>
              <span className={iconClass}><Icon name={it.icon} /></span>
              <span className="max-w-full truncate">{it.label}</span>
            </>
          ),
        }
        const prev = items[i - 1]
        return (
          <Fragment key={it.id}>
            {it.secondary && prev && !prev.secondary ? (
              <hr className="my-1.5 h-px w-8 border-0 bg-border max-[900px]:hidden" />
            ) : null}
            {renderLink ? renderLink(it, props) : <a {...props} />}
          </Fragment>
        )
      })}
    </nav>
  )
}
