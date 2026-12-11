import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

/* Les morceaux de shadcn (Table, TableHeader…) et DataTable pour le cas simple. */
export function Table({ className, ...props }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full border-collapse text-[13px] tabular-nums', className)} {...props} />
    </div>
  )
}
export const TableHeader = (p: HTMLAttributes<HTMLTableSectionElement>) => <thead {...p} />
/* Survol discret des lignes du corps (pas de l'en-tête). */
export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody
      className={cn(
        '[&>tr]:transition-colors [&>tr]:duration-(--duration-fast) [&>tr]:ease-(--ease-standard) [&>tr:hover]:bg-[color-mix(in_oklab,var(--accent)_70%,transparent)]',
        /* Bande de survol aux bouts arrondis (au rayon intérieur du style). */
        '[&>tr:hover>td:first-child]:rounded-l-inner [&>tr:hover>td:last-child]:rounded-r-inner',
        className
      )}
      {...props}
    />
  )
}
export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn('border-b border-(--rule)', className)} {...props} />
}
/* En-têtes en petites capitales espacées. Une unité doit garder sa casse (« mm », pas « MM ») :
   la mettre dans <Unit>, ou `label: <>Length <Unit>(mm)</Unit></>` dans DataTable. */
export function Unit({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('normal-case tracking-normal', className)} {...props} />
}
export function TableHead({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn('px-3 py-1.5 text-left align-bottom text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-muted-foreground first:pl-2 last:pr-2', className)}
      {...props}
    />
  )
}
export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-3 py-1.5 text-left align-top first:pl-2 last:pr-2', className)} {...props} />
}

export interface Column<Row> {
  key: string
  label: ReactNode
  /** Aligne à droite (quantités, mesures, montants). */
  numeric?: boolean
  render?: (row: Row) => ReactNode
}

export interface DataTableProps<Row> {
  columns: Column<Row>[]
  rows: Row[]
  /** Titre lu par les lecteurs d'écran (masqué à l'écran). */
  caption?: string
  rowKey?: (row: Row, index: number) => string | number
}

/* Chiffres à droite ; une colonne alignée à gauche qui suit des chiffres prend de l'air,
   sinon « 27 » et la pastille suivante se lisent d'un bloc. */
function colClass<Row>(columns: Column<Row>[], j: number) {
  const numeric = columns[j]?.numeric
  return cn(numeric && 'text-right', !numeric && columns[j - 1]?.numeric && 'pl-6')
}

export function DataTable<Row extends Record<string, unknown>>({ columns, rows, caption, rowKey }: DataTableProps<Row>) {
  return (
    <Table>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <TableHeader>
        <TableRow>
          {columns.map((c, j) => (
            <TableHead key={c.key} className={colClass(columns, j)}>
              {c.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, i) => (
          <TableRow key={rowKey ? rowKey(row, i) : i}>
            {columns.map((c, j) => (
              <TableCell key={c.key} className={colClass(columns, j)}>
                {c.render ? c.render(row) : (row[c.key] as ReactNode)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
