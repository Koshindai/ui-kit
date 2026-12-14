// Vérifie que les styles, base.css et les composants respectent contract.json.
// Usage : node scripts/check-contract.mjs   (code de sortie 1 en cas d'écart)
import { contract, contractTokens, declarations, files, read } from './tokens.mjs'

const errors = []
const tokens = contractTokens()
const internal = new Set(contract.internal.tokens)
const deprecated = new Set(Object.keys(contract.deprecated))
const base = declarations('css/base.css')

// 1. Chaque style définit chaque jeton « style », et rien hors contrat.
for (const style of Object.values(contract.styles)) {
  const defined = declarations(style.file)
  for (const [t, info] of tokens) {
    if (info.by === 'style' && !defined.has(t)) errors.push(`${style.file} : --${t} manque (groupe ${info.group}).`)
  }
  for (const t of defined.keys()) {
    if (!tokens.has(t) && !deprecated.has(t)) errors.push(`${style.file} : --${t} n'est pas dans contract.json (l'ajouter au contrat, ou le retirer).`)
  }
}

// 2. Les jetons « base » sont posés par base.css.
for (const [t, info] of tokens) {
  if (info.by === 'base' && !base.has(t)) errors.push(`css/base.css : --${t} manque (groupe ${info.group}).`)
}

// 3. Couleurs : celles du groupe « theme » sont reliées par @theme inline, les autres non.
for (const [t, info] of tokens) {
  const mapped = base.get(`color-${t}`)
  if (info.theme === true && mapped !== `var(--${t})`) errors.push(`css/base.css : --color-${t}: var(--${t}) manque dans @theme inline.`)
  if (info.theme === false && mapped) errors.push(`css/base.css : --${t} est un jeton de composant, il ne doit pas devenir une classe (--color-${t}).`)
}
for (const k of base.keys()) {
  if (k.startsWith('color-') && !tokens.has(k.slice(6)) && !deprecated.has(k.slice(6))) errors.push(`css/base.css : --${k} relie un jeton hors contrat.`)
}

// 3 bis. Dépréciation (« ancien » → « nouveau », une version de délai) : chaque style garde l'ancien nom en alias du
// nouveau, et une couleur garde sa classe (bg-ancien) par @theme inline, sinon elle disparaîtrait tout de suite.
for (const [old, now] of Object.entries(contract.deprecated)) {
  const info = tokens.get(now)
  if (!info) { errors.push(`contract.json : deprecated ${old} → ${now}, mais ${now} n'est pas un jeton du contrat.`); continue }
  if (tokens.has(old)) errors.push(`contract.json : ${old} est déprécié mais encore dans un groupe ; le retirer du groupe.`)
  for (const style of Object.values(contract.styles)) {
    if (declarations(style.file).get(old) !== `var(--${now})`) errors.push(`${style.file} : --${old}: var(--${now}); manque (alias de dépréciation).`)
  }
  if (info.theme === true && base.get(`color-${old}`) !== `var(--${now})`) {
    errors.push(`css/base.css : --color-${old}: var(--${now}); manque dans @theme inline (la classe de l'ancien nom doit rester une version).`)
  }
}

const PALETTE = /(?<![\w-])(?:bg|text|border|ring|outline|fill|stroke|from|via|to|shadow|accent|caret|decoration|divide|placeholder)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b|(?<![\w-])(?:bg|text|border|ring|outline|fill|stroke)-(?:white|black)\b/g

// 4. Les composants ne lisent que des jetons du contrat (ou Tailwind : --spacing, --color-*).
const used = /var\(\s*--([a-z0-9-]+)|[-(]\(--([a-z0-9-]+)\)|\(length:--([a-z0-9-]+)\)|\(color:--([a-z0-9-]+)\)/g
for (const f of files('src', ['.ts', '.tsx'])) {
  for (const m of read(f).matchAll(used)) {
    const t = m[1] ?? m[2] ?? m[3] ?? m[4]
    if (tokens.has(t) || internal.has(t) || t === 'spacing' || t.startsWith('color-')) continue
    errors.push(`${f} : lit --${t}, absent du contrat.`)
  }
  for (const m of read(f).matchAll(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\boklch\(|\bhsla?\(/g)) {
    errors.push(`${f} : couleur en dur « ${m[0]} » (n'utiliser que des jetons).`)
  }
  for (const m of read(f).matchAll(/(?<![\w-])dark:/g)) errors.push(`${f} : variante dark: (les couleurs suivent le mode par light-dark() dans le style).`)
  for (const m of read(f).matchAll(PALETTE)) errors.push(`${f} : classe de la palette Tailwind « ${m[0].trim()} » (n'utiliser que des jetons ; strict.css la viderait dans les apps).`)
}

// 5. tailwind-merge connaît les noms des groupes qui produisent des classes (src/lib/cn.ts).
const cnSource = read('src/lib/cn.ts')
for (const [group, g] of Object.entries(contract.groups)) {
  if (!g.merge) continue
  const list = cnSource.match(new RegExp(`${g.merge}:\\s*\\[([^\\]]*)\\]`))?.[1] ?? ''
  for (const t of g.tokens) {
    const suffix = t.replace(new RegExp(`^${g.merge}-`), '')
    if (!list.includes(`'${suffix}'`)) errors.push(`src/lib/cn.ts : '${suffix}' manque dans ${g.merge} (groupe ${group}) ; tailwind-merge supprimerait la classe.`)
  }
}

if (errors.length) {
  console.error(`Contrat : ${errors.length} écart(s)\n- ` + errors.join('\n- '))
  process.exit(1)
}
console.log(`Contrat : ${tokens.size} jetons, ${Object.keys(contract.styles).length} styles, composants conformes.`)
