/**
 * foundations-classes — the classes foundations.css makes that the merging
 * helper registers, one list a kind.
 *
 * Written by platform/scripts/generate-merge-classes.ts from
 * ds/foundations/foundations.css. Never edit it by hand: change the
 * foundations file and run the script. The commit gate refuses a list
 * that differs from the file.
 *
 * Use: the merging helper's config in ./utils.ts names each list.
 */

/** bg- */
export const BACKGROUND_COLOURS: string[] = [
  'primary',
  'secondary',
  'tertiary',
  'brand-strong',
  'focus',
  'button',
  'code',
  'content',
  'input',
  'inverse',
  'neutral',
  'panel',
  'sunken',
  'success-strong',
  'success-weak',
  'warning-strong',
  'warning-weak',
  'danger-strong',
  'danger-strong-hover',
  'danger-weak',
  'info-strong',
  'info-weak',
  'transparent',
  'scrollbar',
  'scrollbar-hover',
]

/** text-, a colour */
export const TEXT_COLOURS: string[] = [
  'primary',
  'secondary',
  'tertiary',
  'brand',
  'inverse',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
]

/** border-, a colour */
export const BORDER_COLOURS: string[] = [
  'primary',
  'secondary',
  'tertiary',
  'brand',
  'focus',
  'success-weak',
  'warning-weak',
  'danger-strong',
  'danger-weak',
  'info-weak',
  'transparent',
]

/** border-, a width, on every side or one */
export const BORDER_WIDTHS: string[] = [
  '0',
  '0.75',
  '0.8',
  '0.875',
  '1',
  '1.25',
  '1.5',
  '2',
]

/** icon- */
export const ICON_COLOURS: string[] = [
  'primary',
  'secondary',
  'tertiary',
  'brand',
  'inverse',
  'neutral',
  'success',
  'warning',
  'danger',
  'info',
]

/** logo-, a colour */
export const LOGO_COLOURS: string[] = [
  'claude-1',
  'cursor-1',
  'github-1',
  'gitlab-1',
  'gitlab-2',
  'gitlab-3',
  'jira-1',
  'jira-2',
  'linear-1',
  'react-1',
  'slack-1',
  'slack-2',
  'slack-3',
  'slack-4',
  'subplane-1',
  'subplane-2',
  'subplane-3',
]

/** overlay-, whole */
export const OVERLAYS: string[] = [
  'overlay-hover',
  'overlay-hover-inverse',
  'overlay-scrim',
  'overlay-selected',
]

/** shadow- */
export const SHADOWS: string[] = ['none', 'xs', 'sm', 'md', 'lg']

/** animate- */
export const ANIMATIONS: string[] = [
  'pop-in',
  'pop-out',
  'nudge-in',
  'slide-in',
  'slide-out',
  'rise-in',
  'scrim-in',
  'scrim-out',
  'spin',
  'ping',
]

/** opacity- */
export const OPACITIES: string[] = ['disabled']

/** ease- */
export const EASINGS: string[] = ['in-out']

/** z- */
export const LAYERS: string[] = ['pinned', 'overlay']

/** grid-cols- */
export const GRID_COLUMNS: string[] = ['cards']

/** text-, a text style */
export const TEXT_STYLES: string[] = [
  'heading-2xs',
  'heading-xs',
  'heading-sm',
  'heading-md',
  'heading-lg',
  'label-sm',
  'label-md',
  'label-lg',
  'label-sm-mono',
  'label-md-mono',
  'label-lg-mono',
  'body-sm',
  'body-md',
  'body-lg',
  'body-xl',
  'body-sm-mono',
]

/** fade-, whole */
export const FADES: string[] = ['fade-scroll', 'fade-end']

/** float-, whole */
export const FLOATS: string[] = [
  'float-centre',
  'float-side',
  'float-bottom',
  'float-over',
  'float-pointer',
]

/** pin-, whole */
export const PINS: string[] = ['pin-top']

/** The names of the classes that are each a kind of their own. */
export type SingleClass =
  | 'logo-inverse'
  | 'transparency-grid'
  | 'focus-whole'
  | 'focus-inside'
  | 'shimmer-text'

/** Each class that is a kind of its own, as a group holding itself. */
export const SINGLE_CLASSES: Record<SingleClass, string[]> = {
  'logo-inverse': ['logo-inverse'],
  'transparency-grid': ['transparency-grid'],
  'focus-whole': ['focus-whole'],
  'focus-inside': ['focus-inside'],
  'shimmer-text': ['shimmer-text'],
}
