/**
 * CardBase
 * The cards family's base: the frame every card is drawn in.
 *
 * Level: base
 *
 * When to use:
 * - Use when building a kind of card, so it takes the one frame, its padding, and its hover and selected looks
 *
 * When not to use:
 * - Do not use for showing a card on a screen. Use Card.
 */

import type * as React from 'react'

import { cn } from '@/lib/utils'

/* A control that fills the card takes the padding and corners on itself, so
 * a press reaches the card's edge and its ring keeps the card's corners.
 * The hover is guarded by not-has-state-disabled: a disabled control's own
 * hover is off, but the plain elements inside it still match :hover. */
const typeClasses = {
  default: 'px-5 py-4',
  flush: '',
  pressable:
    '*:rounded-md *:px-5 *:py-4 not-has-state-disabled:has-state-hover:border-secondary',
  selectable:
    '*:rounded-md *:px-5 *:py-4 not-has-state-disabled:has-state-hover:overlay-hover has-state-selected:border-brand has-state-selected:overlay-selected',
}

type CardBaseProps = {
  /** What fills the card. `default`: contents the card pads. `flush`:
   *  contents that run to its edge and pad themselves, such as rows with
   *  lines between. `pressable`: a button, which takes the padding, and
   *  steps the hairline to the secondary border while it is hovered.
   *  `selectable`: a tick box or radio, which takes the padding, fills the
   *  card while it is hovered, and draws the brand rim and selected fill
   *  once it is ticked or picked. */
  type?: keyof typeof typeClasses
  /** What the card holds, set by the component built from it. */
  children: React.ReactNode
}

function CardBase({ type = 'default', children }: CardBaseProps) {
  return (
    <div
      data-slot="card-base"
      className={cn(
        'bg-primary border-primary border-0.75 rounded-md border-solid',
        typeClasses[type],
      )}
    >
      {children}
    </div>
  )
}

export { CardBase, type CardBaseProps }
