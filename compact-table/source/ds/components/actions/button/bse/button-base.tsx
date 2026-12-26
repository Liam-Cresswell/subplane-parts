/**
 * ButtonBase
 * The base of the button family that Button, ButtonIcon, ButtonText and ButtonCard build on.
 *
 * Level: base
 *
 * When to use:
 * - Use when building a button of the design system's own button family
 *
 * When not to use:
 * - Do not use on a page. Use Button.
 */

import * as React from 'react'
import { cva } from 'class-variance-authority'
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components'

import { Tooltip } from '@/components/data-display/tooltip'
import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'

/* What makes it a control, the same on every button: the pointer, and the
 * disabled look (opacity-disabled and the
 * not-allowed cursor behind state-disabled, which matches React Aria's
 * disabled state, data-disabled, and its pending state, aria-disabled). The
 * keyboard ring is the base stylesheet's one focus rule, so nothing here
 * draws it.
 * Exported for a React Aria Button a part hands its behaviour by slot, which
 * must stay React Aria's own (the date picker's month buttons). */
const buttonBaseClasses =
  'cursor-pointer state-disabled:opacity-disabled state-disabled:cursor-not-allowed'

/* The one definition of variant and tone, with their hovers, that Button and
 * ButtonIcon share. Every state is written with its state name (state-hover,
 * state-disabled), which foundations.css maps onto React Aria's own signals:
 * data-hovered, a real pointer and never a tap. What the disabled look also
 * drops here (the shadow, the hover gradient) stays with the look that draws
 * them, under state-disabled, which reads both of React Aria's disabled and
 * pending arms. */
const buttonFaceVariants = cva(
  [
    'overflow-clip',
    /* Consistent border width across all variants; the width is kept so
     * nothing shifts. Primary and tertiary stay rimless (transparent);
     * secondary draws its own edge with border-primary (see the variant). */
    'border-0.75 border-transparent',
    'state-disabled:shadow-none state-disabled:bg-none',
  ],
  {
    variants: {
      variant: {
        /* Primary fills
         * with the brand neutral — near-black in light, off-white in dark, so
         * its label and icon wear the inverse tokens that flip with the mode;
         * secondary fills with bg-button and steps up with the hover
         * wash (overlay-hover, layered over the fill). That set sits one
         * step above the field set, so a thing you press reads as more present
         * than a well you type into. Primary carries no rim; secondary wears
         * border-primary, a hairline in both modes, since its fill can match
         * the surface it sits on.
         * Both filled variants also wear a 1px lift that reads them as
         * pressable, in both modes (shadow-xs). Tertiary stays flat —
         * nothing to lift. */
        primary: 'shadow-xs',
        secondary: 'border-primary border-solid shadow-xs',
        tertiary: 'state-hover:overlay-hover',
      },
      tone: {
        brand: '',
        danger: '',
      },
    },
    compoundVariants: [
      {
        variant: 'primary',
        tone: 'brand',
        className:
          'bg-brand-strong state-hover:overlay-hover-inverse text-inverse',
      },
      {
        variant: 'primary',
        tone: 'danger',
        className:
          'bg-danger-strong state-hover:bg-danger-strong-hover text-neutral',
      },
      {
        variant: 'secondary',
        tone: 'brand',
        className: 'bg-button state-hover:overlay-hover text-primary',
      },
      {
        /* Destructive secondary stays a neutral secondary at rest; only what
         * it holds tints red on hover. Discreet — no critical border or fill,
         * the base secondary hover overlay intact. */
        variant: 'secondary',
        tone: 'danger',
        className:
          'bg-button state-hover:overlay-hover text-primary state-hover:text-danger',
      },
      {
        variant: 'tertiary',
        tone: 'brand',
        className: 'text-primary',
      },
      {
        variant: 'tertiary',
        tone: 'danger',
        className: 'text-danger state-hover:bg-none state-hover:bg-danger-weak',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      tone: 'brand',
    },
  },
)

/* The labelled button's box at each size, which Button, ButtonDropdown and
 * CopyField's joined button all wear. Button and only Button takes `size` as a
 * prop; the others are always md. */
const buttonBoxVariants = cva(
  [
    /* group/button lets a descendant Icon react to the button's hover
     * state (used by the secondary-danger icon, which reddens on
     * hover via group-state-hover/button:icon-danger). */
    'group/button inline-flex shrink-0 items-center justify-center',
    /* The label style's own weight at each size. */
    'whitespace-nowrap select-none',
  ],
  {
    variants: {
      size: {
        sm: 'h-6 rounded-sm px-2 gap-1.5 text-label-sm',
        md: 'h-8 rounded-md px-2.5 gap-1.5 text-label-md',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

/* What `fullWidth` turns on, one lookup for each of the two elements it
 * styles. No state name reads it, so each element reads its own lookup
 * where it is written. The button stretches to its container. */
const buttonWidthVariants = cva('', {
  variants: {
    fullWidth: {
      true: 'w-full',
      false: '',
    },
  },
})

/* The glyph's ink per variant × tone — one table the Icon reads, beside the
 * root table above. Resolved here and set on the Icon rather than relayed
 * from the button's text colour: Icon sits in a different tailwind-merge
 * class group from `text-*`, so a `text-current` on the glyph would not
 * dedupe against the consumer's text class. Pairing each variant's text
 * colour with its matching icon colour keeps the two locked together and
 * makes the table self-contained.
 *
 * Every axis value is empty and every cell is a compound, so each
 * combination yields exactly its one class string:
 * - primary brand → icon-inverse. The fill is bg-brand-strong — near-black
 *   in light, off-white in dark — so the glyph has to flip with the mode or
 *   it vanishes into the dark fill; icon-neutral, white in both modes, is
 *   exactly that regression.
 * - primary danger → icon-neutral. bg-danger-strong stays red in
 *   both modes, so the glyph stays white.
 * - secondary danger → icon-primary + group-state-hover/button:icon-danger.
 *   Neutral at rest, reddening on button hover through the group/button
 *   marker — the discreet treatment, without a currentColor relay.
 * - tertiary danger → icon-danger, red on a transparent surface.
 * - everything else → icon-primary, matching text-primary. */
const buttonGlyphVariants = cva('', {
  variants: {
    variant: {
      primary: '',
      secondary: '',
      tertiary: '',
    },
    tone: {
      brand: '',
      danger: '',
    },
  },
  compoundVariants: [
    { variant: 'primary', tone: 'brand', className: 'icon-inverse' },
    { variant: 'primary', tone: 'danger', className: 'icon-neutral' },
    { variant: 'secondary', tone: 'brand', className: 'icon-primary' },
    {
      variant: 'secondary',
      tone: 'danger',
      className: 'icon-primary group-state-hover/button:icon-danger',
    },
    { variant: 'tertiary', tone: 'brand', className: 'icon-primary' },
    { variant: 'tertiary', tone: 'danger', className: 'icon-danger' },
  ],
  defaultVariants: {
    tone: 'brand',
  },
})

/* How the family hands the base what only it knows, such as a size or the
 * look of ButtonText and ButtonCard, now no button takes a className. It is
 * a context rather than a prop so that it is in nobody's props table: a page
 * cannot pass it, and the underscore says it stays inside the family. A
 * component wraps its ButtonBase in it. When the ButtonBase is a menu's
 * trigger, the wrapper goes round the menu, because the menu must see the
 * ButtonBase itself to hand it the press. */
type ButtonLook = {
  /** The member's box: its size, padding, corners and type, or the whole
   *  look of a member that paints its own face. */
  box: string
  /** Who paints the face: `variant`, the base, from the variant and tone
   *  tables; `own`, the member, in its box, so the base paints no fill. */
  face: 'variant' | 'own'
}

/* What the base draws placed alone, with no member round it: Button's
 * medium box with the variant's face, so it looks like the family with
 * nothing set. */
const BUTTON_BASE_LOOK: ButtonLook = {
  box: buttonBoxVariants({ size: 'md' }),
  face: 'variant',
}

const _ButtonLook = React.createContext<ButtonLook>(BUTTON_BASE_LOOK)

/* What a screen may pass to any button beyond its own look and words: the
 * web's `type`, the press, and the job a React Aria part paired with it gives
 * it by `slot`, a disclosure's trigger or a tag's remove button. Nothing else
 * reaches the element: a screen-reader word comes from the button's own
 * `label`. One list, so the buttons cannot drift. */
type ButtonElementProps = {
  /** Whether it sends its form: `button` (the default) or `submit`. */
  type?: 'button' | 'submit'
  /** The React Aria part it is paired with: the trigger of a thing that
   *  opens, or a tag's remove button. */
  slot?: 'trigger' | 'remove'
  /** Runs once per press: a click, a tap, or Enter or Space. */
  onClick?: AriaButtonProps['onClick']
  ref?: React.Ref<HTMLButtonElement>
}

/* What the family hands its base and no screen passes: the name a button with
 * no words is read by, the button's identity slot, and what the button
 * shows, which it cannot do without. */
type ButtonFamilyProps = {
  'aria-label'?: string
  'data-slot'?: string
  children: React.ReactNode
}

/* A tone says what a variant's colour means, so it comes only with one. */
type ButtonBaseFaceProps =
  | {
      /** How much attention the button draws, with its hover. */
      variant: 'primary' | 'secondary' | 'tertiary'
      /** What its colour means. Default `brand`. */
      tone?: 'brand' | 'danger'
    }
  | {
      variant?: never
      tone?: never
    }

type ButtonBaseProps = ButtonElementProps &
  ButtonFamilyProps &
  ButtonBaseFaceProps & {
    /** Something is being processed: stays focusable, reads as disabled,
     *  refuses every press. */
    processing?: boolean
    /** Stretches the button, and the element round it that opens its
     *  reason, to its container's width. */
    fullWidth?: boolean
  } & DisabledProps

function ButtonBase({
  variant,
  tone,
  type = 'button',
  processing = false,
  fullWidth = false,
  disabled,
  disabledReason,
  children,
  ...props
}: ButtonBaseProps) {
  const { box, face } = React.useContext(_ButtonLook)
  /* Disabled is React Aria's disabled state, the native `disabled`: out of
   * the Tab order, with no press and no hover. Processing is its pending
   * state: the button keeps focus while React Aria refuses every press,
   * drops the hover, marks it aria-disabled and stops a submit button
   * submitting. */
  const button = (
    <AriaButton
      data-slot="button-base"
      {...props}
      type={type}
      isPending={processing}
      isDisabled={disabled}
      className={cn(
        buttonBaseClasses,
        buttonWidthVariants({ fullWidth }),
        face === 'variant' && buttonFaceVariants({ variant, tone }),
        box,
      )}
    >
      {children}
    </AriaButton>
  )

  /* The reason opens on a hover of a plain element round the button, which
   * stretches with a fullWidth button, so the button's width is what it
   * was. */
  return (
    <>
      {pendingSubmitGuard(type, processing)}
      {disabledReason ? (
        <Tooltip label={disabledReason}>
          <span className={fullWidth ? 'flex w-full' : 'inline-flex'}>
            {button}
          </span>
        </Tooltip>
      ) : (
        button
      )}
    </>
  )
}

/* A pending submit button stops being one: React Aria renders it
 * type="button" so Enter in a field cannot submit through it. But a form
 * left with no submit button at all submits on Enter when it holds a single
 * text field — the HTML rule for a form with no default button — so a
 * one-field form (the login page's email) would submit straight past its
 * processing button. A disabled native submit button, hidden and out of the
 * Tab order, stands in as the form's default button while ours is pending:
 * Enter in the field finds a disabled default button and does nothing,
 * exactly as a native disabled submit button always made it. A disabled
 * button of ours is that native disabled submit button itself. */
function pendingSubmitGuard(type: 'button' | 'submit', pending: boolean) {
  if (type !== 'submit' || !pending) return null
  return (
    <button type="submit" disabled hidden aria-hidden="true" tabIndex={-1} />
  )
}

export {
  ButtonBase,
  _ButtonLook,
  buttonBaseClasses,
  buttonBoxVariants,
  buttonFaceVariants,
  buttonGlyphVariants,
  type ButtonBaseProps,
  type ButtonElementProps,
}
