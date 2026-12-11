// Contrastes WCAG 2.x des paires de contract.json, dans chaque style et chaque mode, puis des
// accents d'apps.json. Usage : node scripts/check-contrast.mjs [--verbose] [--accent #rrggbb --style atelier]
import { contract, declarations, read } from './tokens.mjs'

const args = process.argv.slice(2)
const verbose = args.includes('--verbose')
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined }
const errors = []
const skipped = []

/* Découpe « a, b » au premier niveau de parenthèses. */
function splitTop(s) {
  const out = []; let depth = 0, cur = ''
  for (const ch of s) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = '' } else cur += ch
  }
  out.push(cur.trim())
  return out
}

/* Remplace la première fonction `name(` par fn(arguments), parenthèses comprises. */
function replaceFn(s, name, fn) {
  const i = s.indexOf(name + '(')
  if (i < 0) return null
  let depth = 0, j = i + name.length
  for (; j < s.length; j++) { if (s[j] === '(') depth++; else if (s[j] === ')' && --depth === 0) break }
  return s.slice(0, i) + fn(s.slice(i + name.length + 1, j)) + s.slice(j + 1)
}

function resolve(value, vars, mode, seen = new Set()) {
  let v = value
  for (let guard = 0; guard < 50; guard++) {
    const next =
      replaceFn(v, 'var', (a) => {
        const [name, fallback] = splitTop(a)
        const key = name.replace(/^--/, '')
        if (seen.has(key)) throw new Error(`boucle sur --${key}`)
        if (vars.has(key)) return resolve(vars.get(key), vars, mode, new Set([...seen, key]))
        if (fallback !== undefined) return fallback
        throw new Error(`--${key} non défini`)
      }) ??
      replaceFn(v, 'light-dark', (a) => splitTop(a)[mode === 'dark' ? 1 : 0])
    if (next === null) return v.trim()
    v = next
  }
  throw new Error(`résolution trop profonde : ${value}`)
}

function parseColor(s) {
  s = s.trim().toLowerCase()
  if (s === 'white') return [255, 255, 255, 1]
  if (s === 'black') return [0, 0, 0, 1]
  if (s === 'transparent') return [0, 0, 0, 0]
  let m = s.match(/^#([0-9a-f]{3,8})$/)
  if (m) {
    let h = m[1]
    if (h.length <= 4) h = [...h].map((c) => c + c).join('')
    const n = (k) => parseInt(h.slice(k, k + 2), 16)
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1]
  }
  m = s.match(/^rgba?\(([^)]+)\)$/)
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    return [p[0], p[1], p[2], p[3] ?? 1]
  }
  return null // color-mix(), oklch()… : non pris en charge ici
}

const over = (fg, bg) => fg.slice(0, 3).map((c, i) => c * fg[3] + bg[i] * (1 - fg[3])).concat(1)
const lum = ([r, g, b]) => {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

function color(token, vars, mode) {
  if (token.startsWith('#')) return parseColor(token)
  return parseColor(resolve(`var(--${token})`, vars, mode))
}

function check(label, pairs, vars, mode) {
  const page = color('background', vars, mode)
  for (const [a, b, min] of pairs) {
    let fg, bg
    try { fg = color(a, vars, mode); bg = color(b, vars, mode) } catch (e) { errors.push(`${label} : ${a} / ${b} : ${e.message}`); continue }
    if (!fg || !bg) { skipped.push(`${label} : ${a} / ${b} (valeur non calculable)`); continue }
    if (bg[3] < 1) bg = over(bg, page)
    if (fg[3] < 1) fg = over(fg, bg)
    const r = ratio(fg, bg)
    const line = `${label} : ${a} sur ${b} = ${r.toFixed(2)}:1 (min ${min})`
    if (r + 1e-9 < min) errors.push(line)
    else if (verbose) console.log('  ok  ' + line)
  }
}

const base = declarations('css/base.css')
const styleVars = {}
for (const [name, style] of Object.entries(contract.styles)) {
  const vars = new Map([...base, ...declarations(style.file)])
  styleVars[name] = vars
  for (const mode of style.modes) check(`${name}/${mode}`, contract.contrast.pairs, vars, mode)
}

/* Accents : ceux d'apps.json, ou celui passé en argument. */
const accents = opt('--accent')
  ? [{ id: 'argument', style: opt('--style') ?? 'atelier', accent: opt('--accent') }]
  : JSON.parse(read('apps.json')).apps.filter((a) => a.accent)
for (const app of accents) {
  const vars = new Map(styleVars[app.style])
  vars.set('accent', app.accent)
  check(`accent ${app.id} (${app.style})`, contract.contrast.accent.pairs, vars, 'light')
}

if (skipped.length && verbose) console.log('Non calculé :\n- ' + skipped.join('\n- '))
if (errors.length) {
  console.error(`Contrastes : ${errors.length} paire(s) sous le seuil\n- ` + errors.join('\n- '))
  process.exit(1)
}
const n = Object.values(contract.styles).reduce((s, st) => s + st.modes.length, 0)
console.log(`Contrastes : ${contract.contrast.pairs.length} paires × ${n} style/mode et ${accents.length} accent(s), toutes au-dessus du seuil.${skipped.length ? ` (${skipped.length} non calculées, --verbose)` : ''}`)
