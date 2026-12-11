/* Démonstration : la même galerie dans les deux styles, les deux gabarits et les deux modes,
   avec un sélecteur en bas à droite. Servie par Vite : `npm run dev` ou ./demo.sh. Réglages repris dans l'adresse : ?style=organic&mode=dark&layout=page */
import { useEffect, useState } from 'react'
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
import { DataTable } from '../src/ui/table'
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

function Gallery() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Panel title="Buttons" description="Same component, shape from the style.">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="default">Save cut list</Button>
          <Button icon="measure">Measure</Button>
          <Button variant="secondary">Duplicate</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="destructive" onClick={() => setOpen(true)}>Delete board</Button>
          <Button variant="link">Learn more</Button>
          <IconButton label="Select" icon="select" aria-pressed />
          <IconButton label="Move" icon="move" />
          <Segmented label="View" options={[{ value: 'plan', label: 'Plan' }, { value: 'front', label: 'Front' }, { value: '3d', label: '3D' }]} />
        </div>
      </Panel>
      <Panel title="Form">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Board length" hint="In millimetres, before trimming."><Input defaultValue="1200" inputMode="numeric" /></Field>
          <Field label="Thickness" error="Thicker than the stock you entered (27 mm)."><Input defaultValue="32" /></Field>
          <Field label="Species"><Select options={[{ value: 'oak', label: 'Oak' }, { value: 'ash', label: 'Ash' }]} /></Field>
        </div>
      </Panel>
      <Panel title="Parts">
        <DataTable
          caption="Parts"
          rowKey={(r) => r.id}
          columns={[
            { key: 'part', label: 'Part' },
            { key: 'qty', label: 'Qty', numeric: true },
            { key: 'size', label: 'L × W × T (mm)', numeric: true },
            { key: 'status', label: 'Status' },
          ]}
          rows={parts}
        />
      </Panel>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Cut list</CardTitle>
            <CardDescription>Six parts from two oak boards, 27 mm.</CardDescription>
          </CardHeader>
          <CardContent>
            Waste <b>14 %</b> <Pill tone="brand">Fits the stock</Pill> <Pill>Draft</Pill> <Pill tone="warning">Grain across</Pill>
          </CardContent>
          <CardFooter><Button size="sm" variant="default">Export</Button><Button size="sm" variant="ghost">Edit</Button></CardFooter>
        </Card>
        <Panel title="Icons" description={<>Press <Kbd>⌘ K</Kbd> to search.</>}>
          <div className="flex flex-wrap gap-3 text-muted-foreground">
            {iconNames.map((n) => <Icon key={n} name={n} />)}
          </div>
        </Panel>
      </div>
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
      appBar={<AppBar title="Oak workbench" page="Cut list" onSearch={() => {}} actions={<Button size="sm" variant="default">Export</Button>} />}
      rail={
        <Rail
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
          tabs={[
            { id: 'checks', label: 'Checks', content: <><div className="flex justify-between">Top fits the board <Pill tone="success">Fits</Pill></div><div className="flex justify-between">Rail tenon length <Pill tone="destructive">Too short</Pill></div></> },
            { id: 'notes', label: 'Notes', content: <p className="text-muted-foreground">No notes yet.</p> },
          ]}
        />
      }
      statusBar={<StatusBar start={<>x 412 · y 88 mm <Pill tone="brand">Snap</Pill></>} end={<><span>Scale ≈ 1:10</span><b>100 %</b></>} />}
    >
      <div className="flex max-w-[900px] flex-col gap-4"><Gallery /></div>
    </AppShell>
  )
}

function PageDemo({ name }: { name: string }) {
  return (
    <PageShell
      brand={<><span className="grid size-[26px] place-items-center rounded-control bg-foreground text-card"><Icon name="home" className="size-4" /></span><b className="font-display text-lg">{name}</b></>}
      nav={<><a href="#" aria-current="page">Projects</a><a href="#">Members</a><a href="#">History</a></>}
      actions={<Button variant="default" size="sm">New project</Button>}
    >
      <h1 className="m-0 text-[2rem]">Workshop fund</h1>
      <Gallery />
    </PageShell>
  )
}

/* Sélecteur de la démo : style, mode et gabarit. Fait avec les composants du kit. */
function Switcher(props: {
  style: Style; mode: Mode; layout: Layout
  onStyle: (s: Style) => void; onMode: (m: Mode) => void; onLayout: (l: Layout) => void
}) {
  const [open, setOpen] = useState(true)
  return (
    <aside
      aria-label="Réglages de la démo"
      className="fixed bottom-12 right-4 z-50 flex flex-col gap-2.5 rounded-surface border border-border bg-popover p-3 text-popover-foreground shadow-lg max-[900px]:bottom-20"
    >
      <div className="flex items-center justify-between gap-6">
        <b className="text-xs uppercase tracking-[0.06em] text-muted-foreground">Démo ui-kit</b>
        <Button size="sm" variant="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Réduire' : 'Ouvrir'}</Button>
      </div>
      {open ? (
        <>
          <Row label="Style">
            <Segmented label="Style" value={props.style} onChange={props.onStyle}
              options={[{ value: 'atelier', label: 'Atelier' }, { value: 'organic', label: 'Organic' }]} />
          </Row>
          <Row label="Gabarit">
            <Segmented label="Gabarit" value={props.layout} onChange={props.onLayout}
              options={[{ value: 'shell', label: 'Coque' }, { value: 'page', label: 'Page' }]} />
          </Row>
          <Row label="Mode">
            <Segmented label="Mode" value={props.mode} onChange={props.onMode}
              options={[{ value: 'system', label: 'Système' }, { value: 'light', label: 'Clair' }, { value: 'dark', label: 'Sombre' }]} />
          </Row>
          {props.style === 'organic' && props.mode === 'dark' ? (
            <p className="m-0 max-w-[260px] text-xs text-muted-foreground">Organic n'a pas encore de mode sombre : il reste clair.</p>
          ) : null}
        </>
      ) : null}
    </aside>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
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
