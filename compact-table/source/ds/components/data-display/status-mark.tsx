/**
 * StatusMark
 * A drawn mark that shows where a thing stands, silent to a screen reader unless given words.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking a row, a name or a field with where it stands, as one of a few fixed states
 *
 * When not to use:
 * - Do not use for showing a status in visible words of its own. Use Tag.
 * - Do not use for showing how far through a task something is. Use ProgressBar.
 */

import {
  StatusDangerMark,
  StatusInfoMark,
  StatusSuccessMark,
  StatusToDoMark,
  StatusWarningMark,
} from '@/assets'
import { Tooltip } from '@/components/data-display/tooltip'

const typeMarks = {
  complete: StatusSuccessMark,
  attention: StatusWarningMark,
  alert: StatusDangerMark,
  'to-do': StatusToDoMark,
  info: StatusInfoMark,
}

type StatusMarkProps = {
  /** Which mark is shown. */
  type: keyof typeof typeMarks
  /** The mark's name, such as "Passed", which a screen reader reads and
   *  the Tooltip shows. Leave it out where words beside the mark say the
   *  same. */
  label?: string
}

function StatusMark({ type, label }: StatusMarkProps) {
  const Mark = typeMarks[type]
  const shown = (
    <span
      data-slot="status-mark"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="inline-flex size-4 shrink-0"
    >
      <Mark className="size-full" />
    </span>
  )
  return label ? <Tooltip label={label}>{shown}</Tooltip> : shown
}

export { StatusMark, type StatusMarkProps }
