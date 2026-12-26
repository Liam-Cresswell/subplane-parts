import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

import {
  ANIMATIONS,
  BACKGROUND_COLOURS,
  BORDER_COLOURS,
  BORDER_WIDTHS,
  EASINGS,
  FADES,
  FLOATS,
  GRID_COLUMNS,
  ICON_COLOURS,
  LAYERS,
  LOGO_COLOURS,
  OPACITIES,
  OVERLAYS,
  PINS,
  SHADOWS,
  SINGLE_CLASSES,
  TEXT_COLOURS,
  TEXT_STYLES,
  type SingleClass,
} from './foundations-classes'

/* tailwind-merge doesn't ship knowledge of the classes
 * `foundations/foundations.css` makes. Without this config, classes like
 * `bg-primary`, `text-success`, `border-0.75`, and `border-primary`
 * confuse the merger — it sees `border-X`-shaped strings and can't tell
 * which is a width and which is a colour, so it dedupes them and one
 * silently disappears.
 *
 * The fix: register every class the file makes, by its kind, as either an
 * extension of an existing tailwind-merge group (so our class conflicts
 * with stock Tailwind classes of the same kind) or as a group of its own.
 *
 * No class is typed in here. Every list comes from
 * `./foundations-classes`, which `platform/scripts/generate-merge-classes.ts`
 * writes from `foundations.css`: add a class to the file and run the
 * script. A corner's size (`rounded-md`), a length of time
 * (`duration-200`) and a spacing step (`p-4`) are read rightly by their
 * shape and need no list.
 */

type CustomClassGroupIds =
  | 'custom-icon'
  | 'logo-color'
  | 'overlay'
  | 'fade'
  | 'floating'
  | 'pin'
  | SingleClass

const twMerge = extendTailwindMerge<CustomClassGroupIds>({
  extend: {
    classGroups: {
      /* ---- Colour, by what it paints -------------------------------
       * Each extends tailwind-merge's own group, so only one of a kind
       * wins, against ours and against a stock Tailwind class. */
      'bg-color': [{ bg: BACKGROUND_COLOURS }],
      'text-color': [{ text: TEXT_COLOURS }],
      'border-color': [{ border: BORDER_COLOURS }],
      /* ---- Border widths -------------------------------------------
       * tailwind-merge already knows border-w, per side; without our
       * widths it does not recognise `border-0.75` and friends as one. */
      'border-w': [{ border: BORDER_WIDTHS }],
      'border-w-t': [{ 'border-t': BORDER_WIDTHS }],
      'border-w-b': [{ 'border-b': BORDER_WIDTHS }],
      'border-w-l': [{ 'border-l': BORDER_WIDTHS }],
      'border-w-r': [{ 'border-r': BORDER_WIDTHS }],
      'border-w-x': [{ 'border-x': BORDER_WIDTHS }],
      'border-w-y': [{ 'border-y': BORDER_WIDTHS }],
      shadow: [{ shadow: SHADOWS }],
      'grid-cols': [{ 'grid-cols': GRID_COLUMNS }],
      z: [{ z: LAYERS }],
      /* ---- Icon and logo colours -----------------------------------
       * `icon-*` sets an icon's `color`, read through currentColor by its
       * strokes and fills; `logo-*` sets one of a logo's own colours.
       * Groups of their own: neither is a stock Tailwind kind. */
      'custom-icon': [{ icon: ICON_COLOURS }],
      'logo-color': [{ logo: LOGO_COLOURS }],
      animate: [{ animate: ANIMATIONS }],
      opacity: [{ opacity: OPACITIES }],
      ease: [{ ease: EASINGS }],
      /* The text styles sit in tailwind-merge's font-size group, so one
       * text style replaces another and never a text colour. */
      'font-size': [{ text: TEXT_STYLES }],
      /* ---- Families of whole class names ---------------------------
       * A wash over an element, a fade at an edge, a float over the page
       * and a pin while content scrolls: one of each family wins. */
      overlay: OVERLAYS,
      fade: FADES,
      floating: FLOATS,
      pin: PINS,
      /* ---- Classes that are each a kind of their own --------------- */
      ...SINGLE_CLASSES,
    },
    conflictingClassGroups: {
      /* A float sets `position`, so it replaces a position class and a
       * pin; a pin sets `position` and `top`, so it replaces those and a
       * float. */
      floating: ['position', 'pin'],
      pin: ['position', 'top', 'floating'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
