/**
 * CellBase
 * The table family's base: the cell box shared by body and header cells.
 *
 * Level: base
 *
 * When to use:
 * - Use when building a kind of table cell, with its row height and the room either side of it
 *
 * When not to use:
 * - Do not use for showing a table on a page. Use Table.
 */

import type * as React from 'react'
import { Cell, Column } from 'react-aria-components'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/* `whitespace-nowrap` so a row keeps one height unless a cell asks to
 * wrap. React Aria gives the
 * cell itself keyboard focus, and a holder that scrolls or pins its header
 * clips a ring drawn outside the cell's edge, so the ring sits inside it.
 * The line under a row is each cell's own: a table that pins its header
 * keeps its borders separate, and a row's border paints nothing there. */
const cellBaseVariants = cva(
  'focus-inside text-label-lg border-primary border-b-0.75 whitespace-nowrap',
  {
    variants: {
      size: {
        sm: 'px-4',
        md: 'px-5',
      },
      type: {
        /* A 20px line of words sits 10px down from the row's top, and stays
         * there when a neighbour that wraps makes the row taller. 8px sits
         * under it, not 10: the row's own line is drawn inside its 40px, so
         * 10 would push a row of one line past that height. */
        body: 'text-primary h-10 overflow-hidden pt-2.5 pb-2 align-top',
        /* The heading stays opaque, because a pinned header row has to
         * blank the rows sliding under it. */
        header: 'bg-primary text-tertiary h-9 text-left',
        'body-select': 'h-10 pt-2.5 pb-2 align-top',
        'header-select': 'bg-primary h-9 w-10 min-w-10',
      },
      /* The last cell of a row draws no line: the table's edge follows
       * it. */
      columnLines: {
        true: 'not-last:border-r-0.75',
      },
      /* An automatic table layout makes a column as wide as its widest
       * cell. A cell that may be no wider than nothing adds nothing to
       * that, so the column keeps the width its heading and the table
       * give it, and the cell fills it. */
      fitsColumn: {
        true: 'max-w-0',
      },
    },
  },
)

/* An automatic table layout never makes a column narrower than its
 * heading's words, and shrinks a width it is only asked for when the table
 * is crowded, so a width class is also the column's least width. `fill`
 * asks for nothing: the column shares the width the others leave. Spare
 * width goes to the `fill` columns alone; where a table as wide as its box
 * has none, the browser spreads it over the fixed ones. */
const widthClasses = {
  fill: '',
  'w-44': 'w-44 min-w-44',
  'w-56': 'w-56 min-w-56',
  'w-60': 'w-60 min-w-60',
  'w-80': 'w-80 min-w-80',
}

type CellBaseProps = {
  /** What the cell holds: content, the control a row is chosen by, or
   *  `null` for an empty cell that keeps its column's place in the row. */
  children: React.ReactNode
  /** Layout classes from the table family's own components, such as the
   *  compact table's chevron column. */
  className?: string
  /** The table draws a line between its columns: every cell but the last
   *  of its row carries one down its trailing edge. One fact for the whole
   *  table, handed alike to each of its cells. */
  columnLines?: boolean
} & (
  | {
      /** Which version the cell is: a row's cell, 40px tall. */
      type?: 'body'
      /** How roomy the cell is: `sm` 16px either side, for the compact
       *  table, or `md` 20px. */
      size?: NonNullable<VariantProps<typeof cellBaseVariants>['size']>
      /** How many columns the cell spans. */
      colSpan?: number
      /** The cell keeps to the width its column's heading sets: a long
       *  value is cut and never widens the column. Off, the column grows
       *  to fit what the cell holds. */
      fitsColumn?: boolean
      id?: never
      label?: never
      rowHeader?: never
      sortable?: never
      width?: never
    }
  | {
      /** A row's cell that holds the control the row is chosen by, with no
       *  room either side of it. */
      type: 'body-select'
      size?: never
      colSpan?: never
      fitsColumn?: never
      id?: never
      label?: never
      rowHeader?: never
      sortable?: never
      width?: never
    }
  | {
      /** A column's heading, 36px tall. */
      type: 'header'
      /** How roomy the heading is, matching the cells under it. */
      size?: NonNullable<VariantProps<typeof cellBaseVariants>['size']>
      /** Which column this is: what sorting reports. */
      id: string
      /** The column's name, which a screen reader hears when the rows are
       *  sorted by it. */
      label: string
      /** The column names each row, so a screen reader reads a row by it. */
      rowHeader?: boolean
      /** Pressing the heading sorts the rows by this column. */
      sortable?: boolean
      /** How wide the column is: `fill` shares the width the others leave,
       *  a width class fixes it. */
      width?: keyof typeof widthClasses
      colSpan?: never
      fitsColumn?: never
    }
  | {
      /** The choosing column's heading, 40px wide, holding the box that
       *  chooses every row or the column's hidden name. */
      type: 'header-select'
      /** Which column this is. */
      id: string
      label?: never
      size?: never
      colSpan?: never
      fitsColumn?: never
      rowHeader?: never
      sortable?: never
      width?: never
    }
)

function CellBase(props: CellBaseProps) {
  const { children, className, columnLines } = props
  /* The control is centred by a flex box inside the cell, never by the
   * cell: a cell laid out as a flex box stops being a table cell, and
   * loses its meaning for a screen reader in some browsers. The box is as
   * tall as a line of words, so the control sits level with the first
   * line beside it. */
  const centred = (
    <span className="flex h-5 items-center justify-center">{children}</span>
  )
  switch (props.type) {
    case 'body-select': {
      const { type } = props
      return (
        <Cell
          className={cn(cellBaseVariants({ type, columnLines }), className)}
        >
          {centred}
        </Cell>
      )
    }
    case 'header-select': {
      const { type, id } = props
      return (
        <Column
          id={id}
          className={cn(cellBaseVariants({ type, columnLines }), className)}
        >
          {centred}
        </Column>
      )
    }
    case 'header': {
      const {
        type,
        size = 'md',
        id,
        label,
        rowHeader,
        sortable,
        width = 'fill',
      } = props
      return (
        <Column
          id={id}
          textValue={label}
          isRowHeader={rowHeader}
          allowsSorting={sortable}
          className={cn(
            cellBaseVariants({ type, size, columnLines }),
            widthClasses[width],
            'group/column',
            sortable && 'state-hover:overlay-hover cursor-pointer',
            className,
          )}
        >
          {children}
        </Column>
      )
    }
    default: {
      const { type = 'body', size = 'md', colSpan, fitsColumn } = props
      return (
        <Cell
          colSpan={colSpan}
          className={cn(
            cellBaseVariants({ type, size, columnLines, fitsColumn }),
            className,
          )}
        >
          {children}
        </Cell>
      )
    }
  }
}

export { CellBase, type CellBaseProps }
