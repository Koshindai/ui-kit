# Changelog

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions selon la table « Versions » du README.
Rubriques : Ajouté, Modifié, Visuel (change l'apparence des apps), Déprécié, Supprimé, Corrigé.
Pour une rupture, donner la ligne exacte « rechercher → remplacer ».

## [Non publié]

## [0.2.15] — 14/12/2026

### Ajouté
- Échelle de titres dans `base.css` : `text-subheading` (15 px), `text-heading` (17 px), `text-title` (22 px), `text-display` (32 px), chacune avec son interligne. Plutôt que `text-[1.35rem]` dans les apps.
- Largeurs : `max-w-reading` (720 px), `max-w-page` (1080 px), `w-dialog` (440 px), `w-palette` (560 px) ; plans d'empilement `--z-raised` (10), `--z-sticky` (20), `--z-popover` (30), `--z-top` (100), lus par `z-(--z-sticky)`. Au contrat (groupes `width` et `z-index`), posés par `base.css` : rien à définir dans l'app.
- `Slider` (`ui/slider`) : curseur natif aux couleurs de l'app.
- `Progress` (`ui/progress`) : barre fine, avec valeur ou indéterminée (`animate-progress`, immobile si « réduire les animations »).
- Tests de comportement (`npm test`, dans `npm run check`) : clavier, rappels et ARIA de `TabList`, `Segmented`, `Inspector`, `Switch`, `CommandPalette`, `Progress`, `Slider`. Dépendances de développement seulement (vitest, Testing Library, jsdom).
- `CommandPalette` : chaque groupe est un groupe ARIA nommé par son titre.
- `TabList` : un onglet sans `id` en reçoit un, unique.

### Modifié
- Noms des rappels harmonisés (README, « Versions ») : `value` / `defaultValue` / `onValueChange` pour une valeur choisie.

### Déprécié (retiré en 0.3.0)
- `TabList` et `Segmented` : `onChange=` → `onValueChange=`.
- `Inspector` : `tab=` → `value=`, `defaultTab=` → `defaultValue=`, `onTabChange=` → `onValueChange=`.

### Visuel
- Titre de `Dialog` : 19,2 px → `text-title` (22 px).
- Démo : une ligne `Slider` et `Progress` sous les cases à cocher (captures de référence mises à jour).

## [0.2.14] — 14/12/2026

### Ajouté
- `Input` et `Select` acceptent `ref` (donner le focus à un champ en erreur).
- `cardSurface` (`ui/card`) : les classes de la surface d'une carte, pour un HTML écrit hors de React (rapport exporté). `Panel` s'en sert au lieu de les recopier.
- Contrôles : `check:merge` essaie chaque combinaison des `cva` (variante × taille) et échoue si une valeur en écrase une autre ; `check:contract` refuse la palette Tailwind dans `src/` et vérifie les dépréciations (alias dans chaque style, classe gardée pour une couleur).
- Contrastes : `primary`, `success` et `warning` vérifiés comme texte (4,5:1) sur `card` et le fond ; l'accent d'une app aussi (4,5:1 sur le fond, au lieu de 3:1).
- `.nvmrc` et `engines` (Node 22.18 ou plus, pour les scripts en `.ts`).

### Modifié
- `deprecated` de `contract.json` donne `{ "ancien": "nouveau" }` ; une couleur dépréciée garde sa classe par `--color-ancien: var(--nouveau)` (README, « Versions »).
- Le paquet ne livre plus `CLAUDE.md` (règles de qui développe le kit : un agent qui lit `node_modules/ui-kit/` dans une app les prenait pour les siennes).
- `peerDependencies` : `react ^19`, `tailwindcss ^4.1` (au lieu de `>=`), en accord avec la table des ruptures.
- README et en-tête de `base.css` : la recette sans le reset de Tailwind, avec `@layer theme, base, components, utilities;` en premier (sinon la base du kit passe devant les utilitaires).

### Corrigé
- Organic : l'accent de l'app (`:root { --primary… }`) était ignoré dès que `data-theme` était posé ; les jetons sont sur `:root` seul.
- `Button variant="link"` gardait la hauteur et la marge de la taille (30 px, 10 px) : variante composée `h-auto px-0`.
- `Switch` éteint : piste en `--input` (3:1 sur `card`, WCAG 1.4.11) au lieu de 2:1.
- `AppBar` : `aria-keyshortcuts` suit la prop `shortcut` (`⌘ K` → `Meta+K`) au lieu d'être figé.

### Visuel
- Lien (`variant="link"`) : à la hauteur du texte, sans marge ; dans la démo Organic, la rangée des variantes ne passe plus à la ligne.
- `Switch` éteint : piste plus marquée.
- `Kbd` : fond `muted` au lieu d'`accent` (le jeton de survol).

## [0.2.13] — 14/12/2026

### Ajouté
- `css/strict.css`, facultatif : importé après le thème de Tailwind et avant le style, il retire la palette, les rayons, les ombres et les polices par défaut de Tailwind (`bg-red-500`, `rounded-lg`, `shadow-xl` ne produisent plus rien). Les composants du kit n'en utilisent aucun.
- Contrôle `npm run check:merge` (lancé par `npm run check`) : chaque liste de classes de `src/` passe dans `cn()`, et le contrôle échoue si tailwind-merge en retire une.

## [0.2.12] — 13/12/2026

### Ajouté
- Icônes `chevron-left` et `chevron-right` (précédent, suivant).

### Visuel
- Démo : la galerie d'icônes montre les deux chevrons.

## [0.2.11] — 13/12/2026

### Ajouté
- `PropertyList` et `Property` (`ui/property-list`) : liste encadrée de lignes libellé / valeur, valeur à droite en chiffres tabulaires, ton facultatif (`success`, `warning`, `destructive`).

### Visuel
- Démo : la section Status montre une liste de propriétés.

## [0.2.10] — 13/12/2026

### Corrigé
- `CommandPalette` : Échap ferme la palette sans atteindre les raccourcis de la page derrière (écouteurs `keydown` du document).

## [0.2.9] — 13/12/2026

### Ajouté
- `PopoverPanel`, `MenuLabel`, `MenuCheckboxItem` et `usePopoverDismiss` (`ui/popover`) : panneau à divulgation sous un bouton (calques, réglages), titre de groupe, ligne à cocher de 32 px (44 px au doigt), fermeture par Échap ou appui à côté.
- `CommandPalette` et `commandMatches` (`ui/command-palette`) : palette de commandes ⌘K sur `<dialog>` natif.

## [0.2.8] — 13/12/2026

### Corrigé
- `Segmented` et `TabList` dans une app sans le reset de Tailwind (preflight, comme nestwright) : ils s'affichaient en Arial. `tailwind-merge` prenait `font-[inherit]` pour une graisse et le retirait devant `font-semibold` ; ils posent maintenant `[font-family:inherit]`.

### Visuel
- `TabList` : un libellé trop long passe à la ligne, avec césure (`hyphens-auto`, selon le `lang` de la page), au lieu d'être coupé par des points de suspension ; l'onglet garde au moins `control-height`.

## [0.2.7] — 13/12/2026

### Visuel
- `TabList` : onglets à la hauteur `control-height` (30 px en Atelier) au lieu de `control-height-sm`, comme un bouton : 26 px était trop serré pour un volet.

## [0.2.6] — 13/12/2026

### Ajouté
- `TabList` et `TabPanel` (`ui/tabs`) : onglets d'un volet (motif WAI-ARIA, flèches, Début, Fin), onglet choisi en carte au filet `input`.
- `Checkbox` (`ui/checkbox`) : case à cocher native aux couleurs de l'app.
- `Switch` (`ui/switch`) : interrupteur `role="switch"`, piste `primary` quand il est allumé.

## [0.2.5] — 12/12/2026

### Ajouté
- `Card` : prop `as` (`div` par défaut, `section`, `aside` ou `article`), pour qu'une carte soit un repère de page.

## [0.2.4] — 12/12/2026

### Ajouté
- `Button` et `IconButton` acceptent `ref` (le bouton du DOM), pour lui rendre le focus.

### Corrigé
- `Segmented` dans une app sans le reset de Tailwind (preflight, comme nestwright) : les options gardaient la bordure et le fond gris du navigateur. Elles posent maintenant `border-0`, `bg-transparent`, `m-0` et la police héritée.

## [0.2.3] — 12/12/2026

### Ajouté
- `Toolbar` et `ToolbarSeparator` (`ui/toolbar`) : barre d'outils sur une surface de carte (`role="toolbar"`), qui passe à la ligne quand la place manque. Le placement reste à l'app.
- `Segmented` : options `disabled`, `title` et `data` (attributs `data-*` posés sur le bouton de l'option) ; props `disabled` (tout le groupe) et `id`.

### Corrigé
- `Segmented` sans option choisie (valeur hors liste) : la première option active reste joignable au clavier (avant, aucune n'avait `tabIndex=0`). Les flèches sautent les options désactivées.

### Visuel
- `Button` `variant="ghost"` avec `aria-pressed` ou `aria-expanded` vrai : fond `muted`, comme un outil actif.

## [0.2.2] — 12/12/2026

### Visuel
- `AppBar` sous 900 px : la page et les chevrons du fil ne sont plus affichés, seulement lus (le rail montre la page). Quand le fil a des éléments (`children`), le titre est lu seulement aussi, pour leur laisser la largeur.
- `AppBar` : la recherche se réduit à son icône sous 900 px (`compact:`) au lieu de 768 px.

## [0.2.1] — 11/12/2026

### Corrigé
- Le paquet installé ne contient plus que `css/`, `fonts/`, `src/` et les fichiers du contrat (champ `files`) : ni la démo ni les captures.
- Plus de script `prepare` : il obligeait npm à installer les outils de développement du kit dans chaque app. Le hook pre-commit s'active une fois par `npm run hooks`.

## [0.2.0] — 11/12/2026

Première version publiée (`github:Koshindai/ui-kit#v0.2.0`).

### Ajouté
- `contract.json` : la liste qui fait foi des jetons (groupes, qui les définit, paires de contraste).
- `npm run check` : typecheck strict, `check:contract` (chaque style définit tous les jetons, rien hors contrat, aucune couleur en dur ni `dark:` dans `src/`) et `check:contrast` (paires WCAG par style et par mode, accents d'`apps.json`). Lancé par un hook pre-commit (`.githooks/`).
- `npm run check:visual` : 16 captures de référence de la démo (style × mode × gabarit × bureau/mobile).
- `CLAUDE.md` : règles pour les agents.
- Jetons `--segmented-active`, `--segmented-active-foreground`, `--segmented-active-edge` (groupe des jetons de composant).
- Jetons `--rule`, `--icon-stroke`, `--control-font-size`, `--field-font-size`, `--destructive-foreground`, `--control-height-sm`.
- Variantes `compact:` (sous 900 px) et `wide:` (900 px et plus), qui remplacent `max-[900px]:` dans les gabarits.
- Petite échelle de texte : `text-caption` (11 px), `text-label` (0,8 rem), `text-dense` (13 px), déclarée aussi dans `cn()` pour tailwind-merge.
- `Button` : variante `destructive-soft`. `Table` : export `Unit`. `Inspector` : prop `defaultOpen`.
- Densité tactile : au doigt, contrôles et champs à 44 px, texte des champs à 16 px.

### Modifié
- `tsconfig.json` reprend les options strictes des apps (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`) : le kit compile sous les réglages de nestwright.
- `Segmented` est un groupe de boutons radio (flèches, Début, Fin).
- `Button` `destructive` est un aplat plein. Pour l'ancien rendu doux : `variant="destructive"` → `variant="destructive-soft"`.
- `Field` ne pose `aria-describedby` et `aria-invalid` que s'ils ont une valeur.

### Visuel
- Inspecteur en tiroir sous 900 px (il était masqué).
- Option choisie du segmenté : carte bordée en Atelier, aplat terre cuite en Organic.
- `Kbd` : 11 px au lieu de 10,5 px (`text-caption`).
- Organic : rouge `destructive` plus froid, pastilles plus visibles, icônes au trait plus gras.

## [0.1.0] — 11/12/2026, non tagué

Premier jet : contrat de jetons, styles Atelier et Organic, composants, coque Atelier, page simple, démo.
