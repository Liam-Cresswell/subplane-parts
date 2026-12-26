/**
 * Cell
 * A table's body cell, holding one typed value or a control of its row.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing one value in a table's column, such as words, a person, a status, a count or a time
 * - Use when holding a row's own control in its cell: its one action, or the chevron that opens the row
 *
 * When not to use:
 * - Do not use for showing a table on a page. Use Table.
 */

import * as React from 'react'
import { useDateFormatter } from 'react-aria'
import { Button as AriaButton, Link } from 'react-aria-components'
import { cva } from 'class-variance-authority'

import { AltArrowRightIcon, type GlyphComponent } from '@/assets/icons'
import type { Bounded } from '@/lib/bounded'
import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'
import { withInlineCode, withoutTicks } from '@/lib/inline-code'
import { useIsTruncated } from '@/lib/use-is-truncated'
import { Tooltip } from '@/components/data-display/tooltip'
import {
  CheckboxBase,
  type CheckboxBaseProps,
} from '@/components/inputs/checkbox/bse/checkbox-base'
import { ButtonIcon } from '@/components/actions/button/cmp/button-icon'
import { initialsOf } from '@/lib/initials'
import { Avatar, type AvatarProps } from '@/components/data-display/avatar'
import {
  Icon,
  ICON_LOGOS,
  type IconProps,
} from '@/components/data-display/icon'
import {
  StatusMark,
  type StatusMarkProps,
} from '@/components/data-display/status-mark'
import { Tag, type TagProps } from '@/components/data-display/tag/cmp/tag'
import { TagGroup } from '@/components/data-display/tag/ptn/tag-group'
import {
  CodeBlock,
  type CodeBlockLanguage,
} from '@/components/data-display/code-block'
import {
  CellBase,
  type CellBaseProps,
} from '@/components/data-display/table/bse/cell-base'

function formatTimeAgo(date: Date, now: number): string {
  const seconds = Math.floor((now - date.getTime()) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 14) return `${days}d ago`
  const weeks = Math.floor(days / 7)
  if (weeks < 8) return `${weeks}w ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

function useDateWords() {
  const full = useDateFormatter({ dateStyle: 'full', timeStyle: 'short' })
  /* The clock is read once, when the words are first drawn, so two renders
   * give the same words. */
  const [now] = React.useState(() => Date.now())
  return (date: Date) => ({
    seen: formatTimeAgo(date, now),
    read: full.format(date),
  })
}

const textCellVariants = cva('text-body-md', {
  variants: {
    tone: {
      primary: 'text-primary',
      secondary: 'text-secondary',
    },
    wrap: {
      true: 'wrap-anywhere whitespace-normal',
    },
  },
})

/* `py-3` replaces the room the base puts above and beneath a cell: a line's letters
 * start 12px down, 2px inside their 20px line, and the block's frame is
 * drawn at its own edge, so 12px sets the frame level with them. */
const CODE_CLASS = 'py-3 whitespace-normal'

type CutWordsProps = {
  label: string
  inlineCode?: boolean
  /** Where the words go, as a link that opens in a new tab. */
  href?: string
}

/* React Aria draws a cell's own function only in the hidden copy it reads
 * a table's rows from, where nothing is laid out, so the words are
 * measured here, in what the cell holds. */
function CutWords({ label, inlineCode, href }: CutWordsProps) {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>([label])
  const whole = inlineCode ? withoutTicks(label) : label
  const words = (
    <span ref={ref} className="block min-w-0 truncate">
      {inlineCode ? withInlineCode(label) : label}
    </span>
  )
  return (
    <Tooltip label={isTruncated ? whole : ''}>
      {href ? (
        /* The Tooltip opens from the link itself, the element that takes
         * keyboard focus, so focus opens it. React Aria's Link stops the
         * click at the link, so a row's own click, such as one that opens
         * a drawer, never fires from it. */
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="state-hover:underline flex rounded-sm"
        >
          {words}
          <span className="sr-only">(opens in a new tab)</span>
        </Link>
      ) : (
        words
      )}
    </Tooltip>
  )
}

type TimeWordsProps = {
  date?: Date
}

function TimeWords({ date }: TimeWordsProps) {
  const wordsOf = useDateWords()
  const { seen, read } = date ? wordsOf(date) : { seen: '—', read: 'No date' }
  const words = (
    <>
      <span aria-hidden>{seen}</span>
      <span className="sr-only">{read}</span>
    </>
  )
  return date ? (
    <Tooltip label={read}>
      <time dateTime={date.toISOString()} className="block truncate">
        {words}
      </time>
    </Tooltip>
  ) : (
    words
  )
}

const CHEVRON_BOX = 'inline-flex size-3 shrink-0 items-center justify-center'

type CheckboxCellProps = {
  type: 'checkbox'
  size?: never
  columnLines?: never
  fitsColumn?: never
  /** Whether the row's box is ticked. A row is chosen or not, never
   *  partly. */
  selected: CheckboxBaseProps['selected']
  /** Fires when the box is ticked or cleared. */
  onSelectedChange: CheckboxBaseProps['onSelectedChange']
  /** The box's name, such as "Select Northwind". It shows no words. */
  label: string
} & DisabledProps

type ButtonCellProps = {
  type: 'button'
  /** The action's glyph. */
  icon: GlyphComponent
  /** The action's name, read by a screen reader and shown on hover. */
  label: string
  /** Runs the action. */
  onClick: () => void
}

type TextCellProps = {
  type: 'text'
  /** The cell's words. Words between backticks are drawn as the inline Tag
   *  in the mono font. */
  label: string
  /** The ink of the words: `primary`, the standard ink, or `secondary`,
   *  one step back, for a label beside the words it names. */
  tone?: 'primary' | 'secondary'
  /** Run onto as many lines as it needs, from the top of the row. Off, it
   *  keeps to one line, cut off with the full words on hover. */
  wrap?: boolean
}

type CodeCellProps = {
  type: 'code'
  /** The code, drawn with its line numbers. */
  code: string
  /** Which grammar colours the code; `markdown` draws it plain. */
  language: CodeBlockLanguage
}

type AccordionCellProps = {
  type: 'accordion'
  /** The chevron's name, such as the row's words. It shows no words. */
  label: string
} & DisabledProps

type MonoCellProps = {
  type: 'mono'
  /** A technical identifier, such as a path, an id or a hash, in the mono
   *  font. */
  label: string
}

type LogoCellProps = {
  type: 'logo'
  /** A third-party tool's mark, bordered, by its key in Icon's logo list. */
  logo: NonNullable<IconProps['logo']>
}

type CountCellProps = {
  type: 'count'
  /** A whole number, a ratio such as 3/8, or a numbered position such as
   *  1.1. The column's header names what is counted. */
  count: number | string
}

type OwnerCellProps = {
  type: 'owner'
} & (
  | { label?: never; avatarSrc?: never; avatarInitials?: never }
  | {
      /** The owner's name, beside their avatar. Leave it out where no one
       *  owns it yet, and the cell says "Unassigned". */
      label: string
      /** The owner's photo in the avatar; their initials show without one. */
      avatarSrc?: AvatarProps['src']
      /** The letters the avatar shows without a photo. Left out, they come
       *  from the name. */
      avatarInitials?: AvatarProps['initials']
    }
)

type TagCellProps = {
  type: 'tag'
  /** One to three plain tags, each by its words, in the order given. */
  tags: Bounded<{ label: string }, 1, 3>
}

type TagSwatchCellProps = {
  type: 'tag-swatch'
  /** The values, one per line in the order given, each by its words and,
   *  where it is a colour, its swatch before them. */
  values: Bounded<
    {
      /** The value as words. */
      label: string
      /** The colour shown as a swatch, any CSS colour string. Leave it
       *  out for a value that is no colour. */
      swatch?: string
    },
    1,
    12
  >
}

type StatusTextCellProps = {
  type: 'status-text'
  /** The state, in words. */
  label: string
  /** What the tag's fill says about the state. */
  tone: NonNullable<TagProps['tone']>
}

type StatusMarkCellProps = {
  type: 'status-mark'
  /** Which status mark the cell shows. */
  statusMark: StatusMarkProps['type']
  /** The mark's name, read by a screen reader and shown on hover: the row's
   *  own words name the row, not where it stands. */
  statusMarkLabel: NonNullable<StatusMarkProps['label']>
}

type TimeCellProps = {
  type: 'time'
  /** A past date, shown as the time since ("4d ago"), with the full date
   *  for a screen reader and on hover. Left out, for no date yet, the cell
   *  shows a dash and tells a screen reader there is no date. */
  date?: Date
}

type ExternalLinkCellProps = {
  type: 'external-link'
  /** The link's words. */
  label: string
  /** Where the link goes. It opens in a new tab, which a screen reader is
   *  told. */
  href: string
}

type EmptyCellProps = {
  type: 'empty'
}

type CellKind =
  | CheckboxCellProps
  | MonoCellProps
  | CountCellProps
  | LogoCellProps
  | OwnerCellProps
  | TagCellProps
  | TagSwatchCellProps
  | StatusTextCellProps
  | StatusMarkCellProps
  | TimeCellProps
  | ExternalLinkCellProps
  | ButtonCellProps
  | TextCellProps
  | CodeCellProps
  | AccordionCellProps
  | EmptyCellProps

type CellProps = {
  /** How roomy the cell is: `sm` 16 pixels either side, for the compact
   *  table, or `md` 20. */
  size?: CellBaseProps['size']
  /** The table draws a line between its columns: every cell but the last
   *  of its row carries one down its trailing edge. */
  columnLines?: CellBaseProps['columnLines']
  /** The cell keeps to the width its column's heading sets: a long value
   *  is cut and never widens the column. */
  fitsColumn?: CellBaseProps['fitsColumn']
} & CellKind

function Cell(props: CellProps) {
  const { size = 'md', columnLines, fitsColumn } = props
  let content: React.ReactNode = null
  let cellClassName: string | undefined
  /* A cell's words are one 20px line, 10px down from the row's top. One
   * item that is no line of words sits in a slot of that height, so it
   * stays level with the first line beside it when the row grows. The
   * tag-swatch stack and the code block take no slot: they grow with what
   * they hold, from the row's top. */
  let slotted = false
  switch (props.type) {
    case 'checkbox': {
      const { selected, onSelectedChange, disabled, disabledReason, label } =
        props
      const control = (
        <CheckboxBase
          selected={selected}
          onSelectedChange={onSelectedChange}
          disabled={disabled}
          aria-label={label}
        />
      )
      content = disabled ? (
        /* A disabled box takes no pointer, so its reason opens from the
         * element round it. */
        <Tooltip label={disabledReason}>
          <span className="inline-flex">{control}</span>
        </Tooltip>
      ) : (
        control
      )
      break
    }

    case 'mono': {
      const { label } = props
      content = <CutWords label={label} />
      cellClassName = 'text-label-lg-mono'
      break
    }

    case 'count': {
      const { count } = props
      content = <CutWords label={String(count)} />
      cellClassName = 'tabular-nums'
      break
    }

    case 'logo': {
      const { logo } = props
      content = (
        <Icon type="logo" logo={logo} bordered label={ICON_LOGOS[logo].name} />
      )
      slotted = true
      break
    }

    case 'owner': {
      const { label } = props
      if (label === undefined) {
        content = <CutWords label="Unassigned" />
        cellClassName = 'text-tertiary'
        break
      }
      const { avatarSrc, avatarInitials = initialsOf(label) } = props
      content = (
        <span className="flex min-w-0 items-center gap-2">
          {avatarSrc ? (
            <Avatar
              type="image"
              size="sm"
              src={avatarSrc}
              initials={avatarInitials}
            />
          ) : (
            <Avatar size="sm" initials={avatarInitials} />
          )}
          <CutWords label={label} />
        </span>
      )
      slotted = true
      break
    }

    case 'tag': {
      const { tags } = props
      content = (
        <TagGroup>
          {tags.map((tag, i) => (
            <Tag key={i} label={tag.label} />
          ))}
        </TagGroup>
      )
      slotted = true
      break
    }

    case 'tag-swatch': {
      const { values } = props
      content = (
        <span className="flex flex-col items-start gap-2">
          {values.map((value, i) => (
            <Tag
              key={i}
              type="outline"
              label={value.label}
              swatch={value.swatch}
            />
          ))}
        </span>
      )
      cellClassName = 'whitespace-normal'
      break
    }

    case 'status-text': {
      const { tone, label } = props
      content = <Tag tone={tone} label={label} />
      slotted = true
      break
    }

    case 'status-mark': {
      const { statusMark, statusMarkLabel } = props
      content = <StatusMark type={statusMark} label={statusMarkLabel} />
      slotted = true
      break
    }

    case 'time': {
      const { date } = props
      content = <TimeWords date={date} />
      if (date === undefined) cellClassName = 'text-tertiary'
      break
    }

    case 'external-link': {
      const { href, label } = props
      content = <CutWords label={label} href={href} />
      break
    }

    case 'button': {
      const { icon, label, onClick } = props
      content = (
        <ButtonIcon
          variant="tertiary"
          icon={icon}
          label={label}
          onClick={onClick}
          size="sm"
        />
      )
      slotted = true
      break
    }

    case 'accordion': {
      const { label, disabled, disabledReason } = props
      /* React Aria's table opens the row beneath through the `chevron` slot,
       * and marks the row `data-expanded` while it is open. */
      const button = (
        <AriaButton
          slot="chevron"
          aria-label={label}
          isDisabled={disabled}
          className={cn(
            CHEVRON_BOX,
            'state-disabled:opacity-disabled state-disabled:cursor-not-allowed cursor-pointer rounded-sm',
          )}
        >
          <span
            className={cn(
              CHEVRON_BOX,
              'transition-transform duration-200 group-data-expanded/row:rotate-90',
            )}
          >
            <Icon
              type="icon"
              icon={AltArrowRightIcon}
              size="2xs"
              tone="secondary"
            />
          </span>
        </AriaButton>
      )
      content = (
        <Tooltip label={disabled ? disabledReason : label}>
          {disabled ? (
            /* A disabled button takes no pointer, so its reason opens from
             * the element round it. */
            <span className="inline-flex">{button}</span>
          ) : (
            button
          )}
        </Tooltip>
      )
      cellClassName = 'w-px min-w-0 pr-0'
      slotted = true
      break
    }

    case 'text': {
      const { label, tone = 'primary', wrap } = props
      content = wrap ? (
        withInlineCode(label)
      ) : (
        <CutWords label={label} inlineCode />
      )
      cellClassName = textCellVariants({ tone, wrap })
      break
    }

    case 'code': {
      const { code, language } = props
      /* Copying is left off: the block sits in a row a person reads down,
       * and a copy button in every row would crowd it. */
      content = <CodeBlock code={code} language={language} copyable={false} />
      cellClassName = CODE_CLASS
      break
    }
  }
  if (props.type === 'checkbox')
    return <CellBase type="body-select">{content}</CellBase>
  return (
    <CellBase
      size={size}
      columnLines={columnLines}
      fitsColumn={fitsColumn}
      className={cellClassName}
    >
      {slotted ? (
        <span className="flex h-5 items-center">{content}</span>
      ) : (
        content
      )}
    </CellBase>
  )
}

export {
  Cell,
  type CellProps,
  type TextCellProps,
  type MonoCellProps,
  type CountCellProps,
  type TimeCellProps,
  type OwnerCellProps,
  type TagCellProps,
  type TagSwatchCellProps,
  type StatusTextCellProps,
  type StatusMarkCellProps,
  type LogoCellProps,
  type ExternalLinkCellProps,
  type CodeCellProps,
  type ButtonCellProps,
  type CheckboxCellProps,
  type AccordionCellProps,
  type EmptyCellProps,
}
