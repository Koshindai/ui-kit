# ui-kit — règles pour les agents

Design system commun des apps perso (nestwright, cagnotte, EcoStack…). Tout changement ici
touche toutes les apps : on change peu, on vérifie tout, on note tout.

## Ce qui fait foi
- **Jetons** : `contract.json` (noms, groupes, paires de contraste) et `css/atelier.css`, `css/organic.css`, `css/base.css`.
- **Composants** : `src/`. La démo (`demo/`, `./demo.sh`, http://localhost:5180) est la vitrine officielle.
- **Historique et migrations** : `CHANGELOG.md` et les tags git `vX.Y.Z`.
- Le README est le mode d'emploi. L'artefact Claude « ui-kit · Atelier » et la mémoire Claude ne sont que des copies : ne jamais les prendre comme source.

## Les quatre niveaux
1. **Contrat** : les noms de jetons (`contract.json`), reliés en classes Tailwind par `base.css`.
2. **Style** : Atelier ou Organic, qui donne une valeur à chaque jeton.
3. **Mode** : clair ou sombre, par `data-theme` et `light-dark()` dans le style (Organic est clair seulement).
4. **Accent de l'app** : les 4 jetons `primary*`, définis par l'app.
Le style n'est pas le gabarit : `AppShell` et `PageShell` marchent dans les deux styles.

## Règles
- Un composant ne lit **que des jetons du contrat** : jamais de hex, rgb, oklch, hsl, ni de `dark:`, ni de palette Tailwind (`bg-red-500`) dans `src/`.
- Ajouter, renommer ou supprimer un jeton : `contract.json`, **les deux styles**, le README (table du contrat) et le CHANGELOG, **dans le même commit**.
- Pas de valeur arbitraire là où le contrat a un nom : `compact:`/`wide:` plutôt que `max-[900px]:`, `text-caption`/`text-dense`/`text-title`… plutôt que `text-[11px]`, `max-w-page` plutôt que `max-w-[1080px]`, `z-(--z-sticky)` plutôt que `z-20`. Un nouveau nom de classe (rayon, taille de texte) se déclare aussi dans `src/lib/cn.ts`, sinon tailwind-merge le supprime (le contrôle du contrat le signale).
- Un jeton de composant (groupe `component-color`) n'est acceptable que si les styles diffèrent vraiment. Sinon, utiliser un jeton sémantique.
- Changer une prop, une variante, une valeur par défaut ou un export : regarder la table « Versions » du README. Une rupture demande une entrée « Supprimé » ou « Modifié » au CHANGELOG, avec la ligne exacte « rechercher → remplacer ».
- Un changement visible (couleur, taille, espacement) va dans la rubrique « Visuel » du CHANGELOG, et les captures de référence sont mises à jour exprès (`npm run visual:update`), jamais pour faire passer un test sans comprendre.
- Pas de nouvelle dépendance sans le demander.
- Pas de version publiée, de tag ni de push sans l'accord de l'utilisateur.

## Avant de rendre la main
- `npm run check` : typecheck strict, contrat, classes gardées par `cn()`, contrastes. Le hook pre-commit le lance aussi (activé une fois par `npm run hooks`).
- Si tu as touché un composant, un style ou la démo : `npm run check:visual`, avec la démo lancée.
- Node passe par nvm : dans un shell d'outil, `export NVM_DIR=$HOME/.nvm; . $NVM_DIR/nvm.sh` d'abord.

## Ajouter un composant
1. Seulement des jetons du contrat, avec les variantes par cva et `cn()` de `src/lib/cn.ts`.
2. Le montrer dans la démo, dans les deux styles et les deux modes, sur mobile comme sur ordinateur.
3. Accessibilité : rôle et nom, clavier, focus visible, cibles de 44 px au doigt (les jetons de hauteur le font déjà).
4. Une ligne dans la table « Composants » du README.
5. Une entrée « Ajouté » au CHANGELOG.
6. `npm run check`, puis `npm run visual:update` pour les nouvelles captures, relues.

## Décisions (le pourquoi, à ne pas réinventer)
- Référence visuelle : le **code** de nestwright, avec Inter. Organic reprend cagnotte.
- Tailwind 4 et une API à la shadcn (cva, `cn`), mais **pas de copie de composants** dans les apps : elles importent le paquet.
- Distribution prévue : dépendance git épinglée sur un tag (`github:Koshindai/ui-kit#vX.Y.Z`). Pas de `npm link` ni de `file:`.
- Organic n'a pas de mode sombre pour l'instant : sa valeur claire suffit.
- `measure` (cotes, plans) reste hors contrat, propre à nestwright.
- remember est hors champ.
