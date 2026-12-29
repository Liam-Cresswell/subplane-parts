/**
 * Kbd
 * One keycap showing a key of a keyboard shortcut.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing a key of the keyboard shortcut for an action, one Kbd for each key
 * - Use when teaching a shortcut beside the control or command it reaches
 *
 * When not to use:
 * - Do not use for showing inline code, command names or file paths. Use Tag.
 * - Do not use for starting an action with a click. Use Button.
 */

import { Keyboard } from 'react-aria-components'

/* A symbol is not a word, so its cap is hidden from a screen reader, which
 * reads this name in its place. */
const SYMBOL_KEY_NAMES: Partial<Record<string, string>> = {
  '⌘': 'Command',
  '␣': 'Space',
  '⇧': 'Shift',
  '⌥': 'Option',
  '⌃': 'Control',
  '↵': 'Return',
  '⎋': 'Escape',
  '⌫': 'Delete',
  '⇥': 'Tab',
  '←': 'Left arrow',
  '↑': 'Up arrow',
  '↓': 'Down arrow',
  '→': 'Right arrow',
}

type KbdProps = {
  /** The key shown on the cap, such as `'/'`, `'Esc'` or `'⌘'`. */
  label: string
}

function Kbd({ label }: KbdProps) {
  const spoken = SYMBOL_KEY_NAMES[label]

  /* React Aria's Keyboard, not a plain kbd: in a menu row it takes the row's
   * shortcut id, so the keys describe the row rather than join its name. */
  return (
    <Keyboard
      data-slot="kbd"
      className="border-0.75 border-primary bg-primary text-label-sm-mono text-secondary pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center rounded-sm border-solid px-1 select-none"
    >
      {spoken ? (
        <>
          <span aria-hidden>{label}</span>
          <span className="sr-only">{spoken}</span>
        </>
      ) : (
        label
      )}
    </Keyboard>
  )
}

export { Kbd, type KbdProps }
