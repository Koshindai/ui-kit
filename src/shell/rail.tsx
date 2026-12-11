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

const linkClass =
  'flex w-[60px] cursor-pointer flex-col items-center gap-[3px] rounded-surface pb-1.5 pt-2 text-[11px] font-medium text-muted-foreground no-underline hover:bg-accent aria-[current=page]:bg-foreground aria-[current=page]:font-semibold aria-[current=page]:text-card max-[900px]:w-auto max-[900px]:flex-1 max-[900px]:text-[10px]'

/** Rail des sections, à gauche (en bas sous 900 px). */
export function Rail({ items, current, label = 'Sections', renderLink, onSelect }: RailProps) {
  return (
    <nav
      aria-label={label}
      className="flex w-(--rail-width) shrink-0 flex-col items-center gap-0.5 border-r border-border bg-card py-2.5 max-[900px]:w-auto max-[900px]:flex-row max-[900px]:justify-around max-[900px]:border-r-0 max-[900px]:border-t max-[900px]:p-1"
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
              <Icon name={it.icon} />
              {it.label}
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
