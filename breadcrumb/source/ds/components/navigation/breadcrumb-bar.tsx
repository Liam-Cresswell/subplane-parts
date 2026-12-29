/**
 * BreadcrumbBar
 * A page's top header strip: the location trail on the left and a search
 * field on the right.
 *
 * Level: pattern
 *
 * When to use:
 * - At the top of a page in the app shell, to show where the page sits and keep search in reach
 * - On a nested product view, to show the path back up the hierarchy
 *
 * When not to use:
 * - Inside an overlay panel that carries its own header — use Drawer instead
 * - As a view switcher — use SegmentedControl instead
 * - As a page-section heading — use Heading instead
 */

import {
  Breadcrumb,
  type BreadcrumbProps,
} from '@/components/navigation/breadcrumb'
import {
  SearchField,
  type SearchFieldProps,
} from '@/components/inputs/fields/cmp/search-field'

type BreadcrumbBarProps = {
  /** The trail, left to right: 2 to 6 levels. The last is the current
   *  page. */
  items: BreadcrumbProps['items']
  /** Shown in the empty search, and its name for a screen reader. Name
   *  what is searched, such as "Search components, tokens, issues". */
  searchPlaceholder: SearchFieldProps['placeholder']
  /** The search text. Leave it out and the search holds its own. */
  searchValue?: string
  /** Fires with the search text as it changes, cleared included. */
  onSearchValueChange?: (value: string) => void
  /** The keyboard shortcut that reaches the search, such as
   *  `['⌘', 'K']`, shown on the field's trailing edge. */
  searchShortcut?: SearchFieldProps['shortcut']
}

/* The bar's layout is fixed: the trail on the left, the search on the
 * right, 384px wide. It takes no children, so the layout is not a slot. */
function BreadcrumbBar({
  items,
  searchPlaceholder,
  searchValue,
  onSearchValueChange,
  searchShortcut,
}: BreadcrumbBarProps) {
  return (
    <header
      data-slot="breadcrumb-bar"
      className="bg-primary border-primary border-b-0.75 flex h-14 shrink-0 items-center justify-between gap-4 border-solid px-4"
    >
      <Breadcrumb items={items} />
      <div className="w-96">
        <SearchField
          placeholder={searchPlaceholder}
          value={searchValue}
          onValueChange={onSearchValueChange}
          shortcut={searchShortcut}
        />
      </div>
    </header>
  )
}

export { BreadcrumbBar, type BreadcrumbBarProps }
