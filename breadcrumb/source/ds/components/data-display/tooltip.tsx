/**
 * Tooltip
 * A short, non-interactive text label beside its trigger, where Popover holds structured detail.
 *
 * Level: component
 *
 * When to use:
 * - Use when naming an icon-only control that does not show its own name
 * - Use when showing in full a value cut off with an ellipsis
 * - Use when explaining why a disabled control cannot be used
 *
 * When not to use:
 * - Do not use for repeating words the trigger already shows in full.
 * - Do not use for showing links, buttons or a structured layout beside a trigger. Use Popover.
 * - Do not use for showing task-critical information, which stays in view by default.
 */

import * as React from 'react'
import { mergeProps, useFocus, useHover, useTooltipTrigger } from 'react-aria'
import {
  Provider,
  Tooltip as AriaTooltip,
  TooltipContext,
  TooltipTriggerStateContext,
} from 'react-aria-components'
import { useTooltipTriggerState } from 'react-stately'

import { useCloseOnFrameFocus } from '@/lib/use-close-on-frame-focus'
import { cn } from '@/lib/utils'

const tooltipPanelClasses = cn(
  'bg-inverse text-inverse text-body-sm w-fit max-w-96 rounded-md px-2 py-1',
  /* React Aria stamps data-placement only once it has placed the panel.
   * Without this, a warm tooltip that opens and closes within a frame or
   * two paints at the viewport's top-left corner first. */
  'not-data-placement:invisible',
  'data-entering:animate-nudge-in data-exiting:animate-pop-out',
)

/* Written down rather than left to React Aria's defaults, which could move
 * under us. The close waits half a second so the pointer can move onto the
 * panel. */
const TOOLTIP_OPEN_DELAY = 1500
const TOOLTIP_CLOSE_DELAY = 500

const SIDE_OFFSET = 6

type TooltipPanelProps = {
  /** The text displayed in the tooltip. */
  label: string
}

function TooltipPanel({ label }: TooltipPanelProps) {
  return (
    <AriaTooltip
      placement="top"
      offset={SIDE_OFFSET}
      className={tooltipPanelClasses}
    >
      {label}
    </AriaTooltip>
  )
}

type TriggerStampProps = { 'data-slot'?: string }

type TooltipProps = {
  /** The element the tooltip opens beside: any one element that passes
   *  its props to the DOM — a native element, or one of our components
   *  that renders one. A pointer hover opens it; so does keyboard focus,
   *  where the trigger takes focus itself. */
  children: React.ReactElement
  /** The text displayed in the tooltip. */
  label: string
}

/* One hover reaches a Tooltip and every Tooltip round it, so a held row's
 * reason and a cut title inside the row would both open. The words of the
 * Tooltip round this one are read here, and while it has any, this one
 * stays shut. */
const OuterTooltipLabel = React.createContext('')

/* Built from React Aria's hooks rather than its TooltipTrigger, whose
 * Focusable would add a Tab stop to a trigger that takes no focus of its
 * own: to plain text, which a screen reader reads anyway, and to the plain
 * wrapper round a disabled control. A tabindex is also invalid inside a
 * button or a link, where clipped text often sits. */
function Tooltip({ label, children }: TooltipProps) {
  const trigger = children as React.ReactElement<TriggerStampProps>
  const shown = React.useContext(OuterTooltipLabel) ? '' : label
  /* Set from the hover or focus event, never handed to the trigger, so the
   * trigger's own ref is left untouched. */
  const ref = React.useRef<HTMLElement | null>(null)
  const state = useTooltipTriggerState({
    delay: TOOLTIP_OPEN_DELAY,
    closeDelay: TOOLTIP_CLOSE_DELAY,
  })
  /* Off with no label, or the trigger still opens an empty state: its
   * aria-describedby points at no panel and it starts the shared warm-up. */
  const { triggerProps, tooltipProps } = useTooltipTrigger(
    { isDisabled: !shown },
    state,
    ref,
  )
  const { hoverProps } = useHover({
    onHoverStart: (event) => {
      ref.current = event.target
    },
  })
  const { focusProps } = useFocus<HTMLElement>({
    onFocus: (event) => {
      ref.current = event.currentTarget
    },
  })
  useCloseOnFrameFocus(state.isOpen, () => state.close(true))
  const stamped = (
    <OuterTooltipLabel.Provider value={label}>
      {React.cloneElement(trigger, {
        ...mergeProps(trigger.props, triggerProps, hoverProps, focusProps),
        /* A plain element only: a component sets its own slot, which this
         * would overwrite. */
        'data-slot':
          trigger.props['data-slot'] ??
          (typeof trigger.type === 'string' ? 'tooltip-trigger' : undefined),
      })}
    </OuterTooltipLabel.Provider>
  )

  if (!shown) return stamped
  return (
    <>
      {stamped}
      <Provider
        values={[
          [TooltipTriggerStateContext, state],
          [TooltipContext, { triggerRef: ref, ...tooltipProps }],
        ]}
      >
        <TooltipPanel label={shown} />
      </Provider>
    </>
  )
}

export {
  Tooltip,
  type TooltipProps,
  TooltipPanel as _TooltipPanel,
  TOOLTIP_OPEN_DELAY,
  TOOLTIP_CLOSE_DELAY,
}
