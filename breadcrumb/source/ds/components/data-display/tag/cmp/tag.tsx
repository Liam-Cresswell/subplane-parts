/**
 * Tag
 * A short read-only label naming a status, a category or a value, where Chip can be removed.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking an item with a status or a category, filled in the tone that says what it means
 * - Use when naming a value on its own, bordered on the page's ground, with a swatch where it is a colour
 * - Use when setting a name, a path or a short piece of code apart inside a sentence
 *
 * When not to use:
 * - Do not use for showing a selection a person can remove. Use Chip.
 * - Do not use for showing a status with no words beside it. Use StatusMark.
 */

import { createContext, useContext } from 'react'

import { cn } from '@/lib/utils'
import { useIsTruncated } from '@/lib/use-is-truncated'
import type { GlyphComponent } from '@/assets/icons'
import {
  BadgeDot,
  type BadgeDotProps,
} from '@/components/data-display/badge/badge-dot'
import { BadgeSwatch } from '@/components/data-display/badge/badge-swatch'
import {
  Icon,
  ICON_LOGOS,
  type IconLogo,
  type IconTone,
} from '@/components/data-display/icon'
import { Tooltip } from '@/components/data-display/tooltip'

const typeClasses = {
  default: 'h-6 gap-1.5 px-2 text-label-md-mono',
  /* bg-primary makes the tag opaque, so a hover wash on the row beneath
   * does not show through it. */
  outline:
    'bg-primary border-primary text-primary text-label-sm-mono border-0.75 h-5 gap-1.5 border-solid px-1.5',
  /* An inline box ignores its height, so the token is an inline-flex box
   * of its own. Set at the top of the sentence's 20px line and moved down
   * a pixel, the 18px box sits centred and never pushes the lines apart:
   * `align-middle` centres it on the font's middle instead, which lands
   * low and grows some lines by a fraction of a pixel. */
  inline:
    'bg-tertiary text-primary text-label-sm-mono h-4.5 translate-y-px px-1 align-top',
}

const toneClasses = {
  default: 'bg-tertiary text-primary',
  success: 'bg-success-weak text-success',
  warning: 'bg-warning-weak text-warning',
  danger: 'bg-danger-weak text-danger',
  info: 'bg-info-weak text-info',
}

const iconTones = {
  default: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'info',
} satisfies Record<keyof typeof toneClasses, IconTone>

/* A TagGroup's type, which wins over the type of each tag inside it, so a
 * group never mixes types. Null outside a group. */
const _TagGroupType = createContext<'default' | 'outline' | null>(null)

type TagMarkProps =
  | {
      /** A dot before the words, in this tone. */
      leadingDot?: BadgeDotProps['tone']
      leadingIcon?: never
      leadingLogo?: never
    }
  | {
      leadingDot?: never
      /** A glyph before the words, in the tone's ink. */
      leadingIcon?: GlyphComponent
      leadingLogo?: never
    }
  | {
      leadingDot?: never
      leadingIcon?: never
      /** A logo before the words, by its name in Icon's logo list, in its
       *  own colours. */
      leadingLogo?: IconLogo
    }

type TagProps = {
  /** The tag's words, shown whole in a Tooltip while its room cuts them. */
  label: string
} & (
  | ({
      /** Which tag: `default`, filled in its tone; `outline`, bordered on
       *  the page's own ground; `inline`, a token inside a sentence.
       *  Inside a TagGroup the tag is drawn as the group's type instead. */
      type?: 'default'
      /** What the tag's fill says: `default` for none, or a status. */
      tone?: keyof typeof toneClasses
      swatch?: never
    } & TagMarkProps)
  | {
      type: 'outline'
      /** A colour, any CSS colour string, shown as a swatch before the
       *  words. Leave it out for a value that is no colour. */
      swatch?: string
      tone?: never
      leadingDot?: never
      leadingIcon?: never
      leadingLogo?: never
    }
  | {
      type: 'inline'
      tone?: never
      swatch?: never
      leadingDot?: never
      leadingIcon?: never
      leadingLogo?: never
    }
)

function Tag({
  type = 'default',
  tone = 'default',
  leadingDot,
  leadingIcon,
  leadingLogo,
  swatch,
  label,
}: TagProps) {
  const drawn = useContext(_TagGroupType) ?? type
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>([label])
  const marks = {
    default: leadingDot ? (
      <BadgeDot tone={leadingDot} />
    ) : leadingIcon ? (
      <Icon type="icon" tone={iconTones[tone]} icon={leadingIcon} size="2xs" />
    ) : leadingLogo ? (
      <Icon
        type="logo"
        logo={leadingLogo}
        size="2xs"
        label={ICON_LOGOS[leadingLogo].name}
      />
    ) : null,
    outline: swatch ? <BadgeSwatch value={swatch} /> : null,
    inline: null,
  }
  const mark = marks[drawn]
  return (
    <Tooltip label={isTruncated ? label : ''}>
      <span
        data-slot="tag"
        className={cn(
          'inline-flex w-fit max-w-full min-w-0 items-center rounded-sm',
          typeClasses[drawn],
          drawn === 'default' && toneClasses[tone],
          /* The hairlines above a tag often start it between two pixels:
           * the browser snaps the words to a whole pixel but paints the
           * mark where it falls. A layer of its own is placed on a whole
           * pixel, so the two are drawn together. */
          mark && 'will-change-transform',
        )}
      >
        {mark}
        <span ref={ref} className="block min-w-0 truncate">
          {label}
        </span>
      </span>
    </Tooltip>
  )
}

export { Tag, _TagGroupType, type TagProps }
