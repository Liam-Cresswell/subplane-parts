/**
 * Icon
 * A glyph or brand mark, bare or bordered, where Avatar stands for people.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing an action, an object or a status as a symbol, beside words or in place of them
 * - Use when showing a tool or a service by its brand logo
 * - Use when showing a product area by its own mark, such as Builder or Settings
 *
 * When not to use:
 * - Do not use for showing a profile picture or initials. Use Avatar.
 */

import type * as React from 'react'

import {
  BoltIcon,
  BoxMinimalisticIcon,
  CodeIcon,
  RoutingIcon,
  SettingsMinimalisticIcon,
  TuningIcon,
  type GlyphComponent,
} from '@/assets/icons'
import { Tooltip } from '@/components/data-display/tooltip'
import {
  Claude,
  Cursor,
  GitHub,
  GitLab,
  Jira,
  Linear,
  ReactLogo,
  Slack,
} from '@/assets'
import type { AssetComponent } from '@/lib/asset-component'
import { cn } from '@/lib/utils'

const toneClasses = {
  primary: 'icon-primary',
  secondary: 'icon-secondary',
  tertiary: 'icon-tertiary',
  success: 'icon-success',
  info: 'icon-info',
  warning: 'icon-warning',
  danger: 'icon-danger',
  brand: 'icon-brand',
  inverse: 'icon-inverse',
  inherit: '',
}

const sizeClasses = {
  '2xs': { mark: 'size-3', line: 'stroke-0.8', box: 'size-5 rounded-sm' },
  xs: { mark: 'size-3.5', line: 'stroke-0.875', box: 'size-5.5 rounded-sm' },
  sm: { mark: 'size-4', line: 'stroke-1', box: 'size-6 rounded-sm' },
  md: { mark: 'size-5', line: 'stroke-1.25', box: 'size-8 rounded-md' },
  lg: { mark: 'size-6', line: 'stroke-1.5', box: 'size-10 rounded-md' },
}

const boxClasses =
  'inline-flex shrink-0 items-center justify-center border-0.75 border-primary border-solid bg-primary'

const areaMarks = {
  'design-system': CodeIcon,
  builder: BoxMinimalisticIcon,
  composer: RoutingIcon,
  'system-rules': BoltIcon,
  foundations: SettingsMinimalisticIcon,
  settings: TuningIcon,
} satisfies Record<string, GlyphComponent>

/* Subplane's own logo stays out: it is never a customer's tool. */
const ICON_LOGOS = {
  claude: { Drawing: Claude, name: 'Claude' },
  cursor: { Drawing: Cursor, name: 'Cursor' },
  github: { Drawing: GitHub, name: 'GitHub' },
  gitlab: { Drawing: GitLab, name: 'GitLab' },
  jira: { Drawing: Jira, name: 'Jira' },
  linear: { Drawing: Linear, name: 'Linear' },
  react: { Drawing: ReactLogo, name: 'React' },
  slack: { Drawing: Slack, name: 'Slack' },
} satisfies Record<string, { Drawing: AssetComponent; name: string }>

type IconProps = (
  | {
      type: 'icon'
      /** The glyph to draw. Either installed set satisfies it. */
      icon: GlyphComponent
      /** The glyph's colour, primary unless set. Pass `inherit` for an icon
       *  that takes the colour of whatever is round it; the element wrapped
       *  round the icon sets the colour. */
      tone?: keyof typeof toneClasses
      area?: never
      logo?: never
    }
  | {
      type: 'area'
      /** One of the product's six areas, which brings its own glyph. */
      area: keyof typeof areaMarks
      /** The glyph's colour, primary unless set. Pass `inherit` for an area
       *  mark that takes the colour of whatever is round it; the element
       *  wrapped round the mark sets the colour. */
      tone?: keyof typeof toneClasses
      icon?: never
      logo?: never
    }
  | {
      type: 'logo'
      /** A brand mark, in its own colours. */
      logo: keyof typeof ICON_LOGOS
      icon?: never
      tone?: never
      area?: never
    }
) & {
  /** The mark's size on the named scale; bordered, the square grows round
   *  it. */
  size?: keyof typeof sizeClasses
  /** Sets the mark in the bordered square. */
  bordered?: boolean
  /** The mark's name, which a screen reader reads and the Tooltip shows.
   *  Set it when the mark stands alone and means something; leave it out
   *  when words beside it say the same, and Icon is hidden from assistive
   *  tech. */
  label?: string
}

function Icon({
  type,
  icon,
  tone = 'primary',
  area,
  logo,
  size = 'sm',
  bordered,
  label,
}: IconProps) {
  const { mark, line, box } = sizeClasses[size]
  /* A logo is named by `label` alone, never its brand name: the words beside
   * it usually say the brand. */
  const named = {
    'data-slot': 'icon',
    ...(label
      ? { role: 'img' as const, 'aria-label': label }
      : { 'aria-hidden': true as const }),
  }
  const drawingNamed = bordered ? {} : named

  let drawing: React.ReactElement
  if (type === 'logo') {
    const { Drawing } = ICON_LOGOS[logo]
    /* A logo's drawing takes only a class, so a span carries its name. */
    drawing = (
      <span {...drawingNamed} className="inline-flex shrink-0">
        <Drawing className={cn('shrink-0', mark)} />
      </span>
    )
  } else {
    const Glyph = type === 'area' ? areaMarks[area] : icon
    drawing = (
      <Glyph
        {...drawingNamed}
        data-size-token={mark}
        data-stroke-token={line}
        className={cn('shrink-0', mark, line, toneClasses[tone])}
      />
    )
  }

  const shown = bordered ? (
    <span {...named} className={cn(boxClasses, box)}>
      {drawing}
    </span>
  ) : (
    drawing
  )
  return label ? <Tooltip label={label}>{shown}</Tooltip> : shown
}

type IconLogo = keyof typeof ICON_LOGOS
type IconSize = keyof typeof sizeClasses
type IconTone = keyof typeof toneClasses
type ProductArea = keyof typeof areaMarks

export {
  Icon,
  ICON_LOGOS,
  type IconLogo,
  type IconProps,
  type IconSize,
  type IconTone,
  type ProductArea,
}
