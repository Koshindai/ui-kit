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
        className
      )}
      {...props}
    />
  )
}
export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn('border-b border-border', className)} {...props} />
}
export function TableHead({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn('px-1 py-1.5 text-left align-bottom text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-muted-foreground', className)}
      {...props}
    />
  )
}
export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-1 py-1.5 text-left align-top', className)} {...props} />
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

export function DataTable<Row extends Record<string, unknown>>({ columns, rows, caption, rowKey }: DataTableProps<Row>) {
  return (
    <Table>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <TableHeader>
        <TableRow>
          {columns.map((c) => (
            <TableHead key={c.key} className={c.numeric ? 'text-right' : undefined}>
              {c.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, i) => (
          <TableRow key={rowKey ? rowKey(row, i) : i}>
            {columns.map((c) => (
              <TableCell key={c.key} className={c.numeric ? 'text-right' : undefined}>
                {c.render ? c.render(row) : (row[c.key] as ReactNode)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
