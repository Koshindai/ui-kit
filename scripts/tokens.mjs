// Lecture des jetons des fichiers CSS du kit, sans dépendance. Partagé par les scripts de vérification.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

export const root = new URL('..', import.meta.url).pathname
export const read = (p) => readFileSync(join(root, p), 'utf8')
export const contract = JSON.parse(read('contract.json'))

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '')

/** Toutes les déclarations `--nom: valeur;` d'un fichier, hors @font-face et hors @media
    (les surcharges tactiles ou de mouvement ne sont pas des définitions de style).
    La dernière déclaration d'un nom l'emporte. */
export function declarations(file) {
  let css = stripComments(read(file))
  css = removeBlocks(css, /@font-face\s*\{/g)
  css = removeBlocks(css, /@media[^{;]*\{/g)
  const out = new Map()
  for (const m of css.matchAll(/--([a-z0-9-]+)\s*:\s*([^;{}]+);/g)) out.set(m[1], m[2].trim().replace(/\s+/g, ' '))
  return out
}

function removeBlocks(css, opener) {
  let m
  while ((m = opener.exec(css))) {
    let depth = 1, i = m.index + m[0].length
    while (depth && i < css.length) { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++ }
    css = css.slice(0, m.index) + css.slice(i)
    opener.lastIndex = m.index
  }
  return css
}

export function contractTokens() {
  const byGroup = Object.entries(contract.groups)
  const all = new Map()
  for (const [group, g] of byGroup) for (const t of g.tokens) all.set(t, { group, ...g })
  return all
}

export function files(dir, ext) {
  const out = []
  for (const name of readdirSync(join(root, dir))) {
    const p = join(dir, name)
    if (statSync(join(root, p)).isDirectory()) out.push(...files(p, ext))
    else if (ext.some((e) => name.endsWith(e))) out.push(p)
  }
  return out
}
