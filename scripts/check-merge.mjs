/* Chaque liste de classes écrite dans src/ passe par cn() (tailwind-merge) : si cn() en retire une, c'est qu'il la prend
   pour une rivale d'une autre de la même liste (ainsi `font-[inherit]` à côté de `font-semibold`, pris pour une graisse :
   les Segmented étaient en Arial de la 0.2.4 à la 0.2.7). On l'écrit autrement (`[font-family:inherit]`) ou on déclare
   le nom dans src/lib/cn.ts. Lancé par npm run check. */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { cn } from '../src/lib/cn.ts'

const root = new URL('..', import.meta.url).pathname
const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.tsx?$/.test(name)) files.push(path)
  }
}
walk(join(root, 'src'))

// a class: a known single word, or a word with a dash, a colon, brackets or parentheses (utilities and variants)
const WORDS = new Set(['flex', 'grid', 'block', 'inline', 'hidden', 'contents', 'absolute', 'relative', 'fixed', 'sticky', 'static',
  'truncate', 'border', 'rounded', 'shadow', 'uppercase', 'lowercase', 'capitalize', 'italic', 'underline', 'grow', 'shrink',
  'outline', 'transition', 'group', 'peer', 'invisible', 'visible', 'isolate', 'container', 'resize', 'ring'])
const isClass = (t) => /^!?-?[a-z0-9@[(*][^\s'"`]*$/.test(t) && (WORDS.has(t.replace(/^.*:/, '')) || /[-:[(]/.test(t))
const isClassList = (s) => {
  const tokens = s.trim().split(/\s+/)
  return tokens.length >= 2 && tokens.every(isClass)
}

const errors = []
let checked = 0
for (const file of files) {
  const source = readFileSync(file, 'utf8')
  for (const m of source.matchAll(/'([^'\n]*)'|"([^"\n]*)"|`([^`$]*)`/g)) {
    const text = m[1] ?? m[2] ?? m[3]
    if (!isClassList(text)) continue
    checked++
    const kept = new Set(cn(text).split(/\s+/))
    const dropped = text.trim().split(/\s+/).filter((t) => !kept.has(t))
    if (dropped.length) {
      const line = source.slice(0, m.index).split('\n').length
      errors.push(`${relative(root, file)}:${line} : cn() retire ${dropped.map((d) => `« ${d} »`).join(', ')}`)
    }
  }
}

// cva : la sortie d'une combinaison (variante × taille…) garde la classe de chaque valeur choisie, sauf si une variante
// composée la remplace exprès. Sinon une valeur en écrase une autre sans le dire (`link` : h-auto et px-0 perdus devant la
// taille par défaut, jusqu'à la 0.2.13).
let combos = 0
const literalAt = (source, start) => {
  let depth = 0
  for (let i = start; i < source.length; i++) {
    const c = source[i]
    if (c === "'" || c === '"' || c === '`') { i = source.indexOf(c, i + 1); continue }
    if (c === '/' && source[i + 1] === '*') { i = source.indexOf('*/', i) + 1; continue }
    if (c === '/' && source[i + 1] === '/') { i = source.indexOf('\n', i); continue }
    if (c === '(') depth++
    if (c === ')' && --depth === 0) return source.slice(start + 1, i)
  }
  throw new Error('cva( non fermé')
}
for (const file of files) {
  const source = readFileSync(file, 'utf8')
  for (const m of source.matchAll(/\bcva\(/g)) {
    const [, config = {}] = new Function(`return [${literalAt(source, m.index + 3)}]`)()
    const keys = Object.keys(config.variants ?? {})
    const pick = (i, chosen) => {
      if (i < keys.length) {
        for (const v of Object.keys(config.variants[keys[i]])) pick(i + 1, { ...chosen, [keys[i]]: v })
        return
      }
      combos++
      const compound = (config.compoundVariants ?? [])
        .filter((c) => Object.entries(c).every(([k, v]) => k === 'class' || k === 'className' || chosen[k] === v))
        .map((c) => c.class ?? c.className).join(' ')
      const out = new Set(cn(...keys.map((k) => config.variants[k][chosen[k]]), compound).split(/\s+/))
      for (const k of keys) {
        for (const t of config.variants[k][chosen[k]].split(/\s+/).filter(Boolean)) {
          if (out.has(t) || !new Set(cn(t, compound).split(/\s+/)).has(t)) continue
          const at = Object.entries(chosen).map(([a, b]) => `${a}=${b}`).join(', ')
          errors.push(`${relative(root, file)} : avec ${at}, « ${t} » (${k}) est écrasé par une autre valeur ; ajouter une variante composée ou l'écrire autrement.`)
        }
      }
    }
    pick(0, {})
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  console.error(`\n${errors.length} liste(s) de classes amputée(s) par tailwind-merge : écrire la classe autrement ou la déclarer dans src/lib/cn.ts.`)
  process.exit(1)
}
console.log(`Classes : ${checked} listes passées dans cn(), ${combos} combinaisons de cva, aucune classe retirée.`)
