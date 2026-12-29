/**
 * SearchField
 * An unlabelled search box for keywords, where TextField is a labelled form field.
 *
 * Level: component
 *
 * When to use:
 * - Filtering a visible list or table by keyword
 * - Searching within a dataset or collection
 *
 * When not to use:
 * - General form data entry — use TextField instead
 * - Multi-line or long-form content — use TextAreaField instead
 * - Selecting from a predefined list — use SelectField instead
 * - Selecting multiple options — use MultiSelectField instead
 * - Free-text with suggestions that resolve to selections — use ComboboxField instead
 * - Passwords — use PasswordField instead
 * - Values with a fixed prefix or suffix — use AffixField instead
 */

import * as React from 'react'
import {
  Button as AriaButton,
  Group,
  Input as AriaInput,
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
} from 'react-aria-components'
import {
  CloseIcon,
  MinimalisticMagnifierIcon as SearchIcon,
} from '@/assets/icons'

import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'
import { Icon } from '@/components/data-display/icon'
import { Kbd } from '@/components/data-display/kbd'
import { fieldBoxVariants } from '@/components/inputs/fields/bse/field-base'
import { Tooltip } from '@/components/data-display/tooltip'

/* The inline look's box, the row at the head of a floating panel that
 * filters its own list. The box owns its 16px of horizontal padding and the
 * rule that caps the list (border-primary, not tertiary — panel rules wear
 * the primary rung: on the lifted overlay, a tertiary rule reads as a bright
 * bar). Its geometry is the panel's: a panel's list is `p-1` (4px) and a
 * dropdown row `px-3` (12px), so row content starts at 16px, exactly this
 * padding; the 14px glyph sits on the rows' 14px icon column, and the row
 * inside the box takes `gap-3`, a dropdown row's own gap, so the text lands
 * on their labels. The input fills the row; the clear button sits at its
 * end. */
const INLINE_ROW_CLASSES =
  'flex items-center px-4 border-b-0.75 border-solid border-primary state-disabled:opacity-disabled'

/* The inline look's input: no chrome (no border, shadow, or fill) so the
 * host frames it — a floating panel's search row — and ringless by contract,
 * since the host panel frames it and the caret marks focus. It runs a touch
 * taller at h-9 (36px) so wrappers can slot it in without adding vertical
 * padding, and has no side padding: the row owns it. The native search
 * cancel button is hidden: the search draws its own clear button. */
const INLINE_INPUT_CLASSES = [
  'h-9',
  'text-body-sm text-primary placeholder:text-tertiary',
  'outline-none',
  '[&::-webkit-search-cancel-button]:hidden',
  'state-disabled:cursor-not-allowed',
]

/* The outline look's input, inside the field's box: no chrome and no
 * padding of its own, since the box round it carries the border, the fill,
 * the height and the side padding. The native search cancel button is
 * hidden: the search draws its own clear button. */
const OUTLINE_INPUT_CLASSES = [
  'text-primary placeholder:text-tertiary',
  '[&::-webkit-search-cancel-button]:hidden',
  'state-disabled:cursor-not-allowed',
]

/* The clear button hides while there is no text (the root's data-empty) and
 * while the field cannot be typed in, when React Aria disables it. */
const CLEAR_HIDDEN_CLASSES =
  'group-data-empty/search:hidden state-disabled:hidden'

/* What each look sets on the one tree both draw: the box (React Aria's
 * Group), the row inside it (the wordless label), the input, the clear
 * button and the search glyph's size. The outline box is FieldBase's group
 * box (the border, the fill and the height), its gap and side padding
 * handed to the row; while the clear button shows, the row gives up its
 * right padding and the button carries it, so the button is pressed right
 * to the field's edge. The inline box holds its padding itself, so its row
 * and button take none. The glyph is 12px in the outline look, the size of
 * the 12px text beside it, and 14px inline, the panel rows' icon size. */
const typeParts = {
  outline: {
    box: cn(fieldBoxVariants({ control: 'group' }), 'gap-0 px-0'),
    row: 'gap-2 px-2.5',
    input: OUTLINE_INPUT_CLASSES,
    clear: 'pr-2.5',
    glyph: '2xs',
  },
  inline: {
    box: INLINE_ROW_CLASSES,
    row: 'gap-3',
    input: INLINE_INPUT_CLASSES,
    clear: '',
    glyph: 'xs',
  },
} as const

type SearchFieldProps = Omit<
  AriaSearchFieldProps,
  | 'children'
  | 'className'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'isDisabled'
  | 'isReadOnly'
  | 'isRequired'
  | 'isInvalid'
  | 'type'
> &
  DisabledProps & {
    /** The input, for a caller that focuses it. */
    ref?: React.Ref<HTMLInputElement>
    /** Which chrome the field wears: `outline` (default) or `inline`. */
    type?: keyof typeof typeParts
    /** The text. Leave undefined to let the search hold its own from
     *  `defaultValue`. */
    value?: string
    /** The first text when the search holds its own. */
    defaultValue?: string
    /** Fires with the text as it changes, cleared included. */
    onValueChange?: (value: string) => void
    /** The text cannot be typed or cleared. */
    readOnly?: boolean
    /** Shown in the empty search, and its accessible name unless
     *  `aria-label` gives another. */
    placeholder: string
    /** The keyboard shortcut that reaches this search, one key a string,
     *  shown as a row of Kbd caps on the trailing edge, such as
     *  `['⌘', 'K']`. Hidden while the field is disabled. Omit when
     *  nothing is bound. */
    shortcut?: string[]
    /** Root className — the root is the element a parent lays out. */
    className?: string
  }

/* The web's names outside, React Aria's inside. React Aria's SearchField owns
 * the text, Escape and the clear button's wiring (a Button inside is the
 * clear button, named "Clear search" and kept out of the Tab order).
 * group/search: the parts read the root's data-empty, which React Aria
 * stamps while there is no text. */
function SearchField({
  ref,
  type = 'outline',
  value,
  defaultValue,
  onValueChange,
  readOnly,
  placeholder,
  'aria-label': ariaLabel,
  className,
  disabled,
  disabledReason,
  shortcut,
  ...props
}: SearchFieldProps) {
  /* The cap and the clear button share the trailing corner, so they
   * take turns: the shortcut is how you get IN, and once there is a
   * value you are already in — the corner belongs to clearing. The
   * value half is read from the root's data-empty below. */

  /* Both looks draw one tree, as React Spectrum 2's SearchField does. React
   * Aria's SearchField is the root; React Aria's Group inside it is the
   * box, as the sibling fields' boxes are, so the box's hover reads the
   * hover the Group marks; and the box holds a wordless label, the row, so
   * a press on the glyph, the padding or the shortcut lands in the input.
   * The glyph, the input, the shortcut and the clear button are the row's
   * flex children, each taking its own room, with nothing placed on top of
   * the input; the input fills the room the others leave. The clear button
   * stretches to the row's height, so it is pressed over the field's full
   * height, not its glyph alone. The look picks only classes and the
   * glyph's size, from typeParts. */
  /* Disabled, React Aria's field disables the input and takes it out of the
   * Tab order, and tells the Group inside it so through its context: the
   * box fades. */
  const { box, row, input, clear, glyph } = typeParts[type]
  const field = (rootClassName?: string) => {
    /* The clear button shows once there is text, unless the field cannot
     * be typed in, when React Aria disables it and it hides. */
    const clears = !disabled && !readOnly
    return (
      <AriaSearchField
        {...props}
        value={value}
        defaultValue={defaultValue}
        onChange={onValueChange}
        isDisabled={disabled}
        isReadOnly={readOnly}
        aria-label={ariaLabel ?? placeholder}
        data-slot="search-field"
        className={cn(
          'group/search state-disabled:cursor-not-allowed',
          rootClassName,
        )}
      >
        {/* The box. React Aria's SearchField hands the Group its disabled
         * and invalid marks through its context, and the Group marks its
         * own hover and focus. */}
        <Group className={box}>
          {/* The row inside the box, filling it. While the clear button
           * shows, the row gives up its right padding, where it has one. */}
          <label
            className={cn(
              'flex min-w-0 flex-1 items-center self-stretch',
              row,
              clears && 'not-group-data-empty/search:pr-0',
            )}
          >
            <Icon type="icon" tone="tertiary" icon={SearchIcon} size={glyph} />
            <AriaInput
              ref={ref}
              placeholder={placeholder}
              className={cn('min-w-0 flex-1', input)}
            />
            {/* The caps show while a shortcut is bound and the field can
             * be used. */}
            {shortcut && !disabled ? (
              <span className="hidden shrink-0 gap-0.5 group-data-empty/search:inline-flex">
                {shortcut.map((key) => (
                  <Kbd key={key} label={key} />
                ))}
              </span>
            ) : null}
            <AriaButton
              className={cn(
                'flex shrink-0 cursor-pointer items-center self-stretch',
                clear,
                CLEAR_HIDDEN_CLASSES,
              )}
            >
              <Icon type="icon" tone="primary" icon={CloseIcon} size="2xs" />
            </AriaButton>
          </label>
        </Group>
      </AriaSearchField>
    )
  }

  /* A disabled field takes no focus and may take no pointer of its own, so
   * its reason opens, on hover, from a plain element round it. The field's
   * className, what its parent lays out, goes on the root, and on that
   * element when there is one. */
  if (!disabledReason) return field(className)
  return (
    <Tooltip label={disabledReason}>
      <div className={className}>{field()}</div>
    </Tooltip>
  )
}

export { SearchField, type SearchFieldProps }
