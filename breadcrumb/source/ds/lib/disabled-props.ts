/*
 * DisabledProps
 *
 * The TypeScript contract for the disabled state. Every interactive
 * component that exposes a disabled state must intersect its props
 * with this union — when `disabled: true`, `disabledReason: string`
 * is required; when `disabled` is false or absent, `disabledReason`
 * must also be absent.
 *
 * Components consuming DisabledProps automatically render a Tooltip
 * with disabledReason as the content when disabled. The consumer
 * does not wrap the component in a separate Tooltip.
 *
 *   import type { DisabledProps } from '@/lib/disabled-props'
 *
 *   type ButtonProps = ButtonBaseProps & DisabledProps
 *
 * Action types inside patterns (DrawerAction, ModalAction, etc.) must
 * also intersect with DisabledProps so the discriminated union flows
 * through correctly when the action's disabled value is passed to a
 * Button-like child.
 */

type DisabledProps =
  | {
      /** Set to true to disable the control. Pair with `disabledReason`. */
      disabled?: false
      disabledReason?: never
    }
  | {
      /** Set to true to disable the control. Pair with `disabledReason`. */
      disabled: true
      /**
       * Required when `disabled` is true. Surfaces automatically as a
       * Tooltip on hover — do not wrap the component in a separate
       * Tooltip.
       */
      disabledReason: string
    }

export type { DisabledProps }
