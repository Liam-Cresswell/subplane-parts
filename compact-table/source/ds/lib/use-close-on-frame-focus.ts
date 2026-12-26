/*
 * useCloseOnFrameFocus — close an open overlay when focus moves into a
 * frame on the page.
 *
 * Why: a press or a pointer inside an iframe (the component preview) never
 * reaches this document, so React Aria's outside-press and hover-end never
 * fire and the overlay stays on screen. The window blurs
 * instead, with focus on the frame: close then.
 *
 * Use: in an open overlay, with its close.
 *   useCloseOnFrameFocus(isOpen, close)
 * `active` is false while the overlay is closed, so nothing listens.
 */

import * as React from 'react'

function useCloseOnFrameFocus(active: boolean, close: () => void) {
  React.useEffect(() => {
    if (!active) return
    let timer: ReturnType<typeof setTimeout> | undefined
    /* The frame takes focus just after the window blurs, so the check
     * waits a turn. */
    const onBlur = () => {
      timer = setTimeout(() => {
        if (document.activeElement instanceof HTMLIFrameElement) close()
      })
    }
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('blur', onBlur)
      clearTimeout(timer)
    }
  }, [active, close])
}

export { useCloseOnFrameFocus }
