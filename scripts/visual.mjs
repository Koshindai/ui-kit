// Captures de référence de la démo : 16 combinaisons (style × mode × gabarit × bureau/mobile).
// Usage : démo lancée (./demo.sh), puis
//   node scripts/visual.mjs            compare aux références de visual/
//   node scripts/visual.mjs --update   régénère les références (après un changement voulu)
// Options : --only atelier-dark       (filtre sur le nom)   DEMO_URL=http://localhost:5180/
// Playwright : celui du kit s'il est installé, sinon UI_KIT_PLAYWRIGHT (dossier node_modules) ou
// celui de nestwright. Les images sont comparées dans le navigateur (canvas) : aucune dépendance.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { root } from './tokens.mjs'

const args = process.argv.slice(2)
const update = args.includes('--update')
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null
const base = process.env.DEMO_URL ?? 'http://localhost:5180/'
const refDir = join(root, 'visual')
const outDir = join(root, 'visual', '.out')
const MAX_RATIO = 0.0003  // part de pixels différents tolérée (bruit mesuré : 0,001 % ; un rayon changé : 0,1 % et plus)
const CHANNEL = 24        // écart par canal en dessous duquel un pixel est « pareil » (lissage)

async function loadPlaywright() {
  try { return await import('playwright') } catch {}
  const dir = process.env.UI_KIT_PLAYWRIGHT ?? join(root, '..', 'nestwright', 'node_modules') + '/'
  try { return createRequire(dir)('playwright') } catch {
    console.error('Playwright introuvable : `npm i -D playwright` dans ui-kit, ou UI_KIT_PLAYWRIGHT=<dossier node_modules>.')
    process.exit(2)
  }
}

const themes = [
  ['atelier', 'light'], ['atelier', 'dark'],
  ['organic', 'light'], ['organic', 'dark'], // Organic sous data-theme="dark" : doit rester clair
]
const layouts = ['shell', 'page']
const devices = {
  desktop: { viewport: { width: 1280, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
}
const cases = []
for (const [style, mode] of themes) for (const layout of layouts) for (const device of Object.keys(devices)) {
  const name = `${style}-${mode}-${layout}-${device}`
  if (!only || name.includes(only)) cases.push({ name, style, mode, layout, device })
}

try { await fetch(base) } catch { console.error(`La démo ne répond pas sur ${base} : lancer ./demo.sh d'abord.`); process.exit(2) }

const { chromium } = await loadPlaywright()
const browser = await chromium.launch()
const freeze = `*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}`
mkdirSync(refDir, { recursive: true })
rmSync(outDir, { recursive: true, force: true })

const compare = await (await browser.newContext()).newPage()
const failures = []
for (const c of cases) {
  const ctx = await browser.newContext({ ...devices[c.device], deviceScaleFactor: 1, reducedMotion: 'reduce', colorScheme: 'light' })
  const page = await ctx.newPage()
  await page.goto(`${base}?style=${c.style}&mode=${c.mode}&layout=${c.layout}`)
  await page.addStyleTag({ content: freeze })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
  const shot = await page.screenshot({ fullPage: c.layout === 'page' })
  await ctx.close()
  const ref = join(refDir, `${c.name}.png`)
  if (update || !existsSync(ref)) {
    writeFileSync(ref, shot)
    console.log(`${update ? 'mise à jour' : 'nouvelle'}  ${c.name}`)
    continue
  }
  const result = await compare.evaluate(async ([a, b, channel]) => {
    const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })
    const [ia, ib] = await Promise.all([load(a), load(b)])
    if (ia.width !== ib.width || ia.height !== ib.height) return { size: `${ib.width}×${ib.height} au lieu de ${ia.width}×${ia.height}` }
    const cv = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return [c, x, x.getImageData(0, 0, c.width, c.height).data] }
    const [, , da] = cv(ia); const [cd, xd, db] = cv(ib)
    const diff = xd.createImageData(cd.width, cd.height)
    let n = 0
    for (let i = 0; i < da.length; i += 4) {
      const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2]))
      if (d > channel) { n++; diff.data.set([255, 0, 80, 255], i) } else diff.data.set([db[i], db[i + 1], db[i + 2], 40], i)
    }
    xd.putImageData(diff, 0, 0)
    return { ratio: n / (da.length / 4), diff: cd.toDataURL('image/png') }
  }, [`data:image/png;base64,${readFileSync(ref).toString('base64')}`, `data:image/png;base64,${shot.toString('base64')}`, CHANNEL])
  const bad = result.size || result.ratio > MAX_RATIO
  console.log(`${bad ? 'DIFFÉRENT' : 'ok       '}  ${c.name}${result.size ? `  (taille ${result.size})` : `  (${(result.ratio * 100).toFixed(3)} %)`}`)
  if (bad) {
    mkdirSync(outDir, { recursive: true })
    writeFileSync(join(outDir, `${c.name}.actual.png`), shot)
    if (result.diff) writeFileSync(join(outDir, `${c.name}.diff.png`), Buffer.from(result.diff.split(',')[1], 'base64'))
    failures.push(c.name)
  }
}
await browser.close()
if (failures.length) {
  console.error(`\n${failures.length} capture(s) différente(s) : voir visual/.out/ (actual et diff).\nSi le changement est voulu : npm run visual:update, et une ligne « Visuel » au CHANGELOG.`)
  process.exit(1)
}
if (!update) console.log(`\nCaptures : ${cases.length} conformes aux références.`)
