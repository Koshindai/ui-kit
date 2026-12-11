/* Démonstration : la même galerie dans les deux styles, et la coque Atelier.
   Construite par `npm run demo` dans demo-dist/ (ouvrir atelier.html ou organic.html). */
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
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

const params = new URLSearchParams(location.search)
const style = document.documentElement.dataset.style
const theme = params.get('theme')
if (theme) document.documentElement.dataset.theme = theme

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

function AtelierDemo() {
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

function PageDemo() {
  return (
    <PageShell
      brand={<><span className="grid size-[26px] place-items-center rounded-control bg-foreground text-card"><Icon name="home" className="size-4" /></span><b className="font-display text-lg">Cagnotte</b></>}
      nav={<><a href="#" aria-current="page">Projects</a><a href="#">Members</a><a href="#">History</a></>}
      actions={<Button variant="default" size="sm">New project</Button>}
    >
      <h1 className="m-0 text-[2rem]">Workshop fund</h1>
      <Gallery />
    </PageShell>
  )
}

createRoot(document.getElementById('root')!).render(
  style === 'atelier' && params.get('layout') !== 'page' ? <AtelierDemo /> : <PageDemo />
)
