/* Démonstration : la même galerie dans les deux styles, les deux gabarits et les deux modes,
   avec un sélecteur en bas à droite. Servie par Vite : `npm run dev` ou ./demo.sh. Réglages repris dans l'adresse : ?style=organic&mode=dark&layout=page */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import atelierCss from './atelier.css?url'
import organicCss from './organic.css?url'
import { Button, IconButton } from '../src/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Panel } from '../src/ui/card'
import { Dialog } from '../src/ui/dialog'
import { Field } from '../src/ui/field'
import { Icon, iconNames } from '../src/ui/icon'
import { Input } from '../src/ui/input'
import { Kbd } from '../src/ui/kbd'
import { Pill } from '../src/ui/pill'
import { Segmented } from '../src/ui/segmented'
import { Select } from '../src/ui/select'
import { DataTable, Unit } from '../src/ui/table'
import { AppBar } from '../src/shell/app-bar'
import { AppShell } from '../src/shell/app-shell'
import { Inspector } from '../src/shell/inspector'
import { Rail } from '../src/shell/rail'
import { StatusBar } from '../src/shell/status-bar'
import { PageShell } from '../src/page/page-shell'

type Style = 'atelier' | 'organic'
type Mode = 'system' | 'light' | 'dark'
type Layout = 'shell' | 'page'

const params = new URLSearchParams(location.search)
const pick = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  const v = params.get(key) as T | null
  return v && allowed.includes(v) ? v : fallback
}

const parts = [
  { id: 1, part: 'Top', qty: 1, size: '1200 × 450 × 27', status: <Pill tone="success">Fits</Pill> },
  { id: 2, part: 'Legs', qty: 4, size: '820 × 70 × 70', status: <Pill tone="caution">Check</Pill> },
  { id: 3, part: 'Rails', qty: 2, size: '1060 × 90 × 27', status: <Pill tone="destructive">Too short</Pill> },
]

/* Une famille de composants : titre court, une phrase, puis les exemples. */
function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className="flex flex-col gap-4">
      <header className="flex flex-col gap-0.5">
        <h2 id={`${id}-title`} className="m-0 text-[1.35rem] leading-tight">{title}</h2>
        {description ? <p className="m-0 text-muted-foreground">{description}</p> : null}
      </header>
      {children}
    </section>
  )
}

/* Une ligne d'exemples avec son étiquette, à gauche sur grand écran. */
function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-2 border-t border-(--rule) py-3 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[110px_1fr]">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'destructive-soft', 'link'] as const
const tones = ['neutral', 'brand', 'success', 'caution', 'warning', 'destructive'] as const

function Gallery() {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState('oak')
  return (
    <>
      <Section id="buttons" title="Buttons" description="One component; height, radius and font come from the style.">
        <Panel>
          <Specimen label="Variants">
            {variants.map((v) => <Button key={v} variant={v}>{v[0].toUpperCase() + v.slice(1).replace('-', ' ')}</Button>)}
          </Specimen>
          <Specimen label="Sizes">
            <Button size="sm" variant="default">Small</Button>
            <Button variant="default">Default</Button>
            <Button size="lg" variant="default">Large</Button>
            <Button size="sm" icon="measure">Measure</Button>
            <Button icon="measure">Measure</Button>
          </Specimen>
          <Specimen label="Icon only">
            <IconButton label="Select" icon="select" aria-pressed />
            <IconButton label="Move" icon="move" />
            <IconButton label="Measure" icon="measure" />
            <IconButton label="Pin" icon="pin" size="sm" />
            <IconButton label="Search" icon="search" variant="outline" />
          </Specimen>
          <Specimen label="Disabled">
            <Button variant="default" disabled>Save cut list</Button>
            <Button disabled>Measure</Button>
            <Button variant="destructive-soft" disabled>Delete</Button>
            <IconButton label="Move" icon="move" disabled />
          </Specimen>
          <Specimen label="Segmented">
            <Segmented label="View" options={[{ value: 'plan', label: 'Plan' }, { value: 'front', label: 'Front' }, { value: '3d', label: '3D' }]} />
            <Segmented label="Unit" options={[{ value: 'mm', label: 'mm' }, { value: 'in', label: 'in' }]} />
          </Specimen>
        </Panel>
      </Section>

      <Section id="status" title="Status" description="Pills always carry a word, never colour alone.">
        <Panel>
          <Specimen label="Tones">
            {tones.map((t) => <Pill key={t} tone={t}>{t[0].toUpperCase() + t.slice(1)}</Pill>)}
          </Specimen>
          <Specimen label="In context">
            <span>Waste <b>14%</b></span>
            <Pill tone="brand">Fits the stock</Pill>
            <Pill>Draft</Pill>
            <Pill tone="warning">Grain across</Pill>
          </Specimen>
          <Specimen label="Keys">
            <span className="text-muted-foreground">Press <Kbd>⌘ K</Kbd> to search, <Kbd>Esc</Kbd> to close.</span>
          </Specimen>
        </Panel>
      </Section>

      <Section id="form" title="Form" description="Field ties label, hint and error to the control.">
        <Panel>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Board length" hint="In millimetres, before trimming."><Input defaultValue="1200" inputMode="numeric" /></Field>
            <Field label="Thickness" error="Thicker than the stock you entered (27 mm)."><Input defaultValue="32" /></Field>
            <Field label="Species"><Select value={picked} onChange={(e) => setPicked(e.currentTarget.value)} options={[{ value: 'oak', label: 'Oak' }, { value: 'ash', label: 'Ash' }, { value: 'walnut', label: 'Walnut' }]} /></Field>
            <Field label="Supplier" hint="Locked by the order."><Input defaultValue="Timber & Co" disabled /></Field>
          </div>
        </Panel>
      </Section>

      <Section id="cards" title="Cards" description="A border in Atelier, a filled surface in Organic.">
        <div className="grid items-start gap-4 md:grid-cols-3">
          {/* Lien étiré : le lien n'entoure que le titre, son ::after couvre la carte. */}
          <Card interactive className="group">
            <CardHeader>
              <span className="flex items-center justify-between gap-2">
                <CardTitle>
                  <a href="#cards" onClick={(e) => e.preventDefault()} className="text-inherit no-underline outline-offset-4 after:absolute after:inset-0 after:rounded-surface after:content-['']">Hall bench</a>
                </CardTitle>
                <Icon name="cube" className="text-muted-foreground group-hover:text-foreground motion-safe:transition-colors" />
              </span>
              <CardDescription>Ash, 9 parts. Edited 2 days ago.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2"><Pill tone="success">Fits</Pill><span className="text-muted-foreground">1200 × 450 mm</span></CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Cut list</CardTitle>
              <CardDescription>Six parts from two oak boards, 27 mm.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2">
              Waste <b>14%</b> <Pill tone="brand">Fits the stock</Pill> <Pill tone="warning">Grain across</Pill>
            </CardContent>
            <CardFooter><Button size="sm" variant="default">Export</Button><Button size="sm" variant="ghost">Edit</Button></CardFooter>
          </Card>
        </div>
      </Section>

      <Section id="table" title="Table" description="Tabular figures, numeric columns aligned right.">
        <Panel>
          <DataTable
            caption="Parts"
            rowKey={(r) => r.id}
            columns={[
              { key: 'part', label: 'Part' },
              { key: 'qty', label: 'Qty', numeric: true },
              { key: 'size', label: <>L × W × T <Unit>(mm)</Unit></>, numeric: true },
              { key: 'status', label: 'Status' },
            ]}
            rows={parts}
          />
        </Panel>
      </Section>

      <Section id="dialog" title="Dialog" description="Native <dialog>: focus trap, Esc and inert background from the browser.">
        <Panel className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-muted-foreground">Deleting a board asks for confirmation first.</span>
          <Button variant="destructive-soft" onClick={() => setOpen(true)}>Delete board…</Button>
        </Panel>
      </Section>

      <Section id="icons" title="Icons" description="nestwright strokes on a 24 px grid; the stroke width comes from the style.">
        <Panel>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-1 p-0">
            {iconNames.map((n) => (
              <li key={n} className="flex flex-col items-center gap-1.5 py-2.5 text-muted-foreground">
                <Icon name={n} />
                <span className="text-[11px]">{n}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this board?"
        description="The three parts cut from it go back to the uncut list. This cannot be undone."
        footer={<><Button onClick={() => setOpen(false)}>Keep it</Button><Button variant="destructive" onClick={() => setOpen(false)}>Delete board</Button></>}
      />
    </>
  )
}

function ShellDemo() {
  const [section, setSection] = useState('plan')
  return (
    <AppShell
      skipLabel="Skip to content"
      appBar={<AppBar title="Oak workbench" page="Cut list" crumbLabel="Breadcrumb" searchText="Go to, search…" onSearch={() => {}} actions={<Button variant="default">Export</Button>} />}
      rail={
        <Rail
          label="Sections"
          current={section}
          onSelect={setSection}
          items={[
            { id: 'plan', label: 'Plan', icon: 'plan' },
            { id: '3d', label: '3D', icon: 'cube' },
            { id: 'section', label: 'Section', icon: 'section' },
            { id: 'steps', label: 'Steps', icon: 'permit', secondary: true },
            { id: 'sources', label: 'Sources', icon: 'sources', secondary: true },
          ]}
        />
      }
      inspector={
        <Inspector
          label="Inspector"
          tabs={[
            { id: 'checks', label: 'Checks', content: <><div className="flex items-center justify-between gap-3">Top fits the board <Pill tone="success">Fits</Pill></div><div className="flex items-center justify-between gap-3">Rail tenon length <Pill tone="destructive">Too short</Pill></div></> },
            { id: 'notes', label: 'Notes', content: <><p className="m-0 text-muted-foreground">No notes yet. Notes stay with this project and print with the cut list.</p><Button size="sm" className="self-start">Add a note</Button></> },
          ]}
        />
      }
      statusBar={<StatusBar label="Status bar" start={<>x 412 · y 88 mm <Pill tone="brand">Snap</Pill></>} end={<><span>Scale ≈ 1:10</span><b>100%</b></>} />}
    >
      <div className="mx-auto flex max-w-[960px] flex-col gap-8 pb-16"><Gallery /></div>
    </AppShell>
  )
}

function PageDemo({ name }: { name: string }) {
  const [tab, setTab] = useState('Projects')
  return (
    <PageShell
      skipLabel="Skip to content"
      navLabel="Main"
      brand={<><span className="grid size-[26px] place-items-center rounded-control bg-foreground text-card"><Icon name="home" className="size-4" /></span><b className="font-display text-lg font-(--display-weight) tracking-(--display-tracking) [text-transform:var(--display-case)] max-sm:hidden">{name}</b></>}
      nav={['Projects', 'Members', 'History'].map((n) => <a key={n} href={`#${n.toLowerCase()}`} aria-current={tab === n ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setTab(n) }}>{n}</a>)}
      actions={<Button variant="default" size="sm">New project</Button>}
    >
      <header className="flex flex-col gap-1.5 border-b border-(--rule) pt-2 pb-5">
        <h1 className="m-0 text-[2rem] max-sm:text-[1.6rem]">Workshop fund</h1>
        <p className="m-0 max-w-[60ch] text-muted-foreground">Every component of the kit, as an app would use it. Change the style, layout and mode from the settings button.</p>
      </header>
      <div className="flex flex-col gap-8 pb-16"><Gallery /></div>
    </PageShell>
  )
}

/* Sélecteur de la démo : style, mode et gabarit, fait avec les composants du kit.
   Replié en un petit bouton qui résume les réglages ; déplié en panneau au-dessus de lui.
   Échap ou un clic ailleurs le replie. */
const STYLE_LABEL: Record<Style, string> = { atelier: 'Atelier', organic: 'Organic' }
const LAYOUT_LABEL: Record<Layout, string> = { shell: 'Shell', page: 'Page' }
const MODE_LABEL: Record<Mode, string> = { system: 'System', light: 'Light', dark: 'Dark' }

function Switcher(props: {
  style: Style; mode: Mode; layout: Layout
  onStyle: (s: Style) => void; onMode: (m: Mode) => void; onLayout: (l: Layout) => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const summary = `${STYLE_LABEL[props.style]} · ${LAYOUT_LABEL[props.layout]} · ${MODE_LABEL[props.mode]}`
  /* Au-dessus de la barre d'état (coque) et de la barre d'onglets du bas (coque, mobile). */
  const place = props.layout === 'shell' ? 'bottom-[calc(var(--statusbar-height,--spacing(8))+--spacing(2))] max-[900px]:bottom-[calc(var(--statusbar-height,--spacing(8))+--spacing(18))]' : 'bottom-4'

  return (
    /* Le bouton vient avant le panneau dans le DOM (Tab entre dans le panneau ouvert) ;
       flex-col-reverse garde le panneau au-dessus à l'écran. */
    <aside ref={root} aria-label="Demo settings" className={`fixed right-3 z-50 flex flex-col-reverse items-end gap-2 ${place}`}>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'demo-settings' : undefined}
        title="Demo settings"
        onClick={() => setOpen(!open)}
        className="transition-control pressable flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-pill border border-border bg-popover pl-2.5 pr-3 text-xs font-medium text-popover-foreground shadow-md hover:bg-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </svg>
        <span className="sr-only">Demo settings: </span>
        <span className="max-sm:sr-only">{summary}</span>
      </button>
      {open ? (
        <div
          id="demo-settings"
          className="flex w-[264px] flex-col gap-2 rounded-surface border border-border bg-popover p-3 text-popover-foreground shadow-lg motion-safe:origin-bottom-right motion-safe:transition-[opacity,scale] motion-safe:duration-(--duration-fast) motion-safe:ease-(--ease-standard) motion-safe:starting:scale-95 motion-safe:starting:opacity-0"
        >
          <b className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">ui-kit demo</b>
          <Row label="Style">
            <Segmented label="Style" value={props.style} onChange={props.onStyle}
              options={[{ value: 'atelier', label: 'Atelier' }, { value: 'organic', label: 'Organic' }]} />
          </Row>
          <Row label="Layout">
            <Segmented label="Layout" value={props.layout} onChange={props.onLayout}
              options={[{ value: 'shell', label: 'Shell' }, { value: 'page', label: 'Page' }]} />
          </Row>
          <Row label="Mode">
            <Segmented label="Mode" value={props.mode} onChange={props.onMode}
              options={[{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
          </Row>
          {props.style === 'organic' && props.mode !== 'light' ? (
            <p className="m-0 text-xs text-muted-foreground">Organic has no dark mode yet: it stays light.</p>
          ) : null}
        </div>
      ) : null}
    </aside>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

function Demo() {
  const [style, setStyle] = useState<Style>(pick('style', ['atelier', 'organic'] as const, 'atelier'))
  const [mode, setMode] = useState<Mode>(pick('mode', ['system', 'light', 'dark'] as const, 'system'))
  const [layout, setLayout] = useState<Layout>(pick('layout', ['shell', 'page'] as const, style === 'organic' ? 'page' : 'shell'))

  useEffect(() => {
    const link = document.getElementById('style-css') as HTMLLinkElement
    const href = style === 'organic' ? organicCss : atelierCss
    if (link.getAttribute('href') !== href) link.href = href
    const root = document.documentElement
    if (mode === 'system') delete root.dataset.theme
    else root.dataset.theme = mode
    document.title = `ui-kit · ${style === 'atelier' ? 'Atelier' : 'Organic'}`
    const q = new URLSearchParams({ style, mode, layout })
    history.replaceState(null, '', `?${q}`)
  }, [style, mode, layout])

  return (
    <>
      {layout === 'shell' ? <ShellDemo /> : <PageDemo name={style === 'organic' ? 'Cagnotte' : 'Workshop'} />}
      <Switcher style={style} mode={mode} layout={layout} onStyle={setStyle} onMode={setMode} onLayout={setLayout} />
    </>
  )
}

/* Pose le bon style avant le premier rendu, pour éviter un éclair du mauvais. */
;(document.getElementById('style-css') as HTMLLinkElement).href = params.get('style') === 'organic' ? organicCss : atelierCss

createRoot(document.getElementById('root')!).render(<Demo />)
