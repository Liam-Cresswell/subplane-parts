/**
 * CheckboxBase
 * The shared tick box every checkbox is built on: the box alone, or the box with the words a field puts beside it.
 *
 * Level: base
 *
 * When to use:
 * - Use when building a kind of checkbox, with its box, its tick and its dash
 * - Use when showing the box alone, with no words beside it, in a row or above a column
 *
 * When not to use:
 * - Do not use for asking a person to tick an option on a page. Use CheckboxField.
 */

import type * as React from 'react'
import {
  CheckboxButton,
  CheckboxField as AriaCheckboxField,
} from 'react-aria-components'
import { cva } from 'class-variance-authority'
import { IndeterminateIcon, UnreadIcon } from '@/assets/icons'

import { cn } from '@/lib/utils'
import { CardBase } from '@/components/data-display/cards/bse/card-base'
import { Icon } from '@/components/data-display/icon'

/* Named `group/checkbox`, so an outer group can never light the box. */
const checkboxBoxVariants = cva([
  'border-tertiary bg-primary border-1 inline-flex size-4 shrink-0 items-center justify-center rounded-sm border-solid',
  'group-state-selected/checkbox:bg-brand-strong group-state-selected/checkbox:border-transparent',
  'group-data-indeterminate/checkbox:bg-brand-strong group-data-indeterminate/checkbox:border-transparent',
])

/* The frame stays in the box even when it is empty: an empty inline box
 * sits on the line by its own bottom edge, and without the frame a bare box
 * in a line of text sits 1px higher. */
function CheckboxIndicator() {
  return (
    <span className="inline-flex size-full items-center justify-center">
      {/* The tick hides whenever the dash shows: the inspector can force the
       * selected look onto an indeterminate box, and the two marks would
       * draw on top of each other. */}
      <span className="group-state-selected/checkbox:flex group-data-indeterminate/checkbox:group-state-selected/checkbox:hidden hidden">
        <Icon type="icon" icon={UnreadIcon} size="sm" tone="inverse" />
      </span>
      <span className="hidden group-data-indeterminate/checkbox:flex">
        <Icon type="icon" icon={IndeterminateIcon} size="sm" tone="inverse" />
      </span>
    </span>
  )
}

/* A card's ring and fade sit on the field part round the card: the card is
 * the control, and the press target sits inside its border. */
const typeClasses = {
  default: {
    field: 'inline-flex shrink-0 state-disabled:opacity-disabled',
    target: 'focus-whole inline-flex rounded-sm',
  },
  card: {
    field: 'focus-whole flex w-full rounded-md state-disabled:opacity-disabled',
    target: 'flex w-full select-none',
  },
}

const wordsClasses = {
  field: 'flex w-full',
  target: 'focus-whole flex w-full select-none items-start gap-3',
}

type CheckboxBaseProps = {
  /** `default`: the box, alone or with the words a field gives it beside
   *  it. `card`: a press target that fills a card. */
  type?: keyof typeof typeClasses
  /** Whether the box is ticked. Pair with `onSelectedChange` to drive it.
   *  Inside a CheckboxFieldGroup the group's value decides instead. */
  selected?: boolean
  /** Whether the box starts ticked, when nothing drives it. */
  defaultSelected?: boolean
  /** Shows the dash, for a box that stands for a set only partly ticked.
   *  Leave `selected` off while it shows, so a click ticks the box. */
  indeterminate?: boolean
  /** Called with the new value when a person ticks or clears the box. */
  onSelectedChange?: (selected: boolean) => void
  /** Blocks interaction. */
  disabled?: boolean
  /** What a CheckboxFieldGroup records, and what a form submits, while the box
   *  is ticked. */
  value?: string
  /** The id of text that describes the box, such as a field's
   *  description. */
  'aria-describedby'?: string
} & (
  | {
      /** The words beside the box, or a card's contents, inside the press
       *  target, so a press anywhere on them ticks the box and they name
       *  it. */
      children: React.ReactNode
      /** The checkbox's id — it lands on the checkbox's own input. */
      id?: string
      'aria-label'?: never
      'aria-labelledby'?: never
      slot?: never
    }
  | {
      children?: never
      /** The checkbox's accessible name, spoken only. */
      'aria-label': string
      'aria-labelledby'?: never
      id?: string
      slot?: never
    }
  | {
      children?: never
      /** The id of text already on screen that names the checkbox. */
      'aria-labelledby': string
      'aria-label'?: never
      id?: string
      slot?: never
    }
  | {
      children?: never
      /** The checkbox's id — it lands on the checkbox's own input, so an
       *  outside `<label htmlFor>` names it. */
      id: string
      'aria-label'?: never
      'aria-labelledby'?: never
      slot?: never
    }
  | {
      /** `selection`: the box chooses a row of React Aria's Table, or every
       *  row from its header. The table holds whether it is ticked, and
       *  names it. */
      slot: 'selection'
      selected?: never
      defaultSelected?: never
      indeterminate?: never
      onSelectedChange?: never
      value?: never
      children?: never
      id?: string
      'aria-label'?: never
      'aria-labelledby'?: never
    }
)

function CheckboxBase({
  type = 'default',
  selected,
  defaultSelected,
  indeterminate,
  onSelectedChange,
  disabled,
  value,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  slot,
  children,
}: CheckboxBaseProps) {
  const card = type === 'card'
  const words = !card && children !== undefined
  const { field, target } = words ? wordsClasses : typeClasses[type]
  const box = <_CheckboxBox />
  const button = (
    <CheckboxButton
      className={cn(
        'group/checkbox state-disabled:cursor-not-allowed cursor-pointer',
        target,
      )}
    >
      {words ? (
        <>
          {/* As tall as the words' first line, so the box sits on it. */}
          <span className="group-state-disabled/checkbox:opacity-disabled flex h-4.5 shrink-0 items-center">
            {box}
          </span>
          {children}
        </>
      ) : (
        (children ?? box)
      )}
    </CheckboxButton>
  )
  return (
    <AriaCheckboxField
      data-slot="checkbox"
      isSelected={selected}
      defaultSelected={defaultSelected}
      isIndeterminate={indeterminate}
      onChange={onSelectedChange}
      value={value}
      isDisabled={disabled}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      slot={slot}
      className={field}
    >
      {card ? <CardBase type="selectable">{button}</CardBase> : button}
    </AriaCheckboxField>
  )
}

function _CheckboxBox() {
  return (
    <span className={checkboxBoxVariants()}>
      <CheckboxIndicator />
    </span>
  )
}

export { CheckboxBase, _CheckboxBox, type CheckboxBaseProps }
