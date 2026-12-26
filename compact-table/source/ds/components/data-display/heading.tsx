/**
 * Heading
 * A title for a section, field or dialog, with an optional line under it that says more.
 *
 * Level: component
 *
 * When to use:
 * - Use when titling a group of related controls, so the group reads under one name
 * - Use when naming a field's control with words above it
 * - Use when giving a group of content its title, above what it holds
 * - Use when pairing a title with one line that explains it, in the type that matches its size
 *
 * When not to use:
 * - Do not use for writing body prose under a title.
 * - Do not use for giving guidance or an error under a field's control. Use Hint.
 */

import { Text } from 'react-aria-components'

import { cn } from '@/lib/utils'
import { withInlineCode, withoutTicks } from '@/lib/inline-code'
import { useIsTruncated } from '@/lib/use-is-truncated'
import {
  BadgeDot,
  type BadgeDotProps,
} from '@/components/data-display/badge/badge-dot'
import { Tag } from '@/components/data-display/tag/cmp/tag'
import { Tooltip } from '@/components/data-display/tooltip'

/* No gap at 2xs on purpose: a field label and its description are one
 * object at a control's edge. A bigger heading never takes a smaller gap. */
const sizeClasses = {
  '2xs': {
    label: 'text-heading-2xs',
    description: 'text-body-sm',
    gap: 'gap-0',
  },
  xs: { label: 'text-heading-xs', description: 'text-body-md', gap: 'gap-0.5' },
  sm: { label: 'text-heading-sm', description: 'text-body-md', gap: 'gap-0.5' },
  md: { label: 'text-heading-md', description: 'text-body-md', gap: 'gap-1' },
  lg: { label: 'text-heading-lg', description: 'text-body-xl', gap: 'gap-1.5' },
}

const toneClasses = {
  default: 'text-primary',
  danger: 'text-danger',
}

type HeadingTrailingProps =
  | {
      /** A Tag after the label, holding these words, such as Optional. */
      trailingTag?: string
      trailingBadgeDot?: never
      badgeDotLabel?: never
    }
  | {
      trailingTag?: never
      /** A BadgeDot after the label, in this tone. */
      trailingBadgeDot: BadgeDotProps['tone']
      /** The words a screen reader reads for the dot. Leave it out where
       *  the heading's words say what the dot means. */
      badgeDotLabel?: BadgeDotProps['label']
    }

type HeadingProps = {
  /** The heading's words. */
  label: string
  /** How big the heading is; the description's type and the gap under the
   *  label follow it. */
  size?: keyof typeof sizeClasses
  /** The label's ink: danger while what it names holds an error. */
  tone?: keyof typeof toneClasses
  /** One line under the label, as React Aria's description. A backticked
   *  name shows as inline code. */
  description?: string
  /** The heading's id, for a control or a region to name itself by. */
  id?: string
} & HeadingTrailingProps

/* The words wrap unless the place round the heading sets nowrap, which
 * they inherit; then they cut with an ellipsis. They clip sideways rather
 * than hidden, so nothing else on the element is clipped. */
const CUT = 'overflow-x-clip text-ellipsis'

function Heading({
  label,
  size = 'sm',
  tone = 'default',
  description,
  id,
  trailingTag,
  trailingBadgeDot,
  badgeDotLabel,
}: HeadingProps) {
  const { ref: labelRef, isTruncated: labelIsCut } =
    useIsTruncated<HTMLSpanElement>([label])
  const { ref: descriptionRef, isTruncated: descriptionIsCut } =
    useIsTruncated<HTMLElement>([description])
  const looks = sizeClasses[size]

  /* `block`, not the inline default: an inline heading is laid out in its
   * parent's line box, so a small label sat in a taller row with air above
   * and below that no gap could control. */
  const className = cn(
    'block min-w-0',
    looks.label,
    toneClasses[tone],
    trailingTag && 'flex items-center gap-1.5',
    trailingBadgeDot && 'flex items-center gap-2',
  )
  const mark = trailingTag ? (
    <Tag type="outline" label={trailingTag} />
  ) : trailingBadgeDot ? (
    <BadgeDot tone={trailingBadgeDot} label={badgeDotLabel} />
  ) : null
  const heading = (
    <span id={id} data-slot="heading" className={className}>
      <span ref={labelRef} className={cn('block min-w-0', CUT)}>
        {label}
      </span>
      {mark}
    </span>
  )

  const pair = description ? (
    <div className={cn('flex min-w-0 flex-col', looks.gap)}>
      {heading}
      <Text
        ref={descriptionRef}
        slot="description"
        className={cn('text-secondary', looks.description, CUT)}
      >
        {withInlineCode(description)}
      </Text>
    </div>
  ) : (
    heading
  )
  const words = description ? `${label}: ${withoutTicks(description)}` : label
  return (
    <Tooltip label={labelIsCut || descriptionIsCut ? words : ''}>
      {pair}
    </Tooltip>
  )
}

export { Heading, type HeadingProps }
