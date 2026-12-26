/**
 * TableCompact
 * A boxed table of standards, each a row that opens to the rows nested beneath it.
 *
 * Level: pattern
 *
 * When to use:
 * - Use when a panel lists standards with their status, each opening in
 *   place to its description, its tags and its groups of lines
 * - Use when a group beneath a standard opens in turn to numbered lines or
 *   blocks of code
 * - Use when each table needs its own heading and a sentence under it, such
 *   as a rule above its standards
 *
 * When not to use:
 * - Do not use for records compared column by column, sorted or selected.
 *   Use Table.
 * - Do not use for boxed rows with a description under each label. Use
 *   CardRowGroup.
 * - Do not use for sections of text that open under their headings on a
 *   page. Use Accordion.
 */

import * as React from 'react'
import {
  Row as AriaRow,
  Table as AriaTable,
  TableBody,
  TableHeader,
} from 'react-aria-components'

import type { Bounded } from '@/lib/bounded'
import type { DisabledProps } from '@/lib/disabled-props'
import { withInlineCode, withoutTicks } from '@/lib/inline-code'
import { useIsTruncated } from '@/lib/use-is-truncated'
import { cn } from '@/lib/utils'
import type { CodeBlockLanguage } from '@/components/data-display/code-block'
import { Heading } from '@/components/data-display/heading'
import type { StatusMarkProps } from '@/components/data-display/status-mark'
import { Tooltip } from '@/components/data-display/tooltip'
import { CellBase } from '@/components/data-display/table/bse/cell-base'
import { Cell } from '@/components/data-display/table/cmp/cell'

type OpenProps = {
  /** Whether the rows beneath it show. Leave it out and the row keeps its
   *  own. */
  open?: boolean
  /** Whether a row that keeps its own open state starts open. */
  defaultOpen?: boolean
  /** Fires when the row opens or closes. */
  onOpenChange?: (open: boolean) => void
} & DisabledProps

type OpensNothing = {
  open?: never
  defaultOpen?: never
  onOpenChange?: never
  disabled?: never
  disabledReason?: never
}

/* The row's name names the standard, never where it stands, so a status
 * mark always comes with the words a screen reader reads for it. */
type StandardRowStatusMark =
  | { statusMark?: never; statusMarkLabel?: never }
  | {
      /** The mark at the row's end, saying where the standard stands. */
      statusMark: StatusMarkProps['type']
      /** The words a screen reader reads for the mark, such as "Passed". */
      statusMarkLabel: string
    }

type StandardRowProps = {
  /** Which row this is: a standard, at the top level, which opens. */
  type?: 'standard'
  /** The row's name, in the primary ink. Words between backticks are drawn
   *  as the inline Tag. */
  label: string
  text?: never
  tags?: never
  description?: never
  code?: never
  language?: never
} & StandardRowStatusMark &
  OpenProps

type DescriptionRowProps = {
  /** Which row this is: one fact, a level in. */
  type: 'description'
  /** The row's name, in the secondary ink, in the label column. */
  label: string
  /** The body copy beside the label, in the primary ink, run onto as many
   *  lines as it needs. */
  text: string
  statusMark?: never
  statusMarkLabel?: never
  tags?: never
  description?: never
  code?: never
  language?: never
} & OpensNothing

type TagsRowProps = {
  /** Which row this is: a row of tags, a level in. */
  type: 'tags'
  /** The row's name, in the secondary ink, in the label column. */
  label: string
  /** The words beside the label, in order, each drawn as the inline Tag:
   *  one to three. */
  tags: Bounded<string, 1, 3>
  statusMark?: never
  statusMarkLabel?: never
  text?: never
  description?: never
  code?: never
  language?: never
} & OpensNothing

type GroupRowProps = {
  /** Which row this is: a group, a level in, which opens. */
  type: 'group'
  /** The group's name, in the secondary ink, in the label column. */
  label: string
  /** The sentence shown with the label, such as how many lines the group
   *  holds, in the primary ink. It stays while the group is open. */
  description: string
  statusMark?: never
  statusMarkLabel?: never
  text?: never
  tags?: never
  code?: never
  language?: never
} & OpenProps

type NumberedRowProps = {
  /** Which row this is: one numbered line, two levels in. */
  type: 'numbered'
  /** The line's words, in the primary ink, run onto as many lines as they
   *  need. The table counts the number before them from the row's place
   *  in its group. */
  text: string
  label?: never
  statusMark?: never
  statusMarkLabel?: never
  tags?: never
  description?: never
  code?: never
  language?: never
} & OpensNothing

type CodeRowProps = {
  /** Which row this is: one block of code, two levels in. */
  type: 'code'
  /** The block of code, in the text column. */
  code: string
  /** Which grammar colours the code. */
  language: CodeBlockLanguage
  label?: never
  statusMark?: never
  statusMarkLabel?: never
  text?: never
  tags?: never
  description?: never
} & OpensNothing

type Keyed = {
  /** Which row this is. Never shown. */
  id: string
}

/** A row under a group: one numbered line, or one block of code. */
type TableCompactLineRow = Keyed & (NumberedRowProps | CodeRowProps)

/** A group under a standard: it opens to its own lines, one or more. */
type TableCompactGroupRow = Keyed &
  GroupRowProps & {
    /** The rows beneath the group, shown while it is open. The table
     *  numbers its numbered rows from their place among them. */
    rows: Bounded<TableCompactLineRow, 1>
  }

/** A row under a standard: a description, a row of tags, or a group. */
type TableCompactNestedRow =
  (Keyed & (DescriptionRowProps | TagsRowProps)) | TableCompactGroupRow

/** One row of the table: a standard, which opens to the rows nested
 *  beneath it. */
type TableCompactRow = Keyed &
  StandardRowProps & {
    /** The rows beneath the standard, shown while it is open. */
    rows: Bounded<TableCompactNestedRow, 1>
  }

type TableCompactHeading =
  | { label?: never; description?: never }
  | {
      /** The table's heading, above its box. Leave it out for none. */
      label: string
      /** A sentence under the heading. */
      description?: string
    }

type TableCompactProps = TableCompactHeading & {
  /** The standards, in order: one or more. */
  rows: Bounded<TableCompactRow, 1>
}

/* The five columns every row places, empty or not, so they line up under
 * every row: a standard's chevron, a group's chevron, the label, the text,
 * and the status mark at the end. */
const COLUMNS = [
  { id: 'opens', label: 'Open' },
  { id: 'opens-group', label: 'Open group' },
  { id: 'label', label: 'Name' },
  { id: 'text', label: 'Detail' },
  { id: 'status', label: 'Status' },
]

/* A chevron's column hugs its button with no room after it; `max-w-0`
 * beside `w-full` lets a standard's name take the room the others leave
 * and cut its words there, and its floor makes a crowded table scroll
 * sideways before the name is crushed to a few letters. */
const CHEVRON_CELL = 'w-px min-w-0 pr-0'
const TEXT_CELL = 'w-full max-w-0 min-w-24'

/* The row's own line, dashed, drawn by its cells since a row's border
 * paints nothing under separate borders. */
const DASHED = '[&>td]:border-dashed'

const OPENS = 'state-hover:overlay-hover cursor-pointer'

function EmptyChevron() {
  return (
    <CellBase size="sm" className={CHEVRON_CELL}>
      {null}
    </CellBase>
  )
}

function EmptyStatus() {
  return <Cell type="empty" size="sm" />
}

type StandardNameProps = {
  label: string
}

function StandardName({ label }: StandardNameProps) {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>([label])
  return (
    <Tooltip label={isTruncated ? withoutTicks(label) : ''}>
      <span ref={ref} className="block min-w-0 truncate">
        {withInlineCode(label)}
      </span>
    </Tooltip>
  )
}

/* The cells of one row, by its kind. A standard's name covers the second
 * chevron, the label and the text columns, so the rows beneath it line up
 * under its name. */
function cellsOf(
  row: TableCompactRow | TableCompactNestedRow | TableCompactLineRow,
  number: number,
) {
  const chevron = (label: string, held: DisabledProps) => (
    <Cell type="accordion" size="sm" label={withoutTicks(label)} {...held} />
  )
  const held = (props: OpenProps | OpensNothing): DisabledProps =>
    props.disabled
      ? { disabled: true, disabledReason: props.disabledReason }
      : { disabled: false }
  switch (row.type) {
    case undefined:
    case 'standard':
      return (
        <>
          {chevron(row.label, held(row))}
          <CellBase size="sm" colSpan={3} className={TEXT_CELL}>
            <StandardName label={row.label} />
          </CellBase>
          {row.statusMark !== undefined ? (
            <Cell
              type="status-mark"
              size="sm"
              statusMark={row.statusMark}
              statusMarkLabel={row.statusMarkLabel}
            />
          ) : (
            <EmptyStatus />
          )}
        </>
      )
    case 'group':
      return (
        <>
          <EmptyChevron />
          {chevron(row.label, held(row))}
          <Cell type="text" size="sm" label={row.label} tone="secondary" />
          <Cell type="text" size="sm" label={row.description} />
          <EmptyStatus />
        </>
      )
    case 'description':
      return (
        <>
          <EmptyChevron />
          <EmptyChevron />
          <Cell type="text" size="sm" label={row.label} tone="secondary" />
          <Cell type="text" size="sm" label={row.text} wrap />
          <EmptyStatus />
        </>
      )
    case 'tags':
      return (
        <>
          <EmptyChevron />
          <EmptyChevron />
          <Cell type="text" size="sm" label={row.label} tone="secondary" />
          {/* Backticks make the text cell draw each word as the inline Tag. */}
          <Cell
            type="text"
            size="sm"
            label={row.tags.map((tag) => `\`${tag}\``).join(' ')}
          />
          <EmptyStatus />
        </>
      )
    case 'numbered':
      return (
        <>
          <EmptyChevron />
          <EmptyChevron />
          <Cell type="text" size="sm" label={`\`${number}\``} />
          <Cell type="text" size="sm" label={row.text} wrap />
          <EmptyStatus />
        </>
      )
    case 'code':
      return (
        <>
          <EmptyChevron />
          <EmptyChevron />
          <Cell type="empty" size="sm" />
          <Cell type="code" size="sm" code={row.code} language={row.language} />
          <EmptyStatus />
        </>
      )
  }
}

type Opening = TableCompactRow | TableCompactGroupRow

function TableCompact({ label, description, rows }: TableCompactProps) {
  const headingId = React.useId()
  const opening = new Map<string, Opening>(
    rows.flatMap((row) => [
      [row.id, row] as const,
      ...row.rows.flatMap((child) =>
        'rows' in child ? [[`${row.id}/${child.id}`, child] as const] : [],
      ),
    ]),
  )
  /* Rows that keep their own open state start from `defaultOpen`; a row the
   * page drives by `open` follows it. */
  const [own, setOwn] = React.useState(
    () =>
      new Set(
        [...opening].flatMap(([key, row]) => (row.defaultOpen ? [key] : [])),
      ),
  )
  const expanded = new Set(
    [...opening].flatMap(([key, row]) =>
      (row.open ?? own.has(key)) ? [key] : [],
    ),
  )
  const setExpanded = (next: Set<string>) => {
    for (const [key, row] of opening)
      if (next.has(key) !== expanded.has(key)) row.onOpenChange?.(next.has(key))
    setOwn(next)
  }

  const drawLines = (
    lines: readonly TableCompactLineRow[],
    key: string,
    lastGroup: boolean,
  ) => {
    let count = 0
    return lines.map((line, k) => {
      const number = line.type === 'numbered' ? (count += 1) : 0
      return (
        <AriaRow
          key={line.id}
          id={`${key}/${line.id}`}
          textValue={line.type === 'numbered' ? line.text : 'Code'}
          className={cn(!(lastGroup && k === lines.length - 1) && DASHED)}
        >
          {cellsOf(line, number)}
        </AriaRow>
      )
    })
  }

  const box = (
    <div
      data-slot="table-compact"
      className="bg-primary border-primary border-0.75 w-full overflow-hidden rounded-md border-solid"
    >
      <AriaTable
        aria-label={label ?? 'Standards'}
        treeColumn="opens"
        expandedKeys={expanded}
        onExpandedChange={(keys) => setExpanded(new Set([...keys].map(String)))}
        onRowAction={(key) => {
          const id = String(key)
          const row = opening.get(id)
          if (!row || row.disabled) return
          const next = new Set(expanded)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          setExpanded(next)
        }}
        /* The frame draws the bottom edge, so the last row drops the
         * line it draws under itself. */
        className="[&_td]:border-primary [&_td]:border-b-0.75 w-full border-separate border-spacing-0 text-left [&_tbody_tr:last-child_td]:border-b-0"
      >
        {/* The columns are named for a screen reader; the boxed rows show
         * no heading row. */}
        <TableHeader className="sr-only">
          {COLUMNS.map((column) => (
            <CellBase
              key={column.id}
              type="header"
              id={column.id}
              label={column.label}
              size="sm"
            >
              <span className="sr-only">{column.label}</span>
            </CellBase>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <AriaRow
              key={row.id}
              id={row.id}
              textValue={withoutTicks(row.label)}
              className={cn('group/row', OPENS)}
            >
              {cellsOf(row, 0)}
              {row.rows.map((child, index) => {
                const last = index === row.rows.length - 1
                const key = `${row.id}/${child.id}`
                return (
                  <AriaRow
                    key={child.id}
                    id={key}
                    textValue={child.label}
                    className={cn(
                      'group/row',
                      'rows' in child && OPENS,
                      (!last || ('rows' in child && expanded.has(key))) &&
                        DASHED,
                    )}
                  >
                    {cellsOf(child, 0)}
                    {'rows' in child ? drawLines(child.rows, key, last) : null}
                  </AriaRow>
                )
              })}
            </AriaRow>
          ))}
        </TableBody>
      </AriaTable>
    </div>
  )

  return (
    <div
      role={label !== undefined ? 'group' : undefined}
      aria-labelledby={label !== undefined ? headingId : undefined}
      className="flex w-full flex-col gap-4"
    >
      {label !== undefined ? (
        <Heading
          id={headingId}
          size="sm"
          label={label}
          description={description}
        />
      ) : null}
      {box}
    </div>
  )
}

export {
  TableCompact,
  type TableCompactProps,
  type TableCompactRow,
  type TableCompactNestedRow,
  type TableCompactGroupRow,
  type TableCompactLineRow,
}
