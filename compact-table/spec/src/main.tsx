/**
 * Spec page tables
 * Places the spec page's tables: the example of each kind of row, the
 * four layouts and the list of cell types.
 *
 * Level: page
 *
 * When to use:
 * - Use as worked examples of the props: each table's rows are written
 *   out in full below
 *
 * When not to use:
 * - Do not ship it. It mounts the prototype into the spec page.
 */

import * as React from 'react'
import { createRoot } from 'react-dom/client'
import {
  Row as AriaRow,
  Table as AriaTable,
  TableBody,
  TableHeader,
} from 'react-aria-components'

import { AltArrowRightIcon } from '@/assets/icons'
import { Button } from '@/components/actions/button/cmp/button'
import { CellBase } from '@/components/data-display/table/bse/cell-base'
import { Cell } from '@/components/data-display/table/cmp/cell'
import {
  CompactTable,
  type CompactTableProps,
  type PartCell,
} from './compact-table'
import './entry.css'

const txt = (label: string, more: { wrap?: boolean } = {}): PartCell => ({
  type: 'text',
  label,
  ...more,
})
const lab = (label: string): PartCell => ({
  type: 'text',
  label,
  tone: 'secondary',
})
const body = (label: string) => txt(label, { wrap: true })
const code = (c: string, language: 'ts' | 'html' | 'css'): PartCell => ({
  type: 'code',
  code: c,
  language,
})
const mark = (
  statusMark: 'complete' | 'attention',
  statusMarkLabel: string,
): PartCell => ({ type: 'status-mark', statusMark, statusMarkLabel })
const link = (label: string): PartCell => ({
  type: 'button-link',
  label,
  href: '#table',
})

const kinds: CompactTableProps = {
  label: 'One of each kind',
  description:
    'A first-level row, open to a second-level row, open to a third-level row under its header.',
  rows: [
    {
      id: 'first',
      defaultOpen: true,
      cells: { name: txt('First level'), end: mark('complete', 'Passed') },
      rows: [
        {
          id: 'second',
          defaultOpen: true,
          cells: { label: lab('Second level'), value: txt('Value') },
          header: { label: 'Header', value: 'Header' },
          rows: [
            {
              id: 'third',
              cells: {
                label: txt('Third level'),
                value: txt('Value'),
                end: link('Link'),
              },
            },
          ],
        },
      ],
    },
  ],
}

const examples: { h: string; p: string; props: CompactTableProps }[] = [
  {
    h: 'Plain rows',
    p: 'Top rows that do not open, so no chevron column is placed. Hover over Focus order to see its button link.',
    props: {
      hideLabel: true,
      label: 'Plain',
      rows: [
        {
          id: 'a',
          cells: { name: txt('Colour contrast'), end: mark('complete', 'Passed') },
        },
        { id: 'b', cells: { name: txt('Focus order'), end: link('See order') } },
        { id: 'c', cells: { name: txt('Labels on every field') } },
      ],
    },
  },
  {
    h: 'A top row opens to label and value rows',
    p: 'It starts closed. Open Labels on every field to see its second-level rows, each a label cell and a value cell: words, tags or a code block.',
    props: {
      hideLabel: true,
      label: 'Opens once',
      rows: [
        {
          id: 'a',
          cells: { name: txt('Labels on every field') },
          rows: [
            {
              id: '1',
              cells: {
                label: lab('Description'),
                value: body('Every field has a label a screen reader reads.'),
              },
            },
            {
              id: '2',
              cells: { label: lab('Tags'), value: txt('`forms` `accessibility`') },
            },
            {
              id: '3',
              cells: {
                label: lab('Example'),
                value: code(
                  '<label for="email">Email</label>\n<input id="email" type="email">',
                  'html',
                ),
              },
            },
          ],
        },
      ],
    },
  },
  {
    h: 'A second-level row opens to third-level rows',
    p: 'It starts closed. Open Checkout, then Issues, to see the third-level rows under their header. The header is optional, and a top row never has one.',
    props: {
      hideLabel: true,
      label: 'With header',
      rows: [
        {
          id: 'a',
          cells: { name: txt('Checkout') },
          rows: [
            {
              id: '1',
              cells: { label: lab('Issues'), value: txt('2 to fix') },
              header: { label: 'Screen', value: 'Issue' },
              rows: [
                {
                  id: 'x',
                  cells: {
                    label: txt('Card form'),
                    value: body('The card field has no visible label'),
                  },
                },
                {
                  id: 'y',
                  cells: {
                    label: txt('Confirm'),
                    value: body('The error is shown by colour alone'),
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    h: 'Any mix',
    p: 'A plain top row, a top row that opens, and second-level rows that open and do not, in one table.',
    props: {
      hideLabel: true,
      label: 'Mixed',
      rows: [
        {
          id: 'a',
          cells: { name: txt('Release notes'), end: mark('complete', 'Passed') },
        },
        {
          id: 'b',
          defaultOpen: true,
          cells: {
            name: txt('Theme tokens'),
            end: mark('attention', 'Needs a look'),
          },
          rows: [
            {
              id: '2',
              cells: {
                label: lab('Example'),
                value: code('--color-surface: #fff;\n--color-line: #ececec;', 'css'),
              },
            },
            {
              id: '3',
              defaultOpen: true,
              cells: { label: lab('Used in'), value: txt('2 files') },
              header: { label: 'File', value: 'Line' },
              rows: [
                {
                  id: 'x',
                  cells: {
                    label: txt('`card.vue`'),
                    value: txt('`12`'),
                    end: link('Open file'),
                  },
                },
                {
                  id: 'y',
                  cells: {
                    label: txt('`drawer.vue`'),
                    value: txt('`40`'),
                    end: link('Open file'),
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  },
]

function Examples() {
  return (
    <div className="spec-examples">
      {examples.map((e) => (
        <div key={e.h} className="ex">
          <h3>{e.h}</h3>
          <p>{e.p}</p>
          <div className="scroll">
            <CompactTable {...e.props} />
          </div>
        </div>
      ))}
    </div>
  )
}

const gallery: [string, PartCell][] = [
  ['text', txt('Words, with `inline tags`')],
  ['text, secondary', lab('A label beside the words it names')],
  ['status-mark', mark('complete', 'Passed')],
  ['code', code('const open = ref(false)', 'ts')],
  ['button-link', link('See order')],
]

/* The gallery shows the button link without the row's hover. */
function LinkButton({ label }: { label: string }) {
  return (
    <CellBase size="sm">
      <span className="inline-flex h-5 items-center">
        <Button
          variant="tertiary"
          size="sm"
          label={label}
          trailingIcon={AltArrowRightIcon}
          onClick={() => {}}
        />
      </span>
    </CellBase>
  )
}

function Gallery() {
  return (
    <div className="gallery bg-primary border-primary border-0.75 w-full overflow-hidden rounded-md border-solid">
      <AriaTable
        aria-label="Cell types"
        className="[&_td]:border-primary [&_td]:border-b-0.75 w-full border-separate border-spacing-0 text-left [&_tbody_tr:last-child_td]:border-b-0"
      >
        <TableHeader>
          <CellBase type="header" id="type" label="Type" size="sm" width="w-44" className="h-0 border-b-0 py-0">
            <span className="sr-only">Type</span>
          </CellBase>
          <CellBase type="header" id="cell" label="Cell" size="sm" className="h-0 border-b-0 py-0">
            <span className="sr-only">Cell</span>
          </CellBase>
        </TableHeader>
        <TableBody>
          {gallery.map(([name, c]) => (
            <AriaRow key={name} id={name} textValue={name} className="group/row">
              <Cell type="mono" size="sm" label={name} />
              {c.type === 'button-link' ? (
                <LinkButton label={c.label} />
              ) : (
                <Cell {...c} size="sm" />
              )}
            </AriaRow>
          ))}
        </TableBody>
      </AriaTable>
    </div>
  )
}

const mount = (id: string, node: React.ReactNode) => {
  const el = document.getElementById(id)
  if (el) createRoot(el).render(<React.StrictMode>{node}</React.StrictMode>)
}
mount('kinds', <CompactTable {...kinds} />)
mount('examples', <Examples />)
mount('gallery', <Gallery />)
