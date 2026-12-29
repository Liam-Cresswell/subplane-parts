/**
 * Ellipsis
 * A mark standing in for the hidden middle items of a trail or a list.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking where a trail or a list leaves items out of its middle
 *
 * When not to use:
 * - Do not use for cutting a line of words short to fit.
 * - Do not use for opening a menu of the hidden items. Use DropdownMenu.
 */

import { Tooltip } from '@/components/data-display/tooltip'

type EllipsisProps = {
  /** The names of the items it stands for, which a screen reader reads
   *  and the Tooltip shows. */
  label: string
}

function Ellipsis({ label }: EllipsisProps) {
  return (
    <Tooltip label={label}>
      <span
        data-slot="ellipsis"
        role="img"
        aria-label={label}
        className="text-secondary"
      >
        …
      </span>
    </Tooltip>
  )
}

export { Ellipsis, type EllipsisProps }
