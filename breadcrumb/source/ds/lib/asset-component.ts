/*
 * AssetComponent — the shared contract type for asset glyph components.
 *
 * Why: asset glyphs are self-painting SVG components that carry their own
 * fills, so a host must accept them as a component taking only className
 * and must NOT route them through Icon's tone classes. Logos and status
 * marks both meet it, and Icon's logo list is typed with it, so it sits
 * here with the code two or more families share rather than in one kind's
 * folder.
 * Use: `import type { AssetComponent } from '@/lib/asset-component'` and type
 * any prop that accepts an asset glyph with it.
 */
import * as React from 'react'

export type AssetComponent = React.ComponentType<{ className?: string }>
