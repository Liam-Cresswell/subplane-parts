/**
 * CompactTable (prototype)
 * The proposed compact table, built from Subplane's own CellBase, Cell,
 * CodeBlock, Button, Tooltip and Heading, so the spec page shows what the
 * parts look like.
 *
 * Level: pattern
 *
 * When to use:
 * - Use as the reference for the props' shape: three kinds of row, each
 *   made only of cells keyed by the column they sit in
 *
 * When not to use:
 * - Do not ship it as it is. It is a prototype for the spec page.
 */

import * as React from 'react'
import {
  Row as AriaRow,
  Table as AriaTable,
  TableBody,
  TableHeader,
} from 'react-aria-components'

import { AltArrowRightIcon } from '@/assets/icons'
import { withInlineCode, withoutTicks } from '@/lib/inline-code'
import { useIsTruncated } from '@/lib/use-is-truncated'
import { cn } from '@/lib/utils'
import { Button } from '@/components/actions/button/cmp/button'
import { CodeBlock } from '@/components/data-display/code-block'
import { Heading } from '@/components/data-display/heading'
import { Tooltip } from '@/components/data-display/tooltip'
import { CellBase } from '@/components/data-display/table/bse/cell-base'
import {
  Cell,
  type CodeCellProps,
  type StatusMarkCellProps,
  type TextCellProps,
} from '@/components/data-display/table/cmp/cell'

/** A link styled as a tertiary button, shown while its row is hovered or
 *  has focus. Not in Subplane yet. */
export type ButtonLinkCell = { type: 'button-link'; label: string; href: string }

/** The cells a compact table uses today. */
export type PartCell =
  | TextCellProps
  | StatusMarkCellProps
  | CodeCellProps
  | ButtonLinkCell

export type ThirdRow = {
  id: string
  cells: { label?: PartCell; value?: PartCell; end?: PartCell }
}
export type SecondRow = {
  id: string
  cells: { label: PartCell; value?: PartCell; end?: PartCell }
  rows?: ThirdRow[]
  header?: { label?: string; value?: string; end?: string }
  defaultOpen?: boolean
}
export type TopRow = {
  id: string
  cells: { name: PartCell; end?: PartCell }
  rows?: SecondRow[]
  defaultOpen?: boolean
}
export type CompactTableProps = {
  label: string
  description?: string
  hideLabel?: boolean
  rows: TopRow[]
}

const CHEVRON_CELL = 'w-px min-w-0 pr-0'
/* The table lays its columns out from these widths: a chevron's 28px, the
 * label's 176px, the end's 128px, and the value takes the rest. */
const CHEVRON_HEAD = 'w-7 min-w-0 pr-0'
const DASHED = '[&>td]:border-dashed'
const OPENS = 'state-hover:overlay-hover cursor-pointer'
/* The columns are named for a screen reader and set the widths; the row
 * they sit in takes no height. */
const HIDDEN_HEAD = 'h-0 py-0 border-b-0'

function SpanText({ label }: { label: string }) {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>([label])
  return (
    <Tooltip label={isTruncated ? withoutTicks(label) : ''}>
      <span ref={ref} className="block min-w-0 truncate">
        {withInlineCode(label)}
      </span>
    </Tooltip>
  )
}

function Empty({ className }: { className?: string }) {
  return (
    <CellBase size="sm" className={className}>
      {null}
    </CellBase>
  )
}

/* One cell in one column. A cell that covers more than one column is
 * placed in a CellBase of its own, since Cell takes no span. */
function Place({
  cell,
  span = 1,
  className,
}: {
  cell?: PartCell
  span?: number
  className?: string
}) {
  if (!cell) return <Empty className={className} />
  if (cell.type === 'button-link')
    return (
      <CellBase size="sm" className={cn('w-px text-right', className)}>
        <span data-reveal className="inline-flex h-5 items-center">
          <Button
            variant="tertiary"
            size="sm"
            label={cell.label}
            trailingIcon={AltArrowRightIcon}
            onClick={() => {}}
          />
        </span>
      </CellBase>
    )
  if (span > 1 && cell.type === 'text')
    return (
      <CellBase
        size="sm"
        colSpan={span}
        className={cn(
          'w-full max-w-0 min-w-24',
          cell.tone === 'secondary' && 'text-secondary',
          className,
        )}
      >
        <SpanText label={cell.label} />
      </CellBase>
    )
  if (span > 1 && cell.type === 'code')
    return (
      <CellBase
        size="sm"
        colSpan={span}
        className={cn('py-3 whitespace-normal', className)}
      >
        <CodeBlock code={cell.code} language={cell.language} copyable={false} />
      </CellBase>
    )
  return <Cell {...cell} size="sm" />
}

export function CompactTable({
  label,
  description,
  hideLabel,
  rows,
}: CompactTableProps) {
  const headingId = React.useId()
  const c1 = rows.some((r) => r.rows)
  const c2 = rows.some((r) => r.rows?.some((s) => s.rows))
  const chevs = (c1 ? 1 : 0) + (c2 ? 1 : 0)

  const [open, setOpen] = React.useState(
    () =>
      new Set(
        rows.flatMap((r) => [
          ...(r.defaultOpen ? [r.id] : []),
          ...(r.rows ?? []).flatMap((s) =>
            s.defaultOpen ? [`${r.id}/${s.id}`] : [],
          ),
        ]),
      ),
  )
  const opens = new Set(
    rows.flatMap((r) => [
      ...(r.rows ? [r.id] : []),
      ...(r.rows ?? []).flatMap((s) => (s.rows ? [`${r.id}/${s.id}`] : [])),
    ]),
  )

  const chevron = (name: string) => (
    <Cell type="accordion" size="sm" label={name} />
  )
  const textOf = (c?: PartCell) =>
    c && 'label' in c ? withoutTicks(c.label) : 'Row'

  /* The end column holds one cell at the far right. */
  const end = (c?: PartCell) =>
    c ? <Place cell={c} /> : <Empty className="w-px" />

  /* A code block in a row with no end cell runs to the table's edge. */
  const valueAndEnd = (v?: PartCell, e?: PartCell) =>
    !e && v?.type === 'code' ? (
      <Place cell={v} span={2} />
    ) : (
      <>
        <Place cell={v} />
        {end(e)}
      </>
    )

  const columns = [
    ...(c1 ? [{ id: 'open', label: 'Open', className: CHEVRON_HEAD }] : []),
    ...(c2
      ? [{ id: 'open-2', label: 'Open group', className: CHEVRON_HEAD }]
      : []),
    { id: 'label', label: 'Label', width: 'w-44' as const },
    { id: 'value', label: 'Value', width: 'fill' as const },
    { id: 'end', label: 'End', className: 'w-32' },
  ]

  const box = (
    <div
      data-slot="compact-table"
      className="bg-primary border-primary border-0.75 w-full overflow-hidden rounded-md border-solid"
    >
      <AriaTable
        aria-label={label}
        treeColumn={c1 ? 'open' : undefined}
        expandedKeys={open}
        onExpandedChange={(keys) => setOpen(new Set([...keys].map(String)))}
        onRowAction={(key) => {
          const id = String(key)
          if (!opens.has(id)) return
          const next = new Set(open)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          setOpen(next)
        }}
        className="[&_td]:border-primary [&_td]:border-b-0.75 w-full table-fixed border-separate border-spacing-0 text-left [&_tbody_tr:last-child_td]:border-b-0"
      >
        <TableHeader>
          {columns.map((column) => (
            <CellBase
              key={column.id}
              type="header"
              id={column.id}
              label={column.label}
              size="sm"
              width={'width' in column ? column.width : undefined}
              className={cn(
                'className' in column && column.className,
                HIDDEN_HEAD,
              )}
            >
              <span className="sr-only">{column.label}</span>
            </CellBase>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((r) => {
            const groupOpens = (r.rows ?? []).some((s) => s.rows)
            return (
              <AriaRow
                key={r.id}
                id={r.id}
                textValue={textOf(r.cells.name)}
                className={cn('group/row', r.rows && OPENS)}
              >
                {c1 ? (
                  r.rows ? (
                    chevron(textOf(r.cells.name))
                  ) : (
                    <Empty className={CHEVRON_CELL} />
                  )
                ) : null}
                <Place cell={r.cells.name} span={2 + (c2 ? 1 : 0)} />
                {end(r.cells.end)}
                {(r.rows ?? []).map((s, j) => {
                  const k = `${r.id}/${s.id}`
                  const last = j === (r.rows?.length ?? 0) - 1
                  return (
                    <AriaRow
                      key={s.id}
                      id={k}
                      textValue={textOf(s.cells.label)}
                      className={cn(
                        'group/row',
                        s.rows && OPENS,
                        (!last || (s.rows && open.has(k))) && DASHED,
                      )}
                    >
                      <Empty className={CHEVRON_CELL} />
                      {c2 && groupOpens ? (
                        s.rows ? (
                          chevron(textOf(s.cells.label))
                        ) : (
                          <Empty className={CHEVRON_CELL} />
                        )
                      ) : null}
                      {/* Where no row of this group opens, the label takes
                       * the second chevron's room, so it starts under the
                       * first letter of the top row's name. */}
                      <Place
                        cell={s.cells.label}
                        span={c2 && !groupOpens ? 2 : 1}
                      />
                      {valueAndEnd(s.cells.value, s.cells.end)}
                      {s.header ? (
                        <AriaRow
                          key="header"
                          id={`${k}/header`}
                          textValue="Header"
                          className={cn('nested-head', DASHED)}
                        >
                          {Array.from({ length: chevs }, (_, i) => (
                            <Empty key={i} className={CHEVRON_CELL} />
                          ))}
                          <CellBase size="sm" className="text-tertiary h-9 pt-2">
                            {s.header.label ?? null}
                          </CellBase>
                          <CellBase size="sm" className="text-tertiary h-9 pt-2">
                            {s.header.value ?? null}
                          </CellBase>
                          <CellBase
                            size="sm"
                            className="text-tertiary h-9 w-px pt-2 text-right"
                          >
                            {s.header.end ?? null}
                          </CellBase>
                        </AriaRow>
                      ) : null}
                      {(s.rows ?? []).map((t, m) => (
                        <AriaRow
                          key={t.id}
                          id={`${k}/${t.id}`}
                          textValue={textOf(t.cells.label ?? t.cells.value)}
                          className={cn(
                            'group/row',
                            !(last && m === (s.rows?.length ?? 0) - 1) &&
                              DASHED,
                          )}
                        >
                          {Array.from({ length: chevs }, (_, i) => (
                            <Empty key={i} className={CHEVRON_CELL} />
                          ))}
                          <Place cell={t.cells.label} />
                          {valueAndEnd(t.cells.value, t.cells.end)}
                        </AriaRow>
                      ))}
                    </AriaRow>
                  )
                })}
              </AriaRow>
            )
          })}
        </TableBody>
      </AriaTable>
    </div>
  )

  if (hideLabel) return box
  return (
    <div
      role="group"
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4"
    >
      <Heading id={headingId} size="sm" label={label} description={description} />
      {box}
    </div>
  )
}
