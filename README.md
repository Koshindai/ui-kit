# ui-kit

Le design system commun des apps perso : un **contrat de jetons**, deux **styles** (Atelier et Organic) et des **composants React** pour Tailwind 4, avec l'API de shadcn/ui.

Vitrines Claude : « ui-kit · Atelier » (https://claude.ai/artifact/298ABn15u756s7KNW8JGFi) ; « ui-kit · Organic » à venir.

## Les quatre niveaux

1. **Contrat** : les noms des jetons (tableau plus bas). Un composant ne lit que ces noms, jamais une valeur en dur.
2. **Style** : `css/atelier.css` ou `css/organic.css` donne une valeur à chaque nom (couleurs, polices, rayons, ombres, densité).
3. **Mode** : clair ou sombre, à l'intérieur du style, par `light-dark(clair, sombre)`. Organic n'a que le clair.
4. **Accent** : quatre jetons `primary*` que chaque app redéfinit dans son propre CSS.

Le style n'est pas le gabarit : `AppShell` (rail et inspecteur) sert aux apps de travail, `PageShell` (barre et colonne) aux autres, dans les deux styles.

| App | Style | Gabarit |
|---|---|---|
| nestwright, Benchwright | Atelier | `AppShell` |
| EcoStack, adonis-starter, le hub | Atelier | `PageShell` |
| cagnotte | Organic | `PageShell` |

## Installer dans une app

```bash
npm install git+https://github.com/<compte>/ui-kit.git
```

Le paquet est livré en TypeScript, sans étape de construction : Vite le compile avec l'app. Dans une app avec rendu côté serveur (SSR), ajouter dans `vite.config.ts` :

```ts
ssr: { noExternal: ['ui-kit'] }
```

Dans `inertia/css/app.css` :

```css
@import "tailwindcss";
@import "ui-kit/css/atelier.css";   /* ou organic.css */
@import "ui-kit/css/base.css";      /* contrat → classes, mode sombre, @source du paquet */

/* L'accent de l'app : 4,5:1 au moins pour primary-foreground sur primary
   et primary-ink sur primary-soft, dans chaque mode. ring suit primary. */
:root {
  --primary:            light-dark(#2e6e52, #5cc49a);
  --primary-foreground: light-dark(#ffffff, #121716);
  --primary-soft:       light-dark(#e6efeb, #173a2e);
  --primary-ink:        light-dark(#1f4d39, #9be0c3);
}
```

Dans le layout racine : `<html lang="fr" data-theme="…">`, avec `data-theme` posé par le serveur depuis un cookie (`light` ou `dark`) ; sans attribut, l'app suit le réglage de l'ordinateur.

Les composants s'importent par chemin :

```tsx
import { Button } from 'ui-kit/ui/button'
import { Field } from 'ui-kit/ui/field'
import { AppShell } from 'ui-kit/shell/app-shell'
import { PageShell } from 'ui-kit/page/page-shell'
import { cn } from 'ui-kit/lib/cn'
```

## Classes Tailwind disponibles

- Couleurs : `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-primary-soft`, `text-primary-ink`, `bg-success-soft`, `text-destructive`… (tout le contrat).
- Forme : `rounded-control`, `rounded-surface`, `rounded-overlay`, `rounded-inner`, `rounded-pill`.
- Polices : `font-sans`, `font-display`, `font-control`.
- Ombres : `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-lift`.
- Densité, en variables : `h-(--control-height)`, `h-(--field-height)`.
- Mode sombre : `dark:` (suit `data-theme="dark"`). À éviter dans les composants : les jetons basculent seuls.
- Lien d'évitement : `skip-link` (déjà posé par `AppShell` et `PageShell`).
- Mouvement : `transition-control` (transitions courtes des contrôles), `pressable` (léger enfoncement à l'appui), `select-chevron`, `dialog-motion`. Avec « réduire les animations » sur l'ordinateur, plus d'échelle ni de déplacement : seuls de courts fondus restent.

## Le contrat

| Famille | Noms |
|---|---|
| Couleurs | `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `muted`, `muted-foreground`, `secondary`, `secondary-foreground`, `accent` (survol, pas la couleur de l'app), `accent-foreground`, `border`, `input`, `ring`, `primary`, `primary-foreground`, `primary-soft`, `primary-ink`, `success`, `success-soft`, `caution`, `caution-soft`, `warning`, `warning-soft`, `destructive`, `destructive-soft`, `destructive-foreground`, `scrim`, `rule` (filet entre lignes, pied de carte), `segmented-active`, `segmented-active-foreground`, `segmented-active-edge` (option choisie d'un segmenté : carte bordée en Atelier, aplat de l'app en Organic) |
| Polices | `font-sans`, `font-display`, `font-control` |
| Titres | `display-weight`, `display-case`, `display-tracking` |
| Forme | `radius-inner`, `radius-control`, `radius-surface`, `radius-overlay`, `radius-pill`, `card-border`, `icon-stroke` |
| Densité | `control-height`, `control-height-sm`, `field-height`, `control-weight`, `control-font-size`, `field-font-size`, `body-size`, `body-leading`. Au doigt (`pointer: coarse`), `base.css` passe contrôles et champs à 44 px et le texte des champs à 16 px. |
| Ombres | `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-lift` |
| Gabarits | `appbar-height`, `rail-width`, `inspector-width`, `statusbar-height` |
| Mouvement (défauts dans `base.css`) | `duration-fast` (120 ms), `duration-base` (180 ms), `ease-standard`, `press-scale`, `enter-scale`, `enter-offset` |

Les espacements sont ceux de Tailwind (pas de 4 px), communs aux deux styles. Un jeton propre à une app (`measure` pour les cotes de nestwright et Benchwright) reste dans cette app.

## Composants

| Fichier | Exporte | Notes |
|---|---|---|
| `ui/button` | `Button`, `IconButton`, `buttonVariants` | variants shadcn : `default` (action principale), `outline` (par défaut), `secondary`, `ghost`, `destructive` (plein : la confirmation), `destructive-soft` (le bouton qui l'ouvre), `link` ; tailles `default`, `sm`, `lg`, `icon`, `icon-sm`, toutes tirées de `control-height`. Désactivé : état neutre `muted`. `IconButton` exige un `label`. |
| `ui/segmented` | `Segmented` | choix exclusif court : groupe radio (flèches, Début, Fin), option choisie aux couleurs `segmented-active*` du style. |
| `ui/field` | `Field` | relie étiquette, aide et erreur au contrôle (`aria-describedby`, `aria-invalid`) ; l'erreur a une icône, un fond et un bord doublés. |
| `ui/input`, `ui/select` | `Input`, `Select` | `Select` natif. |
| `ui/pill` | `Pill`, `pillVariants` | tons `neutral`, `brand`, `success`, `caution`, `warning`, `destructive` (Badge chez shadcn). |
| `ui/kbd` | `Kbd` | |
| `ui/card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `Panel` | filet `card-border` et ombre `shadow-sm` donnés par le style ; `interactive` pour une carte cliquable (levée au survol, appui ; lien étiré sur le titre). `CardTitle as` et `Panel titleAs` : `h3` par défaut. |
| `ui/table` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `DataTable` | chiffres tabulaires, colonnes `numeric` à droite ; `Unit` garde la casse d'une unité dans un en-tête en capitales. |
| `ui/dialog` | `Dialog` | sur `<dialog>` natif : focus, Échap et fond inerte gérés par le navigateur ; le focus revient au déclencheur, même après un clic sur le voile. |
| `ui/icon` | `Icon`, `iconNames` | icônes de nestwright, trait `icon-stroke` (Atelier 1,7, Organic 2,25) ; sinon Lucide au même trait. |
| `shell/*` | `AppShell`, `AppBar`, `Rail`, `Inspector`, `StatusBar` | gabarit Atelier ; `Rail` accepte `renderLink` pour le `<Link>` d'Inertia. Sous 900 px, l'`Inspector` devient un tiroir replié au-dessus du rail (`defaultOpen` pour l'ouvrir au départ). |
| `page/page-shell` | `PageShell` | gabarit Page. |

À venir : `CommandPalette` (⌘K), menus, info-bulles, toasts.

## Démonstration

```bash
npm run dev
```

ou, si `npm` n'est pas encore dans le terminal :

```bash
./demo.sh
```

Vite sert la page sur http://localhost:5180 et l'ouvre ; toute modification d'un composant ou d'un CSS s'affiche aussitôt (rechargement à chaud). Ctrl+C pour arrêter. `./demo.sh` charge Node par nvm si besoin et installe les dépendances au premier lancement.

Tout se règle dans la page, par le panneau en bas à droite : **style** (Atelier, Organic), **gabarit** (coque avec rail et inspecteur, ou page simple) et **mode** (système, clair, sombre). Les réglages restent dans l'adresse (`?style=organic&mode=dark&layout=page`). `./demo.sh organic`, `./demo.sh dark` et `./demo.sh page` ouvrent directement une combinaison.

La même galerie s'affiche dans les deux styles : c'est la preuve que les composants ne supposent rien du style.

- `npm run demo:build` : version statique dans `demo-dist/`.
- `npm run typecheck` : vérification des types.

## Polices

Auto-hébergées dans `fonts/`, sous licence SIL OFL 1.1 (fichiers `OFL-*.txt`) : Inter (variable), Barlow Condensed (500, 600, 700), Caprasimo, Figtree (variable), chacune en latin et latin-ext.
