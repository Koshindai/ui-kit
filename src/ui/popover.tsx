import { useEffect, type HTMLAttributes, type ReactNode, type Ref, type RefObject } from 'react'
import { cn } from '../lib/cn'
import { Checkbox, type CheckboxProps } from './checkbox'

/** Ferme un panneau ouvert : Échap (`close(true)`, pour rendre le focus au bouton qui l'ouvre)
    ou un appui hors de `root` (`close(false)`, le focus reste où l'utilisateur l'a mis).
    `root` entoure le bouton et le panneau. */
export function usePopoverDismiss(open: boolean, close: (refocus: boolean) => void, root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      close(true)
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close(false)
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onDown)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onDown)
    }
  }, [open, close, root])
}

export interface PopoverPanelProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>
}

/** Panneau flottant sous un bouton (menu de calques, réglages) : surface `popover`, filet de
    carte, ombre `shadow-lg`. Un panneau à divulgation (`aria-expanded` et `aria-controls` sur
    le bouton, vrais contrôles atteints par Tab), pas un menu ARIA. L'app le place (`className`)
    et le cache par `hidden`. */
export function PopoverPanel({ className, ref, ...props }: PopoverPanelProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'z-(--z-popover) flex flex-col rounded-surface border border-(--card-border) bg-popover p-1.5 text-sm text-popover-foreground shadow-lg [&[hidden]]:hidden',
        className
      )}
      {...props}
    />
  )
}

/** Titre d'un groupe dans un panneau ou une palette : petites capitales grises. */
export function MenuLabel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('px-2.5 pb-1 pt-2 text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground', className)}
      {...props}
    />
  )
}

export interface MenuCheckboxItemProps extends Omit<CheckboxProps, 'children'> {
  children: ReactNode
  /** Classe de la ligne (l'étiquette) ; `className` va à la case. */
  itemClassName?: string
}

/** Ligne à cocher d'un panneau : toute la ligne est l'étiquette de la case, 32 px à la souris
    et 44 px au doigt. Le reste de la ligne (pastille, raccourci `Kbd`) va dans `children`. */
export function MenuCheckboxItem({ children, itemClassName, ...box }: MenuCheckboxItemProps) {
  return (
    <label
      className={cn(
        'flex min-h-8 cursor-pointer items-center gap-2.5 rounded-control px-2.5 text-foreground hover:bg-muted pointer-coarse:min-h-11',
        'has-focus-visible:outline-2 has-focus-visible:outline-offset-[-2px] has-focus-visible:outline-ring',
        itemClassName
      )}
    >
      <Checkbox {...box} className={cn('focus-visible:outline-none', box.className)} />
      {children}
    </label>
  )
}
