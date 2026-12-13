import type { SVGProps } from 'react'
import { cn } from '../lib/cn'

/* Icônes au trait de nestwright (grille 24 × 24, bouts arrondis). Le trait vient du style,
   `--icon-stroke` (Atelier 1,7, Organic 2,25) ; `sm` l'épaissit de 0,3.
   Pour les autres, Lucide au même trait : <SomeIcon className="[stroke-width:var(--icon-stroke)]" />. */
const PATHS = {
  home: ['M3 12l9-7 9 7', 'M5 11v8h14v-8'],
  plan: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M12 3.5v8.5l6 3'],
  site: ['M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z', 'M9 4v14M15 6v14'],
  cube: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M12 12l8-4.5M12 12v9M12 12L4 7.5'],
  section: ['M3 19h18M5 19v-7l7-6 7 6v7', 'M9 19v-5h6v5'],
  question: ['M4 5h16v11H9l-5 4z', 'M10 9.5a2 2 0 1 1 2.5 1.9V12M12 14.5v.01'],
  permit: ['M6 3h9l4 4v14H6z', 'M9 13l2 2 4-4'],
  sources: ['M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z', 'M9 9h6M9 13h6'],
  select: ['M5 3l14 8-6 2-3 6z'],
  measure: ['M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2'],
  move: ['M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'],
  pin: ['M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  search: ['M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z', 'M16 16l4 4'],
  alert: ['M12 3.5l9 16H3z', 'M12 10v4.5M12 17.2v.01'],
  'chevron-left': ['M15 18l-6-6 6-6'],
  'chevron-right': ['M9 18l6-6-6-6'],
} as const

export type IconName = keyof typeof PATHS
export const iconNames = Object.keys(PATHS) as IconName[]

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  /** `sm` : 15 px. Par défaut : 18 px. */
  size?: 'sm' | 'md'
}

/** Icône décorative (aria-hidden) : le texte ou le `label` du bouton porte le sens. */
export function Icon({ name, size = 'md', className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        'shrink-0',
        size === 'sm' ? 'size-[15px] [stroke-width:calc(var(--icon-stroke,1.7)+0.3)]' : 'size-[18px] [stroke-width:var(--icon-stroke,1.7)]',
        className
      )}
      {...props}
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
