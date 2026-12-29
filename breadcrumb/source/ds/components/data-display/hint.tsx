/**
 * Hint
 * The helper text under a field or CodeBlock, giving guidance or an error.
 *
 * Level: component
 *
 * When to use:
 * - Use when guiding what to put in a field, in one line under its control
 * - Use when saying what is wrong with a field's value, in the danger tone
 * - Use when saying what to do with a block of code, in one line under it
 *
 * When not to use:
 * - Do not use for adding guidance under a field on a page. Use TextField.
 * - Do not use for adding guidance under a block of code on a page. Use CodeBlock.
 * - Do not use for showing a message that stands on its own in a section. Use Banner.
 */

import { Text } from 'react-aria-components'

import { cn } from '@/lib/utils'

const toneClasses = {
  default: 'text-tertiary',
  danger: 'text-danger',
}

type HintProps = {
  /** The hint's sentence. */
  children: string
  /** The hint's ink: danger while the field holds an error. */
  tone?: keyof typeof toneClasses
  /** The hint's id, for a control to describe itself by. */
  id?: string
  /** React Aria's description slot, so the field round the hint describes
   *  its control by it. */
  slot?: 'description'
}

function Hint({ children, tone = 'default', id, slot }: HintProps) {
  return (
    <Text
      data-slot="hint"
      elementType="p"
      id={id}
      slot={slot}
      className={cn('text-body-sm', toneClasses[tone])}
    >
      {children}
    </Text>
  )
}

export { Hint, type HintProps }
