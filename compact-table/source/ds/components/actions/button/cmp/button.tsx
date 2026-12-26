/**
 * Button
 * A labelled control for one action.
 *
 * Level: component
 *
 * When to use:
 * - The primary action of a form, dialog or card
 * - A standalone call to action under an empty state or in a page header
 * - A destructive confirmation that opens its Modal
 *
 * When not to use:
 * - Two or more actions sitting together — use ButtonGroup instead
 * - An icon-only action with no label — use ButtonIcon instead
 * - A low-emphasis action inline in running text — use ButtonText instead
 */

import { cva } from 'class-variance-authority'

import { LoaderIcon } from '@/assets/icons'

import {
  ButtonBase,
  _ButtonLook,
  buttonBoxVariants,
  buttonGlyphVariants,
  type ButtonElementProps,
} from '@/components/actions/button/bse/button-base'
import type { IconLogo } from '@/components/data-display/icon'
import { Icon, type IconSize } from '@/components/data-display/icon'
import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'
import type { GlyphComponent } from '@/assets/icons'

const iconSizeMap = {
  sm: 'xs',
  md: 'xs',
} as const satisfies Record<'sm' | 'md', IconSize>

/* A logo is 16px on every button size: 14px, the leading icon's box, reads
 * too small. */
const LOGO_ICON_SIZE = 'sm'

/* A primary's fill is the inverse of the page, so logo-inverse re-points the
 * single-colour logos at their inverse colours there. */
const buttonLogoVariants = cva('inline-flex shrink-0', {
  variants: {
    variant: {
      primary: 'logo-inverse',
      secondary: '',
      tertiary: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
})

/* The tables for variant and size live in ButtonBase's file, so the words are
 * written here, where the rail's reader reads them. */
type ButtonOwnProps = ButtonElementProps & {
  /** The words on the button: a short verb phrase. */
  label: string
  /** Intent tone: `brand` (the standard action colour) or `danger`
   *  (irreversible actions, always with a confirmation Modal). Default `brand`. */
  tone?: 'brand' | 'danger'
  /** Control size tier — match the surrounding density. Default `md`. */
  size?: 'sm' | 'md'
  /** Stretches the button to fill the full width of its container. */
  fullWidth?: boolean
}

/* Every arm takes any variant, so a caller forwarding a variant it computed
 * (ButtonGroup, EmptyState) satisfies the type. */
type ButtonMarkProps = {
  /** Visual weight: `primary` (the one highest-emphasis action),
   *  `secondary` (the standard workhorse) or `tertiary` (the quietest).
   *  Default `primary`. */
  variant?: 'primary' | 'secondary' | 'tertiary'
} & (
  | {
      leadingIcon?: never
      leadingLogo?: never
      trailingIcon?: never
    }
  | {
      /** A glyph before the label. */
      leadingIcon: GlyphComponent
      leadingLogo?: never
      trailingIcon?: never
    }
  | {
      leadingIcon?: never
      /** One of our logos, by its key in Icon's logo list, drawn before the label in
       *  its own colours. */
      leadingLogo: IconLogo
      trailingIcon?: never
    }
  | {
      leadingIcon?: never
      leadingLogo?: never
      /** A glyph after the label. */
      trailingIcon: GlyphComponent
    }
)

type ButtonProps = ButtonOwnProps &
  ButtonMarkProps & {
    /** Something is being processed: a spinner stands in for an icon or a
     *  logo and presses are refused. The button stays focusable. */
    processing?: boolean
  } & DisabledProps

function Button({
  variant = 'primary',
  tone = 'brand',
  size = 'md',
  leadingIcon,
  leadingLogo,
  trailingIcon,
  fullWidth = false,
  processing = false,
  disabled,
  disabledReason,
  label,
  type = 'button',
  ...props
}: ButtonProps) {
  const iconSize = iconSizeMap[size]
  const iconClass = buttonGlyphVariants({ variant, tone })

  const shared = {
    'data-slot': 'button',
    ...props,
    type,
    variant,
    tone,
    processing,
    fullWidth,
  }
  const look = cn(
    buttonBoxVariants({ size }),
    /* A logo sits 8px from the label on every size (Liam), a little more
     * room than an icon's gap so the mark reads as its own thing. */
    !processing && leadingLogo && 'gap-2',
  )
  const content = (
    <>
      {processing && (
        <span className={cn('inline-flex shrink-0 animate-spin', iconClass)}>
          <Icon type="icon" tone="inherit" icon={LoaderIcon} size={iconSize} />
        </span>
      )}
      {!processing && leadingIcon && (
        <span className={cn('inline-flex shrink-0', iconClass)}>
          <Icon type="icon" tone="inherit" icon={leadingIcon} size={iconSize} />
        </span>
      )}
      {!processing && leadingLogo && (
        <span className={buttonLogoVariants({ variant })}>
          <Icon type="logo" logo={leadingLogo} size={LOGO_ICON_SIZE} />
        </span>
      )}
      {label}
      {!processing && trailingIcon && (
        <span className={cn('inline-flex shrink-0', iconClass)}>
          <Icon
            type="icon"
            tone="inherit"
            icon={trailingIcon}
            size={iconSize}
          />
        </span>
      )}
    </>
  )

  /* The disabled pair, handed on as one arm of ButtonBase's discriminated
   * union: the two props spread loose would widen `disabled` and match
   * neither arm. */
  const disabledProps = disabled
    ? ({ disabled: true, disabledReason } as const)
    : ({ disabled: false } as const)
  return (
    <_ButtonLook value={{ box: look, face: 'variant' }}>
      <ButtonBase {...shared} {...disabledProps}>
        {content}
      </ButtonBase>
    </_ButtonLook>
  )
}

export { Button, type ButtonProps }
