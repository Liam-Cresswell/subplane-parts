/*
 * Icons — the Solar linear glyph set.
 *
 * Re-exports every icon from `@solar-icons/react/linear`, so any Solar name
 * resolves through the single canonical path:
 *
 *   import { MagnifierIcon } from '@/assets/icons'
 *
 * Render every glyph through the `Icon` component
 * (`@/components/data-display/icon`) — it applies the DS's standard sizes and
 * stroke widths. This file exposes the glyphs; Icon paints them. Never render
 * a raw glyph directly.
 *
 * Solar is the set for its softer corners at the sizes this system uses
 * most, and one barrel gives one answer. Solar's names can differ
 * from the usual ones (`MagnifierIcon` for search, `CloseIcon` for an X,
 * `UnreadIcon` for a tick): match a glyph by its rendered artwork rather
 * than by name.
 *
 * Composer's preview-content agent receives the full list of available names
 * in its prompt, enumerated by `composer/preview-content/index.ts`
 * (`iconExportNames`) from this same package plus the drawn glyphs below — so
 * the agent picks a real name and never invents one, and the list cannot
 * drift from what this file exports.
 *
 * For integration logos, see Icon's `logo`, which draws them from
 * `@/assets`.
 */

export * from '@solar-icons/react/linear'

/*
 * The glyphs Solar does not ship, or ships in a shape that clashes with the
 * rest of the set.
 *
 * Each fills a role the product actually has, and each was drawn only after
 * parsing all 1387 shipped linear icons confirmed there was no equivalent to
 * borrow. They are authored on Solar's own `IconBase`, so they take the same
 * props and behave identically to the shipped ones; each file says what it
 * draws and why. Named individually rather than through a barrel so this list stays the
 * honest record of what we owe upstream.
 */
export { Rows3Icon } from './_drawn/rows-3'
export { SplineIcon } from './_drawn/spline'
export { PilcrowIcon } from './_drawn/pilcrow'
export { LineStyleIcon } from './_drawn/line-style'
export { RulerDimensionLineIcon } from './_drawn/ruler-dimension-line'
export { MoveHorizontalIcon } from './_drawn/move-horizontal'
export { ZIndexIcon } from './_drawn/z-index'
export { MenuDotsSolidIcon } from './_drawn/menu-dots-solid'
export { IndeterminateIcon } from './_drawn/indeterminate'

/*
 * The glyphs Solar ships at a size out of step with the rest of the set,
 * redrawn to Solar's construction and exported under Solar's own names. A
 * named export wins over the `export *` above, so each of these stands in
 * for the shipped glyph everywhere, and the shipped one cannot be reached
 * through this file.
 *
 * `CloseIcon`, the X: Solar's spans 14 of its 24 units each way and carries
 * two long strokes, so it reads a size larger than the symbols beside it.
 * Ours spans 13.
 * `UnreadIcon`, the check: Solar's spans 11 units across and 9 down, the
 * smallest symbol in the set. Ours is the same tick scaled evenly to 14
 * across.
 */
export { CloseIcon } from './_drawn/close'
export { UnreadIcon } from './_drawn/unread'

/* The type a component's icon prop takes. It lives beside the barrel rather
 * than inside it, because a glyph's TYPE is set-agnostic — see the file for
 * why the inspector's prop classifier keys on its name. */
export type { GlyphComponent } from './glyph'
