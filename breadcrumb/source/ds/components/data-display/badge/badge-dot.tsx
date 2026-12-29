/**
 * BadgeDot
 * A plain dot beside a label marking status or attention, with no number.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking an item's meaning discreetly, such as unread or needing attention
 * - Use when reinforcing a status label's meaning with its colour
 *
 * When not to use:
 * - Do not use for showing how many items need attention. Use BadgeCount.
 * - Do not use for showing a status on its own, with no words beside it. Use Tag.
 */

import { cn } from '@/lib/utils'

const toneClasses = {
  success: 'bg-success-strong',
  info: 'bg-info-strong',
  warning: 'bg-warning-strong',
  danger: 'bg-danger-strong',
  default: 'bg-tertiary',
}

type BadgeDotProps = {
  tone: keyof typeof toneClasses
  /** Pulses a ring out from the dot when something live is happening, to
   *  signal that it is live now. */
  pulse?: boolean
  /** The words a screen reader reads for the dot. Leave it out where words
   *  beside the dot say the same. */
  label?: string
}

function BadgeDot({ tone, pulse, label }: BadgeDotProps) {
  /* A span, so it sits validly inside a heading or a label; `block` keeps
   * its box where its parent is no flex row. */
  return (
    <span
      data-slot="badge-dot"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'relative block size-1.5 shrink-0 rounded-full',
        toneClasses[tone],
      )}
    >
      {pulse && (
        <span className="absolute inset-0 animate-ping rounded-full bg-inherit" />
      )}
    </span>
  )
}

export { BadgeDot, type BadgeDotProps }
