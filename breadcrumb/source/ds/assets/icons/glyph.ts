/*
 * GlyphComponent — the type a component's icon prop takes.
 *
 * Why: a prop typed as one icon library's own type would name a vendor
 *   rather than a role, so a prop that admits only one library admits the
 *   wrong thing. Structural on purpose: it names no package, so Solar's
 *   glyphs, the ones drawn in `_drawn/` on Solar's base, and a third set
 *   all satisfy it unchanged.
 * Use: type any prop that NAMES a glyph to render, and render it through
 *   `Icon` (`@/components/data-display/icon`), never directly.
 *
 *     import type { GlyphComponent } from '@/assets/icons'
 *     leftIcon?: GlyphComponent
 */

import type * as React from 'react'

type GlyphComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>

export type { GlyphComponent }
