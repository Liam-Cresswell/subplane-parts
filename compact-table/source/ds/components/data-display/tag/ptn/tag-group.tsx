/**
 * TagGroup
 * Tags side by side in one row, where Tag is one on its own.
 *
 * Level: pattern
 *
 * When to use:
 * - Use when marking one item with several short facts at once, such as its status, its kind and its owner
 * - Use when naming where a thing lives in a few parts, such as its repository, its branch and its commit
 *
 * When not to use:
 * - Do not use for marking an item with one fact. Use Tag.
 * - Do not use for showing selections a person can remove. Use Chip.
 * - Do not use for setting a name apart inside a sentence. Use Tag.
 */

import type { ReactNode } from 'react'

import { _TagGroupType } from '@/components/data-display/tag/cmp/tag'

export type TagGroupChildren =
  | { type: 'default'; children: { Tag: { min: 1; type: 'default' } } }
  | { type: 'outline'; children: { Tag: { min: 1; type: 'outline' } } }

type TagGroupProps = {
  /** Which type every Tag in the group is drawn as, whatever type a Tag
   *  is given: `default`, filled in its tone, or `outline`, bordered on
   *  the page's own ground. */
  type?: 'default' | 'outline'
  /** The tags, in order, each with its own settings for the group's
   *  type. */
  children: ReactNode
}

function TagGroup({ type = 'default', children }: TagGroupProps) {
  return (
    /* One row that never wraps: min-w-0 lets it shrink to the room its
     * holder leaves, and each Tag then cuts its own words. */
    <span
      data-slot="tag-group"
      className="inline-flex min-w-0 items-center gap-2"
    >
      <_TagGroupType.Provider value={type}>{children}</_TagGroupType.Provider>
    </span>
  )
}

export { TagGroup, type TagGroupProps }
