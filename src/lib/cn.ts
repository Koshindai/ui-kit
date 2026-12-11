import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/* tailwind-merge doit connaître les rayons et polices du contrat pour fusionner
   correctement `rounded-control` avec un `rounded-surface` passé en className. */
const merge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['inner', 'control', 'surface', 'overlay', 'pill'],
      font: ['display', 'control'],
      shadow: ['lift'],
    },
  },
})

/** Assemble des classes Tailwind ; la dernière gagne en cas de conflit (comme shadcn). */
export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs))
}
