/*
 * inline-code.tsx — backticked names in a sentence, shown as code.
 *
 * Why: a finding's sentence names files, packages, components and
 *   versions, and in plain text they blur into the sentence. The
 *   standards' checks put each such name in backticks (`code` in
 *   shared/checks/src/words.ts); this turns each one into the inline mono
 *   Tag, so a reader picks the names out at a glance. Counts stay in the
 *   sentence's own text: lifting them into primary text reads as bold. It
 *   lives in the design system so a component that shows a consumer's
 *   sentence, such as a drawer section's description, and the product
 *   itself share one copy.
 * Use: `withInlineCode(text)` wherever the string would render;
 *   `withoutTicks(text)` for a title or other plain-text attribute.
 */

import type { ReactNode } from 'react'

import { Tag } from '@/components/data-display/tag/cmp/tag'

const TICKED = /`([^`]+)`/

/** The text with each backticked name as an inline mono Tag; the text
 *  itself when it names nothing. */
export function withInlineCode(text: string): ReactNode {
  const parts = text.split(TICKED)
  if (parts.length === 1) return text
  /* split() with a capture group alternates prose and names: every odd
   * index is a name. */
  return parts.map((part, i) =>
    i % 2 === 1 ? <Tag key={i} type="inline" label={part} /> : part,
  )
}

/** The text with its backticks dropped, for an attribute that takes a
 *  plain string. */
export const withoutTicks = (text: string): string =>
  text.replace(/`([^`]+)`/g, '$1')
