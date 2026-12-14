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
npm install github:Koshindai/ui-kit#v0.2.15
```

Toujours un tag exact, jamais `#main` : on monte de version exprès, dans un commit à part (voir « Versions »). Pas de `npm link` ni de `file:../ui-kit` : ils doublent React.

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

Facultatif, `ui-kit/css/strict.css`, importé juste après le thème de Tailwind et avant le style : il vide la palette, les rayons, les ombres et les polices par défaut de Tailwind. `bg-red-500`, `rounded-lg` ou `shadow-xl` ne produisent alors plus rien, et seules les classes du contrat restent. Avec `@import "tailwindcss"` en une ligne, l'importer juste après celle-ci.

**Sans le reset de Tailwind (preflight)**, quand l'app a encore du CSS écrit à la main qu'il déferait, importer Tailwind par morceaux et **déclarer l'ordre des couches en premier**, comme le fait `@import "tailwindcss"` en une ligne. Sans cette ligne, la couche `base` du kit, importée après les utilitaires, passe devant eux : `* { border-color: var(--border) }` écrase `border-input` ou `border-transparent`, et les règles de `body` et des titres battent les classes de l'app.

```css
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "ui-kit/css/strict.css";                       /* facultatif */
@import "tailwindcss/utilities.css" layer(utilities);
@import "ui-kit/css/atelier.css";
@import "ui-kit/css/base.css";
```

Les captures de référence du kit sont prises avec le reset ; une app sans lui (nestwright) se vérifie aussi par ses propres captures.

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
- Petits textes : `text-caption` (11 px : pastilles, touches), `text-label` (0,8 rem : intitulés en capitales), `text-dense` (13 px : tableaux). Plutôt que `text-[11px]`.
- Titres, avec leur interligne : `text-subheading` (15 px : bloc dans une carte), `text-heading` (17 px : section, intertitre d'un volet), `text-title` (22 px : volet, modale, page de texte), `text-display` (32 px : titre de page). La police reste à choisir à côté (`font-display` ou `font-sans`). Plutôt que `text-[1.35rem]`.
- Largeurs : `max-w-reading` (720 px), `max-w-page` (1080 px), `w-dialog` (440 px), `w-palette` (560 px).
- Plans d'empilement : `z-(--z-raised)` (10), `z-(--z-sticky)` (20), `z-(--z-popover)` (30), `z-(--z-top)` (100). Un `<dialog>` ou un popover natif passe devant tout sans z-index.
- Barre de progression sans valeur : `animate-progress` (utilisée par `Progress`).
- Point de rupture des gabarits : `compact:` (sous 900 px) et `wide:` (900 px et plus). Plutôt que `max-[900px]:`.
- Mode sombre : `dark:` (suit `data-theme="dark"`). À éviter dans les composants : les jetons basculent seuls. Sous Organic (clair seulement), `dark:` s'appliquerait quand même sous `data-theme="dark"` : ne pas l'y utiliser.
- Lien d'évitement : `skip-link` (déjà posé par `AppShell` et `PageShell`).
- Mouvement : `transition-control` (transitions courtes des contrôles), `pressable` (léger enfoncement à l'appui), `select-chevron`, `dialog-motion`. Avec « réduire les animations » sur l'ordinateur, plus d'échelle ni de déplacement : seuls de courts fondus restent.

## Le contrat

La liste qui fait foi est [`contract.json`](contract.json) ; `npm run check:contract` vérifie les styles et les composants contre elle. Le tableau ci-dessous en est le résumé.

| Famille | Noms |
|---|---|
| Couleurs | `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `muted`, `muted-foreground`, `secondary`, `secondary-foreground`, `accent` (survol, pas la couleur de l'app), `accent-foreground`, `border`, `input`, `ring`, `primary`, `primary-foreground`, `primary-soft`, `primary-ink`, `success`, `success-soft`, `caution`, `caution-soft`, `warning`, `warning-soft`, `destructive`, `destructive-soft`, `destructive-foreground`, `scrim`, `rule` (filet entre lignes, pied de carte), `segmented-active`, `segmented-active-foreground`, `segmented-active-edge` (option choisie d'un segmenté : carte bordée en Atelier, aplat de l'app en Organic) |
| Polices | `font-sans`, `font-display`, `font-control` |
| Titres | `display-weight`, `display-case`, `display-tracking` |
| Forme | `radius-inner`, `radius-control`, `radius-surface`, `radius-overlay`, `radius-pill`, `card-border`, `icon-stroke` |
| Densité | `control-height`, `control-height-sm`, `field-height`, `control-weight`, `control-font-size`, `field-font-size`, `body-size`, `body-leading`. Au doigt (`pointer: coarse`), `base.css` passe contrôles et champs à 44 px et le texte des champs à 16 px. |
| Ombres | `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-lift` |
| Gabarits | `appbar-height`, `rail-width`, `inspector-width`, `statusbar-height` |
| Échelle de texte (`base.css`) | `text-caption`, `text-label`, `text-dense`, `text-subheading`, `text-heading`, `text-title`, `text-display` |
| Largeurs (`base.css`) | `container-reading`, `container-page`, `container-dialog`, `container-palette` |
| Plans d'empilement (`base.css`) | `z-raised`, `z-sticky`, `z-popover`, `z-top` |
| Mouvement (défauts dans `base.css`) | `duration-fast` (120 ms), `duration-base` (180 ms), `ease-standard`, `press-scale`, `enter-scale`, `enter-offset` |

Les espacements sont ceux de Tailwind (pas de 4 px), communs aux deux styles. Un jeton propre à une app (`measure` pour les cotes de nestwright et Benchwright) reste dans cette app.

## Composants

| Fichier | Exporte | Notes |
|---|---|---|
| `ui/button` | `Button`, `IconButton`, `buttonVariants` | variants shadcn : `default` (action principale), `outline` (par défaut), `secondary`, `ghost`, `destructive` (plein : la confirmation), `destructive-soft` (le bouton qui l'ouvre), `link` ; tailles `default`, `sm`, `lg`, `icon`, `icon-sm`, toutes tirées de `control-height`. Désactivé : état neutre `muted`. `IconButton` exige un `label`. |
| `ui/segmented` | `Segmented` | `value`, `defaultValue`, `onValueChange` ; choix exclusif court : groupe radio (flèches, Début, Fin), option choisie aux couleurs `segmented-active*` du style. Options désactivables, avec info-bulle et attributs `data-*`. |
| `ui/toolbar` | `Toolbar`, `ToolbarSeparator` | barre d'outils sur un dessin : `IconButton` avec `aria-pressed`, `Button variant="ghost" size="sm"` (bascule, menu), `Segmented`. Placement par `className`. |
| `ui/tabs` | `TabList`, `TabPanel` | `value`, `onValueChange` ; onglets d'un volet en colonnes égales : flèches, Début, Fin (activation automatique) ; l'onglet choisi a un filet `input`. Les panneaux restent à l'app, cachés par `hidden`. |
| `ui/checkbox`, `ui/switch` | `Checkbox`, `Switch` | `Checkbox` : case native aux couleurs de l'app (`accent-color`). `Switch` : `role="switch"`, `checked` et `onCheckedChange`, cible de 44 px au doigt. |
| `ui/popover` | `PopoverPanel`, `MenuLabel`, `MenuCheckboxItem`, `usePopoverDismiss` | panneau à divulgation sous un bouton (`aria-expanded`, vrais contrôles atteints par Tab) : surface `popover`, ombre `shadow-lg` ; Échap ou appui à côté le ferme. Le placement reste à l'app. |
| `ui/command-palette` | `CommandPalette`, `commandMatches` | palette ⌘K sur `<dialog>` natif : combobox (↑ ↓, Entrée), recherche sans casse ni accents, groupes, indices et raccourcis ; ferme, rend le focus, puis lance la commande. Le raccourci reste à l'app. |
| `ui/field` | `Field` | relie étiquette, aide et erreur au contrôle (`aria-describedby`, `aria-invalid`) ; l'erreur a une icône, un fond et un bord doublés. |
| `ui/input`, `ui/select` | `Input`, `Select` | `Select` natif. |
| `ui/slider` | `Slider` | curseur natif (`type="range"`) aux couleurs de l'app ; nom par `<label>` ou `aria-label`, valeur affichée dans un `<output>` voisin. |
| `ui/progress` | `Progress` | barre fine : `value` (et `max`) ou, sans valeur, un segment qui glisse ; `label` en fait une `progressbar` nommée, sinon elle est décorative. |
| `ui/pill` | `Pill`, `pillVariants` | tons `neutral`, `brand`, `success`, `caution`, `warning`, `destructive` (Badge chez shadcn). |
| `ui/kbd` | `Kbd` | |
| `ui/property-list` | `PropertyList`, `Property` | lignes libellé / valeur d'un objet choisi (`<dl>`) : filet `rule` entre les lignes, valeur à droite en chiffres tabulaires, `tone` `success`, `warning` ou `destructive` quand elle porte un verdict. |
| `ui/card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `Panel` | filet `card-border` et ombre `shadow-sm` donnés par le style ; `interactive` pour une carte cliquable (levée au survol, appui ; lien étiré sur le titre). `Card as` : `div` par défaut, ou `section`, `aside`, `article`. `CardTitle as` et `Panel titleAs` : `h3` par défaut. |
| `ui/table` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `DataTable` | chiffres tabulaires, colonnes `numeric` à droite ; `Unit` garde la casse d'une unité dans un en-tête en capitales. |
| `ui/dialog` | `Dialog` | sur `<dialog>` natif : focus, Échap et fond inerte gérés par le navigateur ; le focus revient au déclencheur, même après un clic sur le voile. |
| `ui/icon` | `Icon`, `iconNames` | icônes de nestwright, trait `icon-stroke` (Atelier 1,7, Organic 2,25) ; sinon Lucide au même trait. |
| `shell/*` | `AppShell`, `AppBar`, `Rail`, `Inspector`, `StatusBar` | gabarit Atelier ; `Rail` accepte `renderLink` pour le `<Link>` d'Inertia. `Inspector` : `value`, `defaultValue`, `onValueChange` (onglet choisi). Sous 900 px, l'`Inspector` devient un tiroir replié au-dessus du rail (`defaultOpen` pour l'ouvrir au départ). |
| `page/page-shell` | `PageShell` | gabarit Page. |

À venir : info-bulles, toasts.

## Versions

Semver appliqué au design system. Tant qu'on est en `0.x`, une rupture fait monter le **mineur** (0.2 → 0.3), le reste le correctif. On passera en 1.0.0 quand nestwright et cagnotte utiliseront le kit.

| Niveau | Exemples |
|---|---|
| **Rupture** (majeur, mineur en 0.x) | renommer ou supprimer un jeton ; changer le sens d'un jeton ; ajouter un jeton que l'app doit définir ; renommer ou supprimer un composant, une prop, une variante ou un chemin d'export ; changer une valeur par défaut ; changer l'ordre d'import ; relever React ou Tailwind |
| **Mineur** (correctif en 0.x) | nouveau jeton défini par tous les styles ; nouveau composant, prop facultative ou variante ; nouveau style |
| **Correctif** | bug, accessibilité, valeur retouchée sans changer le sens du jeton ni passer sous un seuil de contraste |

**Noms des rappels** : une valeur choisie s'appelle `value` / `defaultValue` / `onValueChange` (onglets, segmenté, inspecteur) ; un booléen `checked` / `onCheckedChange` ou `open` / `onOpenChange` ; une action `onSelect` (commande, entrée du rail). Un contrôle natif enveloppé (`Input`, `Select`, `Slider`, `Checkbox`) garde `onChange` du DOM.

Un changement visible est noté dans la rubrique « Visuel » du [CHANGELOG](CHANGELOG.md), même quand c'est un correctif : il change toutes les apps.

**Déprécier** (une version de délai) : un jeton garde son ancien nom en alias. `deprecated` de `contract.json` donne `{ "old": "new" }` ; chaque style déclare `--old: var(--new);` et, pour une couleur, `base.css` garde sa classe par `--color-old: var(--new);` dans `@theme inline` (`npm run check:contract` vérifie les trois) ; une prop ou un composant prend `/** @deprecated use X */`. Le CHANGELOG donne la ligne « rechercher → remplacer ».

**Publier** : `npm run check` et `npm run check:visual`, le CHANGELOG passé de « Non publié » à la version, `npm version x.y.z` (commit et tag), puis push du tag.

**Monter une app** : un commit dédié « ui-kit 0.2.0 → 0.3.0 ». Changer le tag dans `package.json`, `npm install`, appliquer les lignes du CHANGELOG entre les deux versions, puis typecheck, lint, build et un tour des écrans.

## Vérifications

| Commande | Ce qu'elle vérifie |
|---|---|
| `npm run check` | typecheck strict + contrat + classes + contrastes + tests de comportement (`npm test` : clavier, rappels et ARIA des composants, vitest et jsdom, dans `tests/`), en quelques secondes. Lancée aussi par le hook pre-commit (`.githooks/`, à activer une fois par `npm run hooks`). |
| `npm run check:contract` | chaque style définit tous les jetons de [`contract.json`](contract.json), aucun jeton hors contrat, couleurs reliées par `@theme inline`, et dans `src/` ni couleur en dur, ni `dark:`, ni jeton inconnu. |
| `npm run check:merge` | chaque liste de classes de `src/` passée dans `cn()` : aucune classe retirée par tailwind-merge (comme `font-[inherit]` pris pour une graisse à côté de `font-semibold`). |
| `npm run check:contrast` | les paires de `contract.json` dans chaque style et chaque mode, et les accents d'`apps.json`. `--accent '#2e6e52' --style atelier` teste un accent avant de l'adopter. |
| `npm run check:visual` | 16 captures de la démo (Atelier clair et sombre, Organic, Organic sous `data-theme="dark"`, coque et page, bureau et mobile), comparées aux références de `visual/`. Démo lancée (`./demo.sh`). `npm run visual:update` régénère les références après un changement voulu. |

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
