import * as React from 'react'

/*
 * Truncation detector
 *
 * Tells a row whether its label is clipped, so the full text can be
 * surfaced in a Tooltip. One copy, shared by every consumer, because the
 * naive version freezes the page: measuring inside the
 * ResizeObserver callback re-fires the observer whenever the tooltip
 * wrapper changes the row's layout — a feedback loop that pegs the CPU
 * with no error logged anywhere.
 *
 * Three defences, all load-bearing:
 * - Measure on an animation frame, never in the observer callback, so
 *   the synchronous chain is broken. The 2px threshold avoids sub-pixel
 *   rounding false positives.
 * - Bail on unchanged values via the functional update, so a stable row
 *   stops re-rendering.
 * - Latch, held in a ref: once a label has measured as clipped it stays
 *   marked clipped until its content (the deps) changes. Without the
 *   latch, a label sitting exactly on the clip boundary oscillates —
 *   wrapping it in a Tooltip unclips it by a pixel, unwrapping re-clips
 *   it — and the two defences above only slow that loop to once per
 *   frame, which is still a frozen page. The cost is a tooltip
 *   lingering on a row that has since grown wider; the deps reset
 *   covers real content changes.
 *
 * Use: `const { ref, isTruncated } = useIsTruncated([label])` with `ref`
 * on the element carrying the `truncate` class. Wrap it in a Tooltip
 * always, and give the Tooltip the text only while it is clipped:
 *   `<Tooltip label={isTruncated ? text : ''}>{el}</Tooltip>`
 * The Tooltip turns itself off with an empty label, and the element keeps
 * its identity when the clipped state flips, so a live region or focus on
 * it survives. A consumer that still wraps only when clipped remounts the
 * element once: the latch pins a clipped node wrapped (so it flips at most
 * once, no oscillation), and the effect re-binds the observer to the live
 * node after that single remount.
 *
 * `axis` says which way the element clips: `inline` (the default) for a
 * one-line `truncate`, measured across; `block` for a `line-clamp-*`,
 * measured down, where the lines past the clamp are cut.
 */
export function useIsTruncated<T extends HTMLElement = HTMLSpanElement>(
  deps: React.DependencyList,
  axis: 'inline' | 'block' = 'inline',
) {
  const ref = React.useRef<T>(null)
  const [isTruncated, setIsTruncated] = React.useState(false)
  const latchRef = React.useRef(false)
  React.useEffect(() => {
    /* The state is written only inside the frame below, never in the
     * effect body, even to reset it here. */
    latchRef.current = false
    let observed = ref.current
    if (!observed) return
    let raf = 0
    const observer = new ResizeObserver(() => measure())
    const measure = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        /* Follow the live node if the consumer remounted it — an
         * observer bound to a detached node never fires again. Re-bind
         * only on change, so the observe() initial notification cannot
         * self-sustain a loop. */
        if (el !== observed) {
          observer.disconnect()
          observer.observe(el)
          observed = el
        }
        const overflow =
          axis === 'block'
            ? el.scrollHeight - el.clientHeight
            : el.scrollWidth - el.clientWidth
        const truncated = latchRef.current || overflow > 2
        latchRef.current = truncated
        setIsTruncated((prev) => (prev === truncated ? prev : truncated))
      })
    }
    measure()
    observer.observe(observed)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return { ref, isTruncated }
}
