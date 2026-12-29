/**
 * Breadcrumb
 * A trail of links from the top level down to the current page.
 *
 * Level: component
 *
 * When to use:
 * - A detail page reached from a list, where the user needs a one-click path back to the list and any ancestor sections
 * - A nested settings or admin page several levels deep in the page hierarchy
 *
 * When not to use:
 * - Switching between related views or filters on the same page — use SegmentedControl instead
 * - Primary product navigation — use MenuGroup instead
 */

import * as React from 'react'
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs,
  Link,
} from 'react-aria-components'
import { cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import type { Bounded } from '@/lib/bounded'

type BreadcrumbItem = {
  /** Display label — the exact page or section title. */
  label: string
} & (
  | {
      /** URL for this level, which makes it a link. */
      href: string
      /** Optional click handler. Useful when the consumer intercepts
       *  navigation (e.g. hands off to a client-side router via
       *  `e.preventDefault()` + `navigate(href)`). The link keeps its
       *  `href` so middle-click and right-click → "open in new tab" still
       *  work. It is handed the click event React Aria's Link hands. */
      onClick?: (event: React.MouseEvent<Element>) => void
    }
  | {
      /* A level with no address is not a link: the current page, or a
       * level the trail only names. Nothing on it can be clicked. */
      href?: never
      onClick?: never
    }
)

type BreadcrumbProps = {
  /** The trail levels, rendered left to right: 2 to 6. The last item is
   *  the current page. */
  items: Bounded<BreadcrumbItem, 2, 6>
}

/* Crumb emphasis. The first crumb is the product/section root and gets
 * the primary colour so the user's anchor in the hierarchy reads first;
 * the weight is the label's own, with nothing on top.
 * Intermediate and last crumbs stay at the secondary colour the list sets. */
const crumbVariants = cva([], {
  variants: {
    isFirst: {
      true: 'text-label-lg text-primary',
      false: '',
    },
  },
  defaultVariants: { isFirst: false },
})

/* The mark between two levels, after each crumb's link but the current
 * page's, in the crumb's own list item: React Aria's trail holds only its
 * crumbs. */
const separator = (
  <span aria-hidden="true" className="text-tertiary select-none">
    ›
  </span>
)

function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="breadcrumb" data-slot="breadcrumb">
      <Breadcrumbs className="text-label-lg text-secondary flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const id = `${item.label}-${i}`
          /* React Aria's Breadcrumb marks the last crumb as the current
           * page: its Link takes aria-current="page" and is disabled, drawn
           * as no link. A level with no href is disabled the same way, and
           * links nowhere; isDisabled is left unset, never false, on a level
           * with an href, so React Aria's own disabling of the current page
           * stands. */
          return (
            <AriaBreadcrumb
              key={id}
              id={id}
              className="inline-flex items-center gap-1.5"
            >
              {({ isCurrent }) => (
                <>
                  <Link
                    href={isCurrent ? undefined : item.href}
                    onClick={item.onClick}
                    isDisabled={item.href === undefined || undefined}
                    className={cn(
                      'text-secondary state-hover:text-primary inline-flex items-center gap-1.5 rounded-sm',
                      crumbVariants({ isFirst: i === 0 }),
                    )}
                  >
                    {item.label}
                  </Link>
                  {isCurrent ? null : separator}
                </>
              )}
            </AriaBreadcrumb>
          )
        })}
      </Breadcrumbs>
    </nav>
  )
}

export { Breadcrumb, type BreadcrumbProps, type BreadcrumbItem }
