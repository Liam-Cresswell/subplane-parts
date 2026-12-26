/**
 * BadgeSwatch
 * A small sample of a colour value.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing a colour value as a small sample, so the colour is seen and not only named
 *
 * When not to use:
 * - Do not use for signalling a status or a severity with colour. Use BadgeDot.
 * - Do not use for labelling what a colour means on a product screen. Use Tag.
 * - Do not use for showing a design value by name with its colour. Use Tag.
 */

import type { CSSProperties } from 'react'

type BadgeSwatchProps = {
  /** The colour to show — any CSS colour string. */
  value: string
  /** The words a screen reader reads for the swatch. Leave it out where
   *  words beside the swatch say the same. */
  label?: string
}

function BadgeSwatch({ value, label }: BadgeSwatchProps) {
  return (
    <span
      data-slot="badge-swatch"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      /* The colour reaches the swatch only as the variable
       * `transparency-grid` paints over its checkerboard, so a colour with
       * alpha shows see-through. `block` holds its size wherever it is
       * placed. */
      className="border-primary border-0.75 transparency-grid block size-3 shrink-0 rounded-sm border-solid"
      style={{ '--transparency-grid-fill': value } as CSSProperties}
    />
  )
}

export { BadgeSwatch, type BadgeSwatchProps }
