import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/* tailwind-merge doit connaître les noms du contrat : sinon il prend `text-caption` pour une
   couleur et le supprime face à `text-success`, ou garde à la fois `rounded-control` et
   `rounded-surface`. npm run check:contract vérifie que chaque nom y figure. */
const merge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['inner', 'control', 'surface', 'overlay', 'pill'],
      font: ['display', 'control'],
      shadow: ['lift'],
      text: ['caption', 'label', 'dense', 'subheading', 'heading', 'title', 'display'],
      container: ['reading', 'page', 'dialog', 'palette'],
    },
  },
})

/** Assemble des classes Tailwind ; la dernière gagne en cas de conflit (comme shadcn). */
export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs))
}
