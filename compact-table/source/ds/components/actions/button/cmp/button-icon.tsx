/**
 * ButtonIcon
 * An icon-only button, where Button carries a label.
 *
 * Level: component
 *
 * When to use:
 * - An action in a tight space — a table row, toolbar, or card header
 * - An action whose icon is universally understood — close, delete, add,
 *   edit, copy
 * - A hover-revealed row action in a table or list
 *
 * When not to use:
 * - Actions that need a text label to be understood — use Button instead
 * - Decorative or passive icons that don't trigger an action — use
 *   Icon directly
 * - Inline low-emphasis text actions — use ButtonText instead
 */

import { cva } from 'class-variance-authority'
import { TooltipTrigger } from 'react-aria-components'

import {
  ButtonBase,
  _ButtonLook,
  buttonFaceVariants,
  type ButtonElementProps,
} from '@/components/actions/button/bse/button-base'
import { Icon, type IconSize } from '@/components/data-display/icon'
import {
  _TooltipPanel,
  TOOLTIP_CLOSE_DELAY,
  TOOLTIP_OPEN_DELAY,
} from '@/components/data-display/tooltip'
import { cn } from '@/lib/utils'
import type { DisabledProps } from '@/lib/disabled-props'
import type { GlyphComponent } from '@/assets/icons'

type ButtonIconSize = 'xs' | 'sm' | 'md'

/* Larger than Button's at md, since here the icon is the only content. */
const iconSizeMap: Record<ButtonIconSize, IconSize> = {
  xs: '2xs',
  sm: 'xs',
  md: 'sm',
}

const buttonIconBoxVariants = cva(
  'group/button-icon inline-flex shrink-0 items-center justify-center',
  {
    variants: {
      size: {
        xs: 'size-5 rounded-sm',
        sm: 'size-7 rounded-md',
        md: 'size-8 rounded-md',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

/* For the date picker's month buttons, which must stay React Aria's own
 * Button. */
function buttonIconVariants({
  variant,
  tone,
  size,
}: {
  variant: 'primary' | 'secondary' | 'tertiary'
  tone?: 'brand' | 'danger'
  size?: ButtonIconSize
}) {
  return cn(
    buttonFaceVariants({ variant, tone }),
    buttonIconBoxVariants({ size }),
  )
}

/* Set on the glyph rather than relayed from the button: the Icon sits in a
 * different tailwind-merge group from `text-*`, so a relay would not dedupe
 * reliably. Danger stays neutral at rest and reddens on hover, so icon-only
 * buttons are no wall of red at rest. */
const buttonIconGlyphVariants = cva('', {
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
      className: 'icon-primary group-state-hover/button-icon:icon-danger',
    },
    {
      variant: 'tertiary',
      tone: 'brand',
      className: 'icon-secondary group-state-hover/button-icon:icon-primary',
    },
    {
      variant: 'tertiary',
      tone: 'danger',
      className: 'icon-primary group-state-hover/button-icon:icon-danger',
    },
  ],
  defaultVariants: {
    variant: 'primary',
    tone: 'brand',
  },
})

type ButtonIconOwnProps = ButtonElementProps & {
  /** Visual weight: `primary` (the standard icon action — solid fill),
   *  `secondary` (low-contrast fill, no rim), or `tertiary` (minimal until
   *  hover). Default `primary`. */
  variant?: 'primary' | 'secondary' | 'tertiary'
  /** Intent tone: `brand` (standard) or `danger` (irreversible).
   *  Default `brand`. */
  tone?: 'brand' | 'danger'
  /** Control size tier — match the surrounding density. Default `md`. */
  size?: ButtonIconSize
  /** What the action is called: what a screen reader reads, and what the
   *  tooltip shows. Required — there is no visible text. */
  label: string
}

type ButtonIconProps = ButtonIconOwnProps & {
  /** The glyph to render. Required — this is the button's only content. */
  icon: GlyphComponent
} & DisabledProps

function ButtonIcon({
  variant = 'primary',
  tone = 'brand',
  size = 'md',
  icon,
  label,
  type = 'button',
  disabled,
  disabledReason,
  ...props
}: ButtonIconProps) {
  const iconSize = iconSizeMap[size]

  const shared = {
    'data-slot': 'button-icon',
    ...props,
    type,
    'aria-label': label,
    variant,
    tone,
  }
  const glyph = (
    <span
      className={cn(
        'inline-flex shrink-0',
        buttonIconGlyphVariants({ variant, tone }),
      )}
    >
      <Icon type="icon" tone="inherit" icon={icon} size={iconSize} />
    </span>
  )

  const disabledProps = disabled
    ? ({ disabled: true, disabledReason } as const)
    : ({ disabled: false } as const)
  const button = (
    <ButtonBase {...shared} {...disabledProps}>
      {glyph}
    </ButtonBase>
  )

  return (
    <_ButtonLook
      value={{ box: buttonIconBoxVariants({ size }), face: 'variant' }}
    >
      {/* Disabled, ButtonBase shows the reason in the label's place. */}
      {disabled ? (
        button
      ) : (
        <TooltipTrigger
          delay={TOOLTIP_OPEN_DELAY}
          closeDelay={TOOLTIP_CLOSE_DELAY}
        >
          {button}
          <_TooltipPanel label={label} />
        </TooltipTrigger>
      )}
    </_ButtonLook>
  )
}

export { ButtonIcon, buttonIconVariants, type ButtonIconProps }
