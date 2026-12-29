/**
 * FieldBase
 * The shared frame of label, hint and control box every field is built on.
 *
 * Level: base
 *
 * When to use:
 * - Building a design-system field with a label, a hint and a control, the way TextField, TextAreaField, PasswordField, AffixField, SelectField, MultiSelectField, ComboboxField, CopyField, ListField and ToggleSwitchInspector do
 * - Drawing a control as a field's box or typing surface without the frame round it, the way SearchField and ChatField do
 *
 * When not to use:
 * - In a page — a page never uses a base; use TextField instead, or the field that takes the value
 */

import * as React from 'react'
import {
  FieldError,
  Label,
  TextContext,
  TextField as AriaTextField,
} from 'react-aria-components'
import { cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'
import { Heading } from '@/components/data-display/heading'
import { Hint } from '@/components/data-display/hint'
import { Tooltip } from '@/components/data-display/tooltip'
import { useIsTruncated } from '@/lib/use-is-truncated'

const CONTROL_CLASSES = 'state-disabled:cursor-not-allowed'

const TEXT_CLASSES = [
  CONTROL_CLASSES,
  'w-full text-primary placeholder:text-tertiary',
]

const FIELD_TEXTAREA_CLASSES = cn(
  TEXT_CLASSES,
  'field-sizing-content resize-none',
)

/* The box's floor is the floor of the list a field opens, so a squeezed
 * field is never narrower than its list. */
const fieldBoxVariants = cva(
  [
    'bg-input rounded-md',
    'border-solid border-0.75',
    'text-body-sm',
    'min-w-32',
    'state-disabled:opacity-disabled',
  ],
  {
    variants: {
      control: {
        /* A number is typed, never spun: `textfield` hides the stepper
         * arrows in Firefox, the two pseudo-element rules in WebKit and
         * Blink. */
        input: [
          TEXT_CLASSES,
          'h-8 px-2.5',
          '[appearance:textfield]',
          '[&::-webkit-outer-spin-button]:appearance-none',
          '[&::-webkit-inner-spin-button]:appearance-none',
        ],
        textarea: [FIELD_TEXTAREA_CLASSES, 'p-2.5', 'min-h-25'],
        textareaFrame: ['flex items-start', 'min-h-25', 'focus-whole'],
        group: [
          CONTROL_CLASSES,
          'flex w-full items-center gap-2',
          'h-8 px-2.5',
          'focus-whole',
        ],
        trigger: [
          CONTROL_CLASSES,
          'flex w-full items-center justify-between gap-2',
          'h-8 px-2.5',
          'text-primary',
        ],
      },
      tone: {
        default: 'border-primary',
        danger: 'border-danger-strong border-1',
      },
    },
    compoundVariants: [
      /* No hover border while typing: the pointer resting on the field
       * then says nothing, and the surface holds still. */
      {
        control: ['input', 'textarea'],
        tone: 'default',
        className: 'state-hover:not-state-focus:border-secondary',
      },
      {
        control: 'textareaFrame',
        tone: 'default',
        className:
          'not-has-disabled:state-hover:not-has-focus:border-secondary',
      },
      /* On an invalid group the danger border wins over the hover one. */
      {
        control: 'group',
        tone: 'default',
        className: [
          'not-data-invalid:state-hover:border-secondary',
          'data-invalid:border-danger-strong',
        ],
      },
      {
        control: 'trigger',
        tone: 'default',
        className:
          'state-hover:border-secondary group-data-open/select:border-secondary',
      },
    ],
    defaultVariants: { tone: 'default' },
  },
)

type FieldTone = 'default' | 'danger'

/* A block, so the heading inside the label keeps its own line box. */
const FIELD_LABEL_CLASSES =
  'block cursor-pointer select-none in-state-disabled:cursor-not-allowed'

function FieldSideLabelText({ label }: { label: string }) {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>([label])
  const text = (
    <span ref={ref} className="block min-w-0 truncate">
      {label}
    </span>
  )
  return isTruncated ? <Tooltip label={label}>{text}</Tooltip> : text
}

const fieldSideRowVariants = cva('flex items-center gap-3', {
  variants: {
    size: {
      md: 'min-h-8',
      sm: 'min-h-6',
    },
  },
  defaultVariants: { size: 'md' },
})
const fieldSideControlVariants = cva('flex shrink-0 flex-col', {
  variants: {
    size: {
      md: 'w-1/2',
      sm: '',
    },
  },
  defaultVariants: { size: 'md' },
})
const fieldHintVariants = cva('', {
  variants: {
    labelPosition: {
      top: '',
      left: 'w-1/2 self-end',
    },
  },
})
/* The side label is the dense row label, a different typographic role from
 * Heading's field label above a control. */
const fieldSideLabelVariants = cva(
  'text-label-md min-w-0 flex-1 select-none in-state-disabled:cursor-not-allowed',
  {
    variants: {
      tone: {
        default: 'text-secondary',
        danger: 'text-danger',
      },
    },
    defaultVariants: { tone: 'default' },
  },
)

/* The shape that leaves the label out comes first, or a reader marks the pick
 * required. */
type FieldLabelPlaceProps =
  | {
      /** Where the label shows: `top`, above the control, or `left`, on its
       *  left. Left out, the label is heard by a screen reader alone. */
      labelPosition?: 'left'
      labelDescription?: never
    }
  | {
      labelPosition: 'top'
      /** Optional contextual description rendered below the label. */
      labelDescription?: string
    }

/** What the frame hands a control React Aria gives no Label part: the ids
 *  it names itself by. */
type FieldBaseControl = {
  /** The control's id: the caller's `id`, or one of the frame's own. The
   *  side label points at it, so a press on the label reaches the control. */
  controlId: string
  /** The label's id, for a control that names itself by aria-labelledby. */
  labelId: string
  /** The hint's id while there is a hint, for the control to describe
   *  itself by. */
  hintId: string | undefined
}

type FieldBaseRoot = {
  /** The root's classes: the column the label, the control and the hint
   *  stack in. */
  className: string
  /** The frame's content, rendered inside the root. */
  children: React.ReactNode
}

type FieldBaseSideProps =
  | {
      labelPosition?: 'top'
      sideLabelAlign?: never
      sideRowSize?: never
    }
  | {
      labelPosition: 'left'
      /** Where the side label sits against the control: centred (default),
       *  or at the control's first line. */
      sideLabelAlign?: 'center' | 'top'
      /** How tall the side row is: 32px (`md`, default) or 24px (`sm`). */
      sideRowSize?: 'md' | 'sm'
    }

/* A text control sits inside React Aria's TextField, the frame's root; a
 * React Aria field that owns its root (a select, a combobox) takes the
 * frame inside that root; a control React Aria gives no Label part takes
 * the frame's own root and the ids to name itself by. */
type FieldBaseWiringProps =
  | {
      /** How the label, the hint and the error reach the control. */
      wiring?: 'text'
      /** The text control's value, when the page holds it: React Aria's
       *  Input takes its value from the TextField round it. */
      value?: string
      /** The text control's first value, when the field holds its own. */
      defaultValue?: string
      /** Fires with the text as it changes. */
      onValueChange?: (value: string) => void
      root?: never
      after?: never
      /** The control: React Aria's Input or TextArea, or the field's box
       *  round one. */
      children: React.ReactNode
    }
  | {
      /** How the label, the hint and the error reach the control. */
      wiring: 'aria'
      value?: never
      defaultValue?: never
      onValueChange?: never
      /** The React Aria field's own root, in place of the frame's. */
      root: (root: FieldBaseRoot) => React.ReactNode
      /** What follows the hint inside the root: the field's panel. */
      after?: React.ReactNode
      /** The control: the trigger or the box the field opens from. */
      children: React.ReactNode
    }
  | {
      /** How the label, the hint and the error reach the control. */
      wiring: 'group'
      value?: never
      defaultValue?: never
      onValueChange?: never
      root?: never
      after?: never
      /** The control, as a function of the ids the frame hands it. */
      children: (control: FieldBaseControl) => React.ReactNode
    }

type FieldBaseProps = FieldLabelPlaceProps &
  FieldBaseSideProps &
  FieldBaseWiringProps &
  DisabledProps & {
    /** The field's label: shown where `labelPosition` puts it, and naming
     *  the control either way. */
    label: string
    /** Optional hint text shown below the control. */
    hint?: string
    /** `danger` repaints the label and hint red. */
    tone?: FieldTone
    /** The control's id, when the caller supplies one. */
    id?: string
    /** The root's slot name, for a field whose root the frame draws. */
    'data-slot'?: string
    /** The field's className, on its root. */
    className?: string
  }

function FieldBase({
  label,
  labelPosition,
  labelDescription,
  hint,
  tone = 'default',
  sideLabelAlign = 'center',
  sideRowSize = 'md',
  wiring = 'text',
  disabled,
  disabledReason,
  id,
  value,
  defaultValue,
  onValueChange,
  'data-slot': dataSlot,
  className,
  root,
  after,
  children,
}: FieldBaseProps) {
  const ownId = React.useId()
  const group = wiring === 'group'
  const invalid = tone === 'danger'
  const controlId = id ?? ownId
  const labelId = `${controlId}-label`
  const hintId = hint ? `${controlId}-hint` : undefined

  const control =
    typeof children === 'function'
      ? children({ controlId, labelId, hintId })
      : children
  const box = disabledReason ? (
    <Tooltip label={disabledReason}>
      <div className="flex flex-col">{control}</div>
    </Tooltip>
  ) : (
    control
  )
  /* The label's description sits inside the label, which already names the
   * control with it; left to the React Aria field round it, the description
   * would take the hint's description slot and its id as well. */
  const title = labelPosition === 'top' && (
    <TextContext.Provider value={null}>
      <Heading
        size="2xs"
        id={group ? labelId : undefined}
        tone={tone}
        label={label}
        description={labelDescription}
      />
    </TextContext.Provider>
  )
  const heading =
    title &&
    (group ? title : <Label className={FIELD_LABEL_CLASSES}>{title}</Label>)
  /* A described label sits further from its box than the frame's gap, so
   * the pair takes a column of its own whose gap sets that space. */
  const described = heading && labelDescription
  const shownHint = hint && (
    <Hint {...(group ? { id: hintId } : { slot: 'description' })} tone={tone}>
      {hint}
    </Hint>
  )
  const content = (
    <>
      {!labelPosition &&
        (group ? (
          <span id={labelId} className="sr-only">
            {label}
          </span>
        ) : (
          <Label className="sr-only">{label}</Label>
        ))}
      {heading && !described && <div>{heading}</div>}
      {described ? (
        <div className="flex flex-col gap-3">
          {heading}
          {box}
        </div>
      ) : labelPosition === 'left' ? (
        <div
          className={cn(
            fieldSideRowVariants({ size: sideRowSize }),
            sideLabelAlign === 'top' && 'items-start',
          )}
        >
          {/* Beside a text area the label takes the text area's own top
           *  line, top padding and line height, so its words sit level with
           *  the first line of text. */}
          <Label
            {...(group ? { htmlFor: controlId, id: labelId } : {})}
            className={cn(
              fieldSideLabelVariants({ tone }),
              'cursor-pointer',
              sideLabelAlign === 'top' &&
                'border-t-0.75 box-content flex h-5 items-center border-solid border-transparent pt-2.5',
            )}
          >
            <FieldSideLabelText label={label} />
          </Label>
          <div className={fieldSideControlVariants({ size: sideRowSize })}>
            {box}
          </div>
        </div>
      ) : (
        box
      )}
      {shownHint && labelPosition === 'left' ? (
        <div className={fieldHintVariants({ labelPosition })}>{shownHint}</div>
      ) : (
        shownHint
      )}
      {!group && (
        <FieldError
          elementType="p"
          className={cn(
            'text-body-sm text-danger',
            fieldHintVariants({ labelPosition }),
          )}
        />
      )}
      {after}
    </>
  )
  const rootClasses = cn(
    'group/frame state-disabled:cursor-not-allowed flex flex-col gap-1.5',
    className,
  )
  if (root) return root({ className: rootClasses, children: content })
  if (group)
    return (
      <div
        data-slot={dataSlot}
        data-disabled={disabled || undefined}
        data-invalid={invalid || undefined}
        className={rootClasses}
      >
        {content}
      </div>
    )
  return (
    <AriaTextField
      data-slot={dataSlot}
      id={id}
      isDisabled={disabled}
      isInvalid={invalid || undefined}
      /* `native` would make the danger tone an "Invalid value." error that blocks the form's submit. */
      validationBehavior="aria"
      value={value}
      defaultValue={defaultValue}
      onChange={onValueChange}
      className={rootClasses}
    >
      {content}
    </AriaTextField>
  )
}

export {
  FieldBase,
  FieldSideLabelText as _FieldSideLabelText,
  fieldBoxVariants,
  fieldSideLabelVariants,
  FIELD_TEXTAREA_CLASSES,
  type FieldBaseProps,
  type FieldBaseControl,
  type FieldTone,
  type FieldLabelPlaceProps,
}
