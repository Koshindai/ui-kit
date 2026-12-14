/* Démonstration : la même galerie dans les deux styles, les deux gabarits et les deux modes,
   avec un sélecteur en bas à droite. Servie par Vite : `npm run dev` ou ./demo.sh. Réglages repris dans l'adresse : ?style=organic&mode=dark&layout=page */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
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
import { Property, PropertyList } from '../src/ui/property-list'
import { Segmented } from '../src/ui/segmented'
import { Checkbox } from '../src/ui/checkbox'
import { Switch } from '../src/ui/switch'
import { Slider } from '../src/ui/slider'
import { Progress } from '../src/ui/progress'
import { TabList, TabPanel } from '../src/ui/tabs'
import { MenuCheckboxItem, MenuLabel, PopoverPanel, usePopoverDismiss } from '../src/ui/popover'
import { CommandPalette, type Command } from '../src/ui/command-palette'
import { Toolbar, ToolbarSeparator } from '../src/ui/toolbar'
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

/* Contenu de la galerie selon le style : un atelier de menuiserie (nestwright) pour Atelier,
   une cagnotte entre amis (cagnotte) pour Organic. Les composants restent les mêmes. */
type TableRow = { id: number; a: string; b: number; c: string; status: ReactNode }
const COPY = {
  atelier: {
    heading: 'Workshop projects',
    lede: 'Every component of the kit, as a workshop app would use it. Change the style, layout and mode from the settings button.',
    nav: ['Projects', 'Members', 'History'],
    newItem: 'New project',
    iconAction: { icon: 'measure', label: 'Measure' },
    disabledPrimary: 'Save cut list',
    segmented: [
      { label: 'View', options: [{ value: 'plan', label: 'Plan' }, { value: 'front', label: 'Front' }, { value: '3d', label: '3D' }] },
      { label: 'Unit', options: [{ value: 'mm', label: 'mm' }, { value: 'in', label: 'in' }] },
    ],
    inContext: <><span>Waste <b>14%</b></span><Pill tone="brand">Fits the stock</Pill><Pill>Draft</Pill><Pill tone="warning">Grain across</Pill></>,
    fields: {
      number: { label: 'Board length', hint: 'In millimetres, before trimming.', value: '1200' },
      invalid: { label: 'Thickness', error: 'Thicker than the stock you entered (27\u00a0mm).', value: '32' },
      select: { label: 'Species', options: [{ value: 'oak', label: 'Oak' }, { value: 'ash', label: 'Ash' }, { value: 'walnut', label: 'Walnut' }] },
      locked: { label: 'Supplier', hint: 'Locked by the order.', value: 'Timber & Co' },
    },
    small: { title: 'Hall bench', description: 'Ash, 9 parts. Edited 2 days ago.', pill: 'Fits', meta: '1200 × 450\u00a0mm' },
    wide: { title: 'Cut list', description: 'Six parts from two oak boards, 27\u00a0mm.', body: <>Waste <b>14%</b> <Pill tone="brand">Fits the stock</Pill> <Pill tone="warning">Grain across</Pill></>, primary: 'Export' },
    table: {
      caption: 'Parts',
      columns: ['Part', 'Qty', <>L × W × T <Unit>(mm)</Unit></>] as ReactNode[],
      rows: [
        { id: 1, a: 'Top', b: 1, c: '1200 × 450 × 27', status: <Pill tone="success">Fits</Pill> },
        { id: 2, a: 'Legs', b: 4, c: '820 × 70 × 70', status: <Pill tone="caution">Check</Pill> },
        { id: 3, a: 'Rails', b: 2, c: '1060 × 90 × 27', status: <Pill tone="destructive">Too short</Pill> },
      ] as TableRow[],
    },
    dialog: {
      lead: 'Deleting a board asks for confirmation first.',
      trigger: 'Delete board…',
      title: 'Delete this board?',
      description: 'The three parts cut from it go back to the uncut list. This cannot be undone.',
      keep: 'Keep it',
      confirm: 'Delete board',
    },
  },
  organic: {
    heading: 'Your funds',
    lede: 'Every component of the kit, as a shared-fund app would use it. Change the style, layout and mode from the settings button.',
    nav: ['Funds', 'Friends', 'History'],
    newItem: 'New fund',
    iconAction: { icon: 'permit', label: 'Receipt' },
    disabledPrimary: 'Send reminder',
    segmented: [
      { label: 'Show', options: [{ value: 'all', label: 'All' }, { value: 'paid', label: 'Paid' }, { value: 'pending', label: 'Pending' }] },
      { label: 'Split', options: [{ value: 'equal', label: 'Equal' }, { value: 'custom', label: 'Custom' }] },
    ],
    inContext: <><span>Collected <b>68%</b></span><Pill tone="brand">On track</Pill><Pill>Draft</Pill><Pill tone="warning">Due Friday</Pill></>,
    fields: {
      number: { label: 'Your share', hint: 'In euros. Suggested: 40\u00a0€.', value: '40' },
      invalid: { label: 'Deadline', error: 'The deadline is already past (2\u00a0Dec).', value: '2 Dec' },
      select: { label: 'Split', options: [{ value: 'equal', label: 'Equally' }, { value: 'income', label: 'By income' }, { value: 'custom', label: 'Custom amounts' }] },
      locked: { label: 'Organiser', hint: 'Only the organiser can change this.', value: 'Léa' },
    },
    small: { title: 'Sam’s birthday', description: '8 friends. Updated 2 hours ago.', pill: 'Funded', meta: '240\u00a0€ of 240\u00a0€' },
    wide: { title: 'Weekend in Annecy', description: 'Shared costs for six friends, due 20\u00a0January.', body: <>Collected <b>68%</b> <Pill tone="brand">On track</Pill> <Pill tone="warning">2 late</Pill></>, primary: 'Pay my share' },
    table: {
      caption: 'Contributions',
      columns: ['Friend', 'Shares', <>Amount <Unit>(€)</Unit></>] as ReactNode[],
      rows: [
        { id: 1, a: 'Léa', b: 1, c: '80.00', status: <Pill tone="success">Paid</Pill> },
        { id: 2, a: 'Marc & Inès', b: 2, c: '160.00', status: <Pill tone="caution">Pending</Pill> },
        { id: 3, a: 'Tom', b: 1, c: '0.00', status: <Pill tone="destructive">Overdue</Pill> },
      ] as TableRow[],
    },
    dialog: {
      lead: 'Closing a fund asks for confirmation first.',
      trigger: 'Close fund…',
      title: 'Close this fund?',
      description: 'Pending contributions are cancelled and everyone is told. This cannot be undone.',
      keep: 'Keep it open',
      confirm: 'Close fund',
    },
  },
} as const satisfies Record<Style, unknown>
type Copy = (typeof COPY)[Style]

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
/* A floating toolbar as over a drawing: tools, a menu toggle, a short choice with one option not ready yet. */
function DemoToolbar() {
  const [tool, setTool] = useState('select')
  const [layers, setLayers] = useState(false)
  const [shown, setShown] = useState({ dimensions: true, grain: true, offcuts: false })
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const close = useCallback((refocus: boolean) => {
    setLayers(false)
    if (refocus) button.current?.focus()
  }, [])
  usePopoverDismiss(layers, close, root)
  return (
    <Toolbar label="Drawing tools">
      {(['select', 'measure', 'move'] as const).map((t) => (
        <IconButton key={t} label={t[0]!.toUpperCase() + t.slice(1)} icon={t} aria-pressed={tool === t} onClick={() => setTool(t)} />
      ))}
      <ToolbarSeparator />
      <div ref={root} className="relative">
        <Button ref={button} variant="ghost" size="sm" aria-expanded={layers} aria-controls="demo-layers" onClick={() => setLayers(!layers)}>Layers</Button>
        <PopoverPanel id="demo-layers" role="group" aria-label="Layers" hidden={!layers} className="absolute left-0 top-[calc(100%+10px)] w-56">
          <MenuLabel aria-hidden="true">Layers</MenuLabel>
          {(['dimensions', 'grain', 'offcuts'] as const).map((k, i) => (
            <MenuCheckboxItem key={k} checked={shown[k]} onChange={(e) => setShown({ ...shown, [k]: e.currentTarget.checked })}>
              {k[0]!.toUpperCase() + k.slice(1)}
              <Kbd aria-hidden="true" className="ml-auto">{'DGO'[i]}</Kbd>
            </MenuCheckboxItem>
          ))}
        </PopoverPanel>
      </div>
      <ToolbarSeparator />
      <Segmented label="Season" defaultValue="summer" options={[
        { value: 'winter', label: 'Winter' }, { value: 'summer', label: 'Summer' }, { value: 'night', label: 'Night', disabled: true, title: 'Not ready yet' },
      ]} />
    </Toolbar>
  )
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-2 border-t border-(--rule) py-3 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[110px_1fr]">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

const demoTabs = [
  { value: 'areas', label: 'Areas', id: 'dt-areas', controls: 'dp-areas' },
  { value: 'notes', label: 'Notes', id: 'dt-notes', controls: 'dp-notes' },
  { value: 'history', label: 'History', id: 'dt-history', controls: 'dp-history' },
  { value: 'todo', label: 'To check', id: 'dt-todo', controls: 'dp-todo' },
] as const

function DemoTabs() {
  const [tab, setTab] = useState<string>('areas')
  return (
    <div className="w-full max-w-md overflow-hidden rounded-surface border border-border">
      <TabList label="Panes" tabs={[...demoTabs]} value={tab} onValueChange={setTab} />
      {demoTabs.map((t) => (
        <TabPanel key={t.value} id={t.controls} labelledBy={t.id} hidden={t.value !== tab} className="p-3 text-sm text-muted-foreground">
          {t.label} pane
        </TabPanel>
      ))}
    </div>
  )
}

function DemoChoices() {
  const [paint, setPaint] = useState(true)
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      <label className="inline-flex items-center gap-2"><Checkbox defaultChecked />Dimensions</label>
      <label className="inline-flex items-center gap-2"><Checkbox />Mezzanine</label>
      <label className="inline-flex items-center gap-2 text-muted-foreground"><Checkbox disabled />Furniture</label>
      <span className="inline-flex items-center gap-2"><Switch id="demo-paint" checked={paint} onCheckedChange={setPaint} aria-labelledby="demo-paint-l" /><span id="demo-paint-l">Outside paint</span></span>
      <span className="inline-flex items-center gap-2 text-muted-foreground"><Switch checked={false} onCheckedChange={() => {}} disabled aria-label="Night" />Night</span>
      <label className="inline-flex items-center gap-2">Hour<Slider className="w-36" min={6} max={20} step={0.25} defaultValue={14} /></label>
      <span className="inline-flex w-40 items-center gap-2">Import<Progress label="Import" value={60} /></span>
    </div>
  )
}

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'destructive-soft', 'link'] as const
const tones = ['neutral', 'brand', 'success', 'caution', 'warning', 'destructive'] as const

function Gallery({ c }: { c: Copy }) {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState<string>(c.fields.select.options[0].value)
  return (
    <>
      <Section id="buttons" title="Buttons" description="One component; height, radius and font come from the style.">
        <Panel>
          <Specimen label="Variants">
            {variants.map((v) => <Button key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1).replace('-', ' ')}</Button>)}
          </Specimen>
          <Specimen label="Sizes">
            <Button size="sm" variant="default">Small</Button>
            <Button variant="default">Default</Button>
            <Button size="lg" variant="default">Large</Button>
            <Button size="sm" icon={c.iconAction.icon}>{c.iconAction.label}</Button>
            <Button icon={c.iconAction.icon}>{c.iconAction.label}</Button>
          </Specimen>
          <Specimen label="Icon only">
            <IconButton label="Select" icon="select" aria-pressed />
            <IconButton label="Move" icon="move" />
            <IconButton label="Measure" icon="measure" />
            <IconButton label="Pin" icon="pin" size="sm" />
            <IconButton label="Search" icon="search" variant="outline" />
          </Specimen>
          <Specimen label="Disabled">
            <Button variant="default" disabled>{c.disabledPrimary}</Button>
            <Button disabled>{c.iconAction.label}</Button>
            <Button variant="destructive-soft" disabled>Delete</Button>
            <IconButton label="Move" icon="move" disabled />
          </Specimen>
          <Specimen label="Segmented">
            {c.segmented.map((g) => <Segmented key={g.label} label={g.label} options={[...g.options]} />)}
          </Specimen>
          <Specimen label="Toolbar">
            <DemoToolbar />
          </Specimen>
          <Specimen label="Tabs">
            <DemoTabs />
          </Specimen>
        </Panel>
      </Section>

      <Section id="status" title="Status" description="Pills always carry a word, never colour alone.">
        <Panel>
          <Specimen label="Tones">
            {tones.map((t) => <Pill key={t} tone={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</Pill>)}
          </Specimen>
          <Specimen label="In context">
            {c.inContext}
          </Specimen>
          <Specimen label="Properties">
            <PropertyList className="w-72">
              <Property label="Area">12.4 m²</Property>
              <Property label="Announced">12.0 m²</Property>
              <Property label="Gap" tone="success">+0.4 m²</Property>
              <Property label="Headroom" tone="warning">1.92 m</Property>
            </PropertyList>
          </Specimen>
          <Specimen label="Keys">
            <span className="text-muted-foreground">Press <Kbd>⌘ K</Kbd> to search, <Kbd>Esc</Kbd> to close.</span>
          </Specimen>
        </Panel>
      </Section>

      <Section id="form" title="Form" description="Field ties label, hint and error to the control.">
        <Panel>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label={c.fields.number.label} hint={c.fields.number.hint}><Input defaultValue={c.fields.number.value} inputMode="numeric" /></Field>
            <Field label={c.fields.invalid.label} error={c.fields.invalid.error}><Input defaultValue={c.fields.invalid.value} /></Field>
            <Field label={c.fields.select.label}><Select value={picked} onChange={(e) => setPicked(e.currentTarget.value)} options={[...c.fields.select.options]} /></Field>
            <Field label={c.fields.locked.label} hint={c.fields.locked.hint}><Input defaultValue={c.fields.locked.value} disabled /></Field>
          </div>
          <Specimen label="Choices">
            <DemoChoices />
          </Specimen>
        </Panel>
      </Section>

      <Section id="cards" title="Cards" description="A border in Atelier, a filled surface in Organic.">
        <div className="grid items-start gap-4 md:grid-cols-3">
          {/* Lien étiré : le lien n'entoure que le titre, son ::after couvre la carte. */}
          <Card interactive className="group">
            <CardHeader>
              <span className="flex items-center justify-between gap-2">
                <CardTitle>
                  <a href="#cards" onClick={(e) => e.preventDefault()} className="text-inherit no-underline outline-offset-4 after:absolute after:inset-0 after:rounded-surface after:content-['']">{c.small.title}</a>
                </CardTitle>
                <Icon name="cube" className="text-muted-foreground group-hover:text-foreground motion-safe:transition-colors" />
              </span>
              <CardDescription>{c.small.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-2"><Pill tone="success">{c.small.pill}</Pill><span className="text-muted-foreground">{c.small.meta}</span></CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{c.wide.title}</CardTitle>
              <CardDescription>{c.wide.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2">
              {c.wide.body}
            </CardContent>
            <CardFooter><Button size="sm" variant="default">{c.wide.primary}</Button><Button size="sm" variant="ghost">Edit</Button></CardFooter>
          </Card>
        </div>
      </Section>

      <Section id="table" title="Table" description="Tabular figures, numeric columns aligned right.">
        <Panel>
          <DataTable
            caption={c.table.caption}
            rowKey={(r) => r.id}
            columns={[
              { key: 'a', label: c.table.columns[0] },
              { key: 'b', label: c.table.columns[1], numeric: true },
              { key: 'c', label: c.table.columns[2], numeric: true },
              { key: 'status', label: 'Status' },
            ]}
            rows={[...c.table.rows]}
          />
        </Panel>
      </Section>

      <Section id="dialog" title="Dialog" description="Native <dialog>: focus trap, Esc and inert background from the browser.">
        <Panel className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-muted-foreground">{c.dialog.lead}</span>
          <Button variant="destructive-soft" onClick={() => setOpen(true)}>{c.dialog.trigger}</Button>
        </Panel>
      </Section>

      <Section id="icons" title="Icons" description="nestwright strokes on a 24 px grid; the stroke width comes from the style.">
        <Panel>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-1 p-0">
            {iconNames.map((n) => (
              <li key={n} className="flex flex-col items-center gap-1.5 py-2.5 text-muted-foreground">
                <Icon name={n} />
                <span className="text-caption">{n}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={c.dialog.title}
        description={c.dialog.description}
        footer={<><Button onClick={() => setOpen(false)}>{c.dialog.keep}</Button><Button variant="destructive" onClick={() => setOpen(false)}>{c.dialog.confirm}</Button></>}
      />
    </>
  )
}

const demoCommands = (go: (id: string) => void): Command[] => [
  ...[['plan', 'Plan'], ['3d', '3D'], ['section', 'Section'], ['steps', 'Steps'], ['sources', 'Sources']].map(([id, label], i) => ({
    id: id!, group: 'Go to', label: label!, shortcut: String(i + 1), onSelect: () => go(id!),
  })),
  { id: 'oak', group: 'Projects', label: 'Oak workbench', hint: 'shown', onSelect: () => {} },
  { id: 'hall', group: 'Projects', label: 'Hall bench', hint: 'ash, 9 parts', onSelect: () => {} },
]

function ShellDemo({ c }: { c: Copy }) {
  const [section, setSection] = useState('plan')
  const [palette, setPalette] = useState(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setPalette(true)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return (
    <>
    <CommandPalette open={palette} onOpenChange={setPalette} commands={demoCommands(setSection)} label="Command palette"
      inputLabel="Go to a section or open a project" placeholder="Go to, search…" empty={(q) => `Nothing matches “${q}”.`}
      footer={<><span>↑ ↓ choose</span><span>↵ open</span><span>Esc close</span></>} />
    <AppShell
      skipLabel="Skip to content"
      appBar={<AppBar title="Oak workbench" page="Cut list" crumbLabel="Breadcrumb" searchText="Go to, search…" onSearch={() => setPalette(true)} actions={<Button variant="default">Export</Button>} />}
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
      <div className="mx-auto flex max-w-[960px] flex-col gap-8 pb-16"><Gallery c={c} /></div>
    </AppShell>
    </>
  )
}

function PageDemo({ name, c }: { name: string; c: Copy }) {
  const [tab, setTab] = useState<string>(c.nav[0])
  return (
    <PageShell
      skipLabel="Skip to content"
      navLabel="Main"
      brand={<><span className="grid size-[26px] place-items-center rounded-control bg-foreground text-card"><Icon name="home" className="size-4" /></span><b className="font-display text-lg font-(--display-weight) tracking-(--display-tracking) [text-transform:var(--display-case)] max-sm:hidden">{name}</b></>}
      nav={c.nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} aria-current={tab === n ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setTab(n) }}>{n}</a>)}
      actions={<Button variant="default" size="sm">{c.newItem}</Button>}
    >
      <header className="flex flex-col gap-1.5 border-b border-(--rule) pt-2 pb-5">
        <h1 className="m-0 text-[2rem] max-sm:text-[1.6rem]">{c.heading}</h1>
        <p className="m-0 max-w-[60ch] text-muted-foreground">{c.lede}</p>
      </header>
      <div className="flex flex-col gap-8 pb-16"><Gallery c={c} /></div>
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
  /* Coque : au-dessus de la barre d'état ; sous 900 px, en haut à droite sous la barre d'app
     (le bas est pris par l'inspecteur en tiroir et le rail), le panneau s'ouvrant vers le bas. */
  const place = props.layout === 'shell' ? 'bottom-[calc(var(--statusbar-height,--spacing(8))+--spacing(2))] compact:bottom-auto compact:top-[calc(var(--appbar-height)+--spacing(2))] compact:flex-col' : 'bottom-4'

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
          <b className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">ui-kit demo</b>
          <Row label="Style">
            <Segmented label="Style" value={props.style} onValueChange={props.onStyle}
              options={[{ value: 'atelier', label: 'Atelier' }, { value: 'organic', label: 'Organic' }]} />
          </Row>
          <Row label="Layout">
            <Segmented label="Layout" value={props.layout} onValueChange={props.onLayout}
              options={[{ value: 'shell', label: 'Shell' }, { value: 'page', label: 'Page' }]} />
          </Row>
          <Row label="Mode">
            <Segmented label="Mode" value={props.mode} onValueChange={props.onMode}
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
      {/* Clé sur le style : la galerie repart de zéro avec le contenu de l'autre style. */}
      {layout === 'shell' ? <ShellDemo key={style} c={COPY[style]} /> : <PageDemo key={style} name={style === 'organic' ? 'Cagnotte' : 'Workshop'} c={COPY[style]} />}
      <Switcher style={style} mode={mode} layout={layout} onStyle={setStyle} onMode={setMode} onLayout={setLayout} />
    </>
  )
}

/* Pose le bon style avant le premier rendu, pour éviter un éclair du mauvais. */
;(document.getElementById('style-css') as HTMLLinkElement).href = params.get('style') === 'organic' ? organicCss : atelierCss

createRoot(document.getElementById('root')!).render(<Demo />)
