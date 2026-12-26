# Rules

These are Subplane's standards that apply to building the compact table and its cells. Subplane holds every component to them. They are written for Subplane's React code, so read each as a standard to meet in your own stack, not as tooling that will run: where a rule names a Subplane file, folder, hook or check, that part does not apply to you.

29 standards are kept, from the components, accessibility, documentation and foundations areas. 18 were left out:

- The shape of the foundations file (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Raw values and their aliases (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Using and adding classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- How a class is written (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Descriptions in the foundations file (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Colour classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Type classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- The shortest form of a class (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Gap classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Stroke classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Stacking classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Layout width classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Shadow classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Opacity classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Fade classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Motion classes (foundations): it is about how Subplane writes its own foundations file; your design system has its own.
- Controls are built from React Aria's parts (accessibility): it names React Aria, which only works in React.
- Each page has one `<h1>`, one `<main>`, no other heading (accessibility): it is about whole pages, not components.

## Contents

- Components
  - Only the system's named values
  - Every component is a base, a component or a pattern
  - A look comes from rendering its component
  - `type` names a component's versions
  - `size` says how big the whole component is
  - `variant` says how important an action is
  - State comes from props and the person
  - `tone` sets a component's semantic colour
  - `selected` says whether it is the chosen one
  - `position` says where a thing sits
  - `placement` says where a thing that opens appears
  - `value`, `selected` and `open` come with their start and event
  - Unused props are deleted
  - Props use the web's names
  - Options are named for what they show
  - Text props use the shared names
  - Events name what they report
  - Dependent props use a discriminated union
  - A component controls its own element
  - Every setting is its own line in the component's props
- Accessibility
  - Focus moves in reading order
  - Every control shows the focus ring
  - Every control and picture has a name
  - Every meaning a component shows reaches a screen reader
- Documentation
  - Every component has a JSDoc
  - Write a component's JSDoc
  - A comment says why the code is as it is
- Foundations
  - Placing motion and transitions
  - State names


# Components

## Only the system's named values (`s-782ss9`)

The system's named values are the classes `foundations.css` declares: the one place a component takes a colour, a size or any other value from. Use it whenever a component is styled.

Code example:

```
// The shape. Write a component's styles this way and no other.
import type { CSSProperties } from 'react'
import { Meter } from 'react-aria-components'

type UsageMeterProps = {
  label: string
  value: number
}

export function UsageMeter({ label, value }: UsageMeterProps) {
  return (
    <Meter aria-label={label} value={value} className="bg-secondary block p-1">
      {({ percentage }) => <div className="bg-brand-strong h-2 w-(--fill)" style={{ '--fill': `${percentage}%` } as CSSProperties} />}
    </Meter>
  )
}
```

Also checked: No value is typed into an attribute that draws a line, such as `strokeWidth={2}`, or into a stylesheet beside the component; an inline style sets only a variable its classes read, and one holding a value is refused once, as the inline style; nothing takes `currentColor` or `text-current`; `dark:` picks no colour; a class reads only a variable the component or a library sets, such as `w-(--fill)`; anything in a class's brackets is left to “Using and adding classes”; the icon set's own files are left alone; and a system off Tailwind 4 is left to “Tailwind 4 or newer”.

## Every component is a base, a component or a pattern (`s-mwgsdm`)

A level is a component's place in its family: a base the family's components are built on, a component placed on a screen, or a pattern that puts components together. Use it whenever a component's file sits in the components or layouts folders.

Code example:

```
// The words. A level is one of these.
type Level =
  | 'base'      // shared parts a family of components is built on, never placed on a screen itself
  | 'component' // a finished piece placed on a screen
  | 'pattern'   // several components put together into one larger finished piece

// The shape. Write levels this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
// data-display/tile/bse/tile-base.tsx
/**
 * TileBase
 * The box every tile is drawn in.
 *
 * Level: base
 *
 * When to use:
 * - Use when building a kind of tile
 *
 * When not to use:
 * - Do not use for showing a tile on a screen. Use Tile.
 */
type TileBaseProps = { label: string }

export function TileBase({ label }: TileBaseProps) { // fixed: `Base` at the end of a base's name, and of no other
  return <span className="rounded-md p-2">{label}</span>
}

// data-display/tile/cmp/tile.tsx
/**
 * Tile
 * One short label in a box.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing one short label on its own
 *
 * When not to use:
 * - Do not use for several labels side by side. Use TileGrid.
 */
import { TileBase } from '../bse/tile-base'

type TileProps = { label: string }

export function Tile({ label }: TileProps) {
  return <TileBase label={label} />
}

// data-display/tile/ptn/tile-grid.tsx
/**
 * TileGrid
 * Tiles laid out in a grid.
 *
 * Level: pattern
 *
 * When to use:
 * - Use when showing several short labels side by side
 *
 * When not to use:
 * none
 */
import { Tile } from '../cmp/tile'

type TileGridProps = { items: { id: string; label: string }[] }

export function TileGrid({ items }: TileGridProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((item) => <Tile key={item.id} label={item.label} />)}
    </div>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: Each `Level:` line holds one of the words; a family, the components in one folder directly under a group's folder, such as `data-display/tile/`, stays loose while all share one level, and otherwise puts each in `bse/`, `cmp/` or `ptn/`, none loose and no level folder empty; a file that is no component, such as a helper, is left alone; a prop that each component built on a base, two or more, hands straight to the base under its own name is held by the base, and a prop a component draws itself or hands elsewhere is left alone; a missing JSDoc or `Level:` line is left to “Every component has a JSDoc”; and a standard about what a person sees or does checks a base through the component built on it.

## A look comes from rendering its component (`s-o5iets`)

Another component's look is the styles it keeps for its own elements, and a component gets that look only by rendering the one that keeps it. Use it whenever a component draws something another component already draws, such as a button or a panel's frame.

Code example:

```
// The shape. Write a look another component has this way and no other.
import { Button } from 'react-aria-components'

type CloseButtonProps = {
  label: string
  onClick?: () => void
}

export function CloseButton({ label, onClick }: CloseButtonProps) {
  return <Button className="bg-secondary text-primary" onPress={onClick}>{label}</Button>
}

type NoticeProps = {
  label: string
  onClose?: () => void
}

export function Notice({ label, onClose }: NoticeProps) {
  return (
    <div role="status" className="flex">
      <p>{label}</p>
      <CloseButton label="Close" onClick={onClose} />
    </div>
  )
}
```

Also checked: A style is classes kept under a name ending `Classes`, `Variants`, `ClassName` or `Styles`, or made by a builder such as `cva`; no component puts another's style on its own element, however it reaches it, but one built on a base, by rendering it or sitting in its family's folder, may use the base's; classes of a component's own that it hands to the `className` of a base of its family, or puts on one of React Aria's parts it draws, borrow nothing, and which component may take `className` is left to “A component controls its own element”; a style in a file of its own serves the one component the file is named for, such as `tag.styles.ts`; a lookup read for a `tone`, `size`, `variant` or `position` the component does not hand on is left to that prop's standard, and one read for two props is left alone; and the class joiner `cn` is left alone.

## `type` names a component's versions (`s-kdgfr6`)

`type` is the prop for a component's versions: versions that differ in what they show, what they do or which props they take. Use it whenever a component comes in more than one such version.

Code example:

```
// The shape. Write type this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
type PanelProps =
  | { type?: 'summary'; label: string; description?: never } // fixed: `type?:` in the version drawn when nothing is set
  | { type: 'detail'; label: string; description: string }

export function Panel({ type = 'summary', label, description }: PanelProps) { // fixed: `type = '…'`, the word of the version with `?`
  return (
    <section data-type={type}>
      <strong>{label}</strong>
      <p>{description}</p>
    </section>
  )
}

// The second shape: versions that take the same props.
type TabProps = {
  type?: 'underline' | 'segment'                    // fixed: `type:` without `?` where it is required
  label: string
}

export function Tab({ type = 'underline', label }: TabProps) { // fixed: `type = '…'`, or `type` alone where it is required
  return <span data-type={type}>{label}</span>
}

// The third shape: versions that take the same props and each read their own entry of a lookup.
const typeParts = {
  underline: { label: 'Underline' },
  segment: { label: 'Segment' },
}

type PillProps = {
  type: keyof typeof typeParts                     // fixed: `keyof typeof` a lookup written in this file, never its keys written out again; `type?:` where it has a default
}

export function Pill({ type }: PillProps) {      // fixed: `type`, or `type = '…'` where it has a default
  const { label } = typeParts[type]
  return <span data-type={type}>{label}</span>
}

// The fourth shape: a component named for a button, whose `type` is the web's own.
import { Button } from 'react-aria-components'

type SendButtonProps = {
  type?: 'button' | 'submit'                        // fixed
  label: string
}

export function SendButton({ type = 'button', label }: SendButtonProps) { // fixed: `type = 'button'`
  return <Button type={type}>{label}</Button>
}
```

The script checks every line marked fixed in the code.

Also checked: `type`'s words are not all words of `variant`, `size` or `tone`; no prop is named after `type`, such as `cardType`; two shapes of a props type that hold no `type`, and what tells any two shapes apart, are left to “Dependent props use a discriminated union”; and a component named for a button, such as `ButtonBase`, is held only to the fourth shape.

## `size` says how big the whole component is (`s-iw7eww`)

`size` is the prop for how big the whole component is, as a named step. Use it whenever a component can be drawn at more than one size.

Code example:

```
// The words. A size is one of these.
// The steps, smallest to largest
type Size =
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'

// The shape. Write size this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
const sizeClasses = {
  sm: 'size-6',
  md: 'size-8',
}

type TileProps = {
  size?: keyof typeof sizeClasses                      // fixed: `size`, typed by its lookup's keys, a `cva` table's or its words written out; `size:` without `?` where it is required
}

export function Tile({ size = 'md' }: TileProps) {     // fixed: `size = '…'`, or `size` alone where it is required
  return <span className={sizeClasses[size]} />
}

// The second shape: a component built on a base hands `size` to the base, which holds its looks.
// The base, TileBase: its doc comment says `Level: base`. A group that repeats one component hands it on the same way.
const sizeClasses = {
  sm: 'size-6',
  md: 'size-8',
}

type TileBaseProps = {
  size?: keyof typeof sizeClasses
}

export function TileBase({ size = 'md' }: TileBaseProps) { // fixed: `size = '…'`
  return <span className={sizeClasses[size]} />
}

type PhotoTileProps = {
  size?: TileBaseProps['size']                         // fixed: the base's own `size`, or the repeated component's own
}

export function PhotoTile({ size }: PhotoTileProps) {
  return <TileBase size={size} />                      // fixed: `size={size}`, to its base or the component it repeats alone
}

// The third shape: the looks held in a `cva` table keyed by `size`.
import { cva, type VariantProps } from 'class-variance-authority'

const thumbVariants = cva('inline-flex', {
  variants: { size: { sm: 'size-6', md: 'size-8' } },
})

type ThumbProps = {
  size?: NonNullable<VariantProps<typeof thumbVariants>['size']> // fixed: a line of its own, from the table or with its words written out
}

export function Thumb({ size = 'md' }: ThumbProps) { // fixed: `size = '…'`
  return <span className={thumbVariants({ size })} />
}
```

The script checks every line marked fixed in the code.

Also checked: Every word `size` offers is one of the words, whether a lookup's key, a `cva` table's key or a word its type writes out, each with a different style; its styles sit in a lookup of its own file that it is read by, under any name, or in a `cva` table of its own file keyed by it; a `size` that decides a style together with another prop is left alone for its lookup and type, and its words are still the words; no prop picks a size for one part, such as `iconSize`; nothing that sets how big the component is, such as `width`, takes a number; how big a thing the component shows is, such as a picture's `{ width: number; height: number }`, is left to “Every setting is its own line in the component's props”; and a count, such as `pageSize`, is left alone.

## `variant` says how important an action is (`s-byki6c`)

`variant` is the prop for how important an action is beside the others near it. Use it whenever something a person presses can be drawn at more than one level of importance.

Code example:

```
// The words. A variant is one of these.
type Variant =
  | 'primary'    // the main action, at most one in view
  | 'secondary'  // medium emphasis, for an action that matters but is not the main one
  | 'tertiary'   // low emphasis, for a less important action
  | 'quaternary' // the least emphasis, for an action that should barely show

// The shape. Write variant this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'

const variantClasses = {
  primary: 'bg-brand-strong text-inverse',
  secondary: 'bg-secondary text-primary',
}

type ActionProps = {
  variant?: keyof typeof variantClasses                        // fixed: `variant?:`, typed by its lookup's keys, a `cva` table's or its words written out
}

export function Action({ variant = 'primary' }: ActionProps) { // fixed: `variant = 'primary'`, or another word where it offers no `primary`
  return <Button className={variantClasses[variant]} />
}

// The second shape: a component built on a base hands `variant` to the base, which holds its looks.
// The base, ActionBase: its doc comment says `Level: base`. A group that repeats one component hands it on the same way.
import { Button } from 'react-aria-components'

const variantClasses = {
  primary: 'bg-brand-strong text-inverse',
  secondary: 'bg-secondary text-primary',
}

type ActionBaseProps = {
  variant?: keyof typeof variantClasses
}

export function ActionBase({ variant = 'primary' }: ActionBaseProps) { // fixed: `variant = 'primary'`, or another word where it offers no `primary`
  return <Button className={variantClasses[variant]} />
}

type SaveActionProps = {
  variant?: ActionBaseProps['variant']                         // fixed: the base's own `variant`, or the repeated component's own
}

export function SaveAction({ variant }: SaveActionProps) {
  return <ActionBase variant={variant} />                      // fixed: `variant={variant}`, to its base or the component it repeats alone
}

// The third shape: the looks held in a `cva` table keyed by `variant`.
import { cva, type VariantProps } from 'class-variance-authority'
import { Button } from 'react-aria-components'

const nudgeVariants = cva('inline-flex', {
  variants: { variant: { primary: 'bg-brand-strong text-inverse', secondary: 'bg-secondary text-primary' } },
})

type NudgeProps = {
  variant?: NonNullable<VariantProps<typeof nudgeVariants>['variant']> // fixed: a line of its own, from the table or with its words written out
}

export function Nudge({ variant = 'primary' }: NudgeProps) { // fixed: `variant = '…'`
  return <Button className={nudgeVariants({ variant })} />
}
```

The script checks every line marked fixed in the code.

Also checked: Every word `variant` offers is one of the words, whether a lookup's key, a `cva` table's key or a word its type writes out, each with a different style; its styles sit in a lookup of its own file that it is read by, under any name, or in a `cva` table of its own file keyed by it; `variant` is offered only by a component in the actions group, or by one that hands it unchanged to one; and a `variant` that decides a style together with another prop is left alone for its lookup and type, and its words are still the words.

## State comes from props and the person (`s-4g1jc3`)

A state is a condition a component is in for now, set by its own prop or caused by the person using it. Use it whenever a component can be disabled or show work under way, or changes while a person hovers over, focuses or presses it.

Code example:

```
// The words. A state a prop sets is one of these.
type StateByProp =
  | 'disabled'   // it cannot be used right now; off unless set
  | 'processing' // work is under way, whether a person or the system started it; off unless set

// The words. A state the person causes is one of these.
type StateByPerson =
  | 'hover'   // the pointer is over it
  | 'focus'   // it was reached with the keyboard
  | 'pressed' // it is held down

// The shape. Write state this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'
import { Tooltip } from '@/components/data-display/tooltip'

type ToggleProps = {
  processing?: boolean                            // fixed
} & (
  | { disabled?: false; disabledReason?: never }  // fixed
  | { disabled: true; disabledReason: string }    // fixed
)

export function Toggle({ disabled, disabledReason, processing }: ToggleProps) {
  const control = <Button isDisabled={disabled} isPending={processing}>Save</Button> // fixed: `isDisabled={disabled}` on React Aria's part, or `disabled={disabled}` on a plain element, on every control it draws
  return disabledReason ? <Tooltip label={disabledReason}><span className="inline-flex">{control}</span></Tooltip> : control // fixed: the reason in the one Tooltip, opened from a plain element round the control, never from the control itself
}

// The second shape: the reason handed to the control or base the system gives, whose holder shows it.
import { TextArea } from 'react-aria-components'
import { FieldBase } from '@/components/inputs/fields/bse/field-base'

type NoteFieldProps = {
  label: string
} & (
  | { disabled?: false; disabledReason?: never }  // fixed
  | { disabled: true; disabledReason: string }    // fixed
)

export function NoteField({ label, disabled, disabledReason }: NoteFieldProps) {
  return <FieldBase label={label} labelPosition="top" disabled={disabled} disabledReason={disabledReason}><TextArea /></FieldBase> // fixed: `disabled={disabled}` and `disabledReason={disabledReason}`, handed on
}
```

The script checks every line marked fixed in the code.

Also checked: No prop is named `state`, or for a state the person causes, such as `hovered`; a control is one of React Aria's parts that takes `isDisabled`, such as `Button`, a component of the system that takes `disabled`, or a plain `button`, `input`, `select` or `textarea` where “Controls are built from React Aria's parts” leaves one plain; a control given a `disabled` of another value, or a spread, is left alone; no control is made unusable with `aria-disabled`, with `readOnly` or `isReadOnly` read from `disabled`, or with `isPending` read from `disabled`, and none is kept in the Tab order by a `tabIndex` read from `disabled`; a `readOnly` of a field's own, and `processing` handed to `isPending`, are left alone; a base may take `disabled` with no `disabledReason`; a name with `is` in front, such as `isDisabled`, is left to “Props use the web's names”; and how each state is styled is left to “State names”.

## `tone` sets a component's semantic colour (`s-1fvw5d`)

`tone` is the prop for a component's semantic colour: what its colour means, not what it looks like. Use it whenever a component can appear in more than one semantic meaning.

Code example:

```
// The words. A tone is one of these.
type Tone =
  | 'brand'     // an element in the brand's own colour
  | 'default'   // the plain one, with no meaning beyond being there
  | 'info'      // something new to see, with no judgement
  | 'success'   // something complete, healthy or passing, or a success status
  | 'warning'   // something that needs attention, or a warning status
  | 'danger'    // something failed or in error, an error status, or an action that can't be undone
  | 'primary'   // the standard ink of an icon or of words
  | 'secondary' // ink one step back, or a to-do status
  | 'tertiary'  // the quietest ink, for what a reader should not stop on
  | 'inverse'   // ink on a high-contrast ground, in light and dark mode
  | 'inherit'   // the colour the element wrapped round an icon sets, for an icon that takes the colour of what is around it

// The shape. Write tone this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
const toneClasses = {
  default: 'bg-neutral',
  danger: 'bg-danger-weak',
}

type TagProps = {
  tone?: keyof typeof toneClasses                      // fixed: `tone`, typed by its lookup's keys, a `cva` table's or its words written out; `tone:` without `?` where it is required
}

export function Tag({ tone = 'default' }: TagProps) {  // fixed: `tone = '…'`, or `tone` alone where it is required
  return <span className={toneClasses[tone]} />
}

// The second shape: an icon that takes the colour of the element wrapped round it.
import { Button } from 'react-aria-components'
import { CloseIcon, type GlyphComponent } from '@/assets/icons'

const toneClasses = {
  secondary: 'icon-secondary',
  inherit: '',                                         // fixed: `inherit`, in the icon's lookup alone
}

type IconProps = {
  icon: GlyphComponent
  tone: keyof typeof toneClasses
}

export function Icon({ icon: Glyph, tone }: IconProps) { // fixed: `tone`
  return <Glyph className={toneClasses[tone]} />
}

export function Action() {
  return (
    <Button aria-label="Close" className="group/action">
      <span className="icon-secondary group-state-hover/action:icon-primary"> {/* fixed: a colour at rest */}
        <Icon icon={CloseIcon} tone="inherit" />        {/* fixed: `tone="inherit"` */}
      </span>
    </Button>
  )
}

// The third shape: a component built on a base hands `tone` to the base, which holds its looks.
// The base, PillBase: its doc comment says `Level: base`.
const toneClasses = {
  default: 'border-primary',
  danger: 'border-danger-strong',
}

type PillBaseProps = {
  tone?: keyof typeof toneClasses
}

export function PillBase({ tone = 'default' }: PillBaseProps) { // fixed: `tone = '…'`
  return <span className={toneClasses[tone]} />
}

type StatusPillProps = {
  tone?: PillBaseProps['tone']                         // fixed: the base's own `tone`, without `?` where it is required
}

export function StatusPill({ tone }: StatusPillProps) {
  return <PillBase tone={tone} />                      // fixed: `tone={tone}`, to its base alone, or to the component a group repeats
}

// The fourth shape: the looks held in a `cva` table keyed by `tone`.
import { cva, type VariantProps } from 'class-variance-authority'

const flagVariants = cva('inline-flex', {
  variants: { tone: { default: 'bg-neutral', danger: 'bg-danger-weak' } },
})

type FlagProps = {
  tone?: NonNullable<VariantProps<typeof flagVariants>['tone']> // fixed: a line of its own, from the table or with its words written out
}

export function Flag({ tone = 'default' }: FlagProps) { // fixed: `tone = '…'`
  return <span className={flagVariants({ tone })} />
}
```

The script checks every line marked fixed in the code.

Also checked: Every word `tone` offers is one of the words, whether a lookup's key, a `cva` table's key or a word its type writes out, each with a different style; its styles sit in a lookup of its own file that it is read by, under any name, or in a `cva` table of its own file keyed by it; a component may hand `tone` unchanged to a part it places, such as a tag it shows; a `tone` that decides a style together with another prop is left alone for its lookup and type, and its words are still the words; a group that repeats one component may hand `tone` to it unchanged, with no lookup of its own, typed as that component's own prop, such as `tone?: TagProps['tone']`; and a prop named for the one part it colours, such as `leadingStatusMark`, is left alone, except for `inherit`.

What the model reads: Each icon given `inherit` whose wrapper's classes the script could not follow, read in the file that draws it and in each file that draws that one.

The question: Does an element wrapped round the icon set the icon's colour when no state, such as hover or selection, applies?

## `selected` says whether it is the chosen one (`s-8l75ys`)

`selected` is the prop for whether a component is the chosen one: picked by a person, or the place they are. Use it whenever a component can be drawn as chosen and as not chosen, and no list round it holds the choice.

Code example:

```
// The shape. Write selected this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
type FilterChipProps = {
  selected?: boolean                            // fixed: `selected:` without `?` where it is required
}

export function FilterChip({ selected }: FilterChipProps) {
  return <span data-selected={selected || undefined} />
}

// The second shape: a control that can be partly chosen.
import { Checkbox } from 'react-aria-components'

type TickProps = {
  label: string
  selected?: boolean                            // fixed
  defaultSelected?: boolean
  indeterminate?: boolean                       // fixed: `indeterminate`, a second yes-or-no prop beside `selected`, for the partly chosen state
  onSelectedChange?: (selected: boolean) => void
}

export function Tick({ label, selected, defaultSelected, indeterminate, onSelectedChange }: TickProps) {
  return (
    <Checkbox className="focus-whole" isSelected={selected} defaultSelected={defaultSelected} isIndeterminate={indeterminate} onChange={onSelectedChange}>
      {label}
    </Checkbox>
  )
}

// The third shape: a component that hands `selected` on unchanged to another of the system's components, such as its base.
type CheckBaseProps = {
  selected?: boolean
}

export function CheckBase({ selected }: CheckBaseProps) {
  return <span data-selected={selected || undefined} />
}

type CheckFieldProps = {
  selected?: CheckBaseProps['selected']         // fixed: the own `selected` of the component it is handed to, without `?` where it is required
}

export function CheckField({ selected }: CheckFieldProps) {
  return <CheckBase selected={selected} />      // fixed: `selected={selected}`
}
```

The script checks every line marked fixed in the code.

Also checked: Nothing says whether a component is the chosen one under another name, such as `checked` or a yes-or-no `active`; nothing beside `selected` says it is partly chosen under another name than `indeterminate`, such as `mixed`; `selected` takes no default where `defaultSelected` is taken beside it; a `selected` a person changes, taken with `defaultSelected` or `onSelectedChange`, is left to “`value`, `selected` and `open` come with their start and event” for its start and its event; a component that places one of React Aria's rows, `MenuItem`, `ListBoxItem`, `GridListItem`, `TreeItem`, `Tab` or `Row`, takes no `selected` or `defaultSelected`, unless it also places the section or list round that row and reads them into its `selectedKeys` or `defaultSelectedKeys`; how the chosen one looks is left to “State names”; and a name with `is` in front, such as `isSelected`, is left to “Props use the web's names”.

## `position` says where a thing sits (`s-seqzg7`)

`position` is the prop for where a component or one of its parts sits, as a named place. Use it whenever a component can sit in more than one place in the screen's layout, or a part in more than one place inside it.

Code example:

```
// The words. A position is one of these.
type Position =
  | 'left'    // at or towards the left
  | 'right'   // at or towards the right
  | 'centred' // in the middle
  | 'top'     // above
  | 'bottom'  // below

// The shape. Write position this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
const positionClasses = {
  top: 'order-first',
  bottom: 'order-last',
}

type DockProps = {
  position?: keyof typeof positionClasses                  // fixed: `position?:`, typed by its lookup's keys, a `cva` table's or its words written out
}

export function Dock({ position = 'bottom' }: DockProps) { // fixed: `position = '…'`
  return <div className={positionClasses[position]} />
}

// The second shape: a part the component always draws, placed by a setting named for that part.
// A part that can be left out takes no `[part]Position`: it is two props, such as `leadingIcon?:` and `trailingIcon?:`.
import { RecordIcon } from '@/assets/icons'
import { Icon } from '@/components/data-display/icon'

const dotPositionClasses = {
  left: 'flex',
  right: 'flex flex-row-reverse',
}

type BeaconProps = {
  label: string
  dotPosition?: keyof typeof dotPositionClasses              // fixed: `[part]Position`, named for the part it places
}

export function Beacon({ label, dotPosition = 'left' }: BeaconProps) { // fixed: `dotPosition = '…'`
  return (
    <span className={dotPositionClasses[dotPosition]}>
      <Icon type="icon" icon={RecordIcon} tone="secondary" />
      {label}
    </span>
  )
}

// The third shape: a component built on a base hands `position` to the base, which holds its looks.
// The base, DockBase: its doc comment says `Level: base`. A group that repeats one component hands it on the same way.
const positionClasses = {
  top: 'order-first',
  bottom: 'order-last',
}

type DockBaseProps = {
  position?: keyof typeof positionClasses
}

export function DockBase({ position = 'bottom' }: DockBaseProps) { // fixed: `position = '…'`
  return <div className={positionClasses[position]} />
}

type ToolDockProps = {
  position?: DockBaseProps['position']                     // fixed: the base's own `position`, or the repeated component's own
}

export function ToolDock({ position }: ToolDockProps) {
  return <DockBase position={position} />                  // fixed: `position={position}`, to its base or the component it repeats alone
}

// The fourth shape: the looks held in a `cva` table keyed by `position`.
import { cva, type VariantProps } from 'class-variance-authority'

const railVariants = cva('inline-flex', {
  variants: { position: { top: 'order-first', bottom: 'order-last' } },
})

type RailProps = {
  position?: NonNullable<VariantProps<typeof railVariants>['position']> // fixed: a line of its own, from the table or with its words written out
}

export function Rail({ position = 'bottom' }: RailProps) { // fixed: `position = '…'`
  return <div className={railVariants({ position })} />
}
```

The script checks every line marked fixed in the code.

Also checked: Every word the prop offers is one of the words, whether a lookup's key, a `cva` table's key or a word its type writes out, each with a different style; its styles sit in a lookup of its own file that it is read by, under any name, or in a `cva` table of its own file keyed by it; a setting named for one part places a part the component always draws, such as `checkboxPosition`; a part that can be left out and sit on either side is two props, such as `leadingIcon?:` and `trailingIcon?:`, so `iconPosition` beside `icon?:` is refused; a setting named for one part may be left out with no default where leaving it out takes that part out of view and its words still reach a screen reader, as a field's `labelPosition`; a position that decides a style together with another prop is left alone for its lookup and type, and its words are still the words; a prop read into an element's `placement`, whatever its name, is left to “`placement` says where a thing that opens appears”; and a setting ending in `Position` that takes no fixed words, such as `scrollPosition`, is left alone.

## `placement` says where a thing that opens appears (`s-adi1ca`)

`placement` is the prop for where a thing that opens appears beside the element that opened it, in the behaviour library's own words. Use it whenever a page can choose which side of that element a component opens on.

Code example:

```
// The words. A placement is one of these.
// The side it opens on, then how it lines up along that side
type Placement =
  | 'top'          // above, centred on what opened it
  | 'top start'    // above, lined up with its leading edge
  | 'top end'      // above, lined up with its trailing edge
  | 'bottom'       // below, centred on what opened it
  | 'bottom start' // below, lined up with its leading edge
  | 'bottom end'   // below, lined up with its trailing edge
  | 'left'         // to the left, centred on what opened it
  | 'left top'     // to the left, lined up with its top edge
  | 'left bottom'  // to the left, lined up with its bottom edge
  | 'right'        // to the right, centred on what opened it
  | 'right top'    // to the right, lined up with its top edge
  | 'right bottom' // to the right, lined up with its bottom edge

// The shape. Write placement this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button, DialogTrigger, Popover } from 'react-aria-components'

type HintProps = {
  label: string
  description: string
  placement?: 'bottom start' | 'top start'               // fixed: `placement?:`, then the words it offers, written out, or the own `placement` of the system's component it is handed to
}

export function Hint({ label, description, placement = 'bottom start' }: HintProps) { // fixed: `placement = '…'`
  return (
    <DialogTrigger>
      <Button>{label}</Button>
      <Popover placement={placement}>{description}</Popover> {/* fixed: `placement={placement}`, or one word, such as `placement="top"`, where it always opens there */}
    </DialogTrigger>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: Every word a component offers, and every word it hands to the behaviour library's own `placement`, is one of the words; a `placement` field of a list's rows, such as one action's in a group, is held only to being handed on unchanged; no `align` is written on an element that opens, one given `placement` or a component that takes it, and no prop named `align` is read into one, beside `placement` or instead of it; an `align` that reaches nothing that opens, such as a stack's, is left alone; and a prop that reaches no `placement` is left alone, such as `sideOffset`, or a drawer's `position`, which “`position` says where a thing sits” holds.

## `value`, `selected` and `open` come with their start and event (`s-qnsw22`)

A value a person changes is a setting a page can set, start with `default…` and follow with `on…Change`, such as `value`, `selected`, `open` or `page`. Use it whenever a component takes `open`, a prop named `default…` or `on…Change`, or `value` or `selected` beside its event.

Code example:

```
// The shape. Write a value a person changes this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { useState } from 'react'
import { Button } from 'react-aria-components'

type StepperProps = {
  value?: number                          // fixed: `value`, `selected` or `open`, with `open` typed `boolean`
  defaultValue?: number                   // fixed: `default` and the setting's name, typed like it
  onValueChange?: (value: number) => void // fixed: `on`, the setting's name and `Change`, handed exactly the setting under its own name and type
}

export function Stepper({ value, defaultValue, onValueChange }: StepperProps) { // fixed: the setting with no `= …` here
  const [own, setOwn] = useState(defaultValue ?? 0)
  const shown = value ?? own
  const step = () => {
    setOwn(shown + 1)
    onValueChange?.(shown + 1)
  }
  return <Button onPress={step}>{shown}</Button>
}

// The second shape: a setting only a page changes, such as a modal's `open`, with no start.
import { Dialog, Heading, Modal } from 'react-aria-components'

type SheetProps = {
  open: boolean                         // fixed: the setting, required
  onOpenChange: (open: boolean) => void // fixed: its event, required
}

export function Sheet({ open, onOpenChange }: SheetProps) {
  return (
    <Modal isOpen={open} onOpenChange={onOpenChange}>
      <Dialog>
        <Heading slot="title">Details</Heading>
      </Dialog>
    </Modal>
  )
}

// The third shape: any other prop a person changes, taken with its start.
import { useState } from 'react'
import { Button } from 'react-aria-components'

type PagerProps = {
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void // fixed: `on`, the prop's name and `Change`, handed the new value under the prop's own name and type; without `?` where it is required
}

export function Pager({ page, defaultPage, onPageChange }: PagerProps) {
  const [own, setOwn] = useState(defaultPage ?? 1)
  const shown = page ?? own
  const next = () => {
    setOwn(shown + 1)
    onPageChange?.(shown + 1)
  }
  return <Button onPress={next}>{shown}</Button>
}
```

The script checks every line marked fixed in the code.

Also checked: A component that requires the setting or its event requires both, with no start; a base takes them as any component does; a component that hands `open`, its start or its event to React Aria's tooltip trigger, which opens on hover and on focus alone, takes none of the three; each may be typed as the same prop of the component it is handed to, such as `SliderBaseProps['onValueChange']`; `value` or `selected` alone, or its event alone, is left alone; any other prop taken with its `default…`, such as `page` with `defaultPage`, takes the event that reports its change, and a bare `onChange` names no prop; an event for something the component takes no prop for, such as `onSectionChange`, is left to “Events name what they report”; `selected`'s type and default are left to “`selected` says whether it is the chosen one”, whether each is read to “Unused props are deleted”, and a `?: never` shape to “Dependent props use a discriminated union”.

## Unused props are deleted (`s-0cj6nb`)

A component's props type is the list of what a page can set on it, and the component reads every prop in it. Use it whenever a component declares props.

Code example:

```
// The shape. Write every prop a component declares this way and no other.
type TagProps = {
  label: string
  description?: string
}

export function Tag({ label, description }: TagProps) {
  return (
    <span>
      {label}
      {description && <small>{description}</small>}
    </span>
  )
}
```

Also checked: Every prop the props type declares is read by the component, other than inside a warning such as `console.warn`, in `void` or under a new name nothing reads, such as `legacy: _legacy`; no prop's comment says `@deprecated`; a prop handed on whole, in a spread such as `{...rest}`, counts as read; and whether any page sets a prop is left alone.

## Props use the web's names (`s-etx4bw`)

A prop's name is the word a page sets it by, and where the web's own elements have a word for the same thing, such as `disabled` or `maxLength`, it is that word. Use it whenever a component declares props.

Code example:

```
// The shape. Write a prop's name this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'
import { Tooltip } from '@/components/data-display/tooltip'

type SaveButtonProps = {
  label: string
  onClick?: () => void
} & (
  | { disabled?: false; disabledReason?: never }
  | { disabled: true; disabledReason: string }
)

export function SaveButton({ label, onClick, disabled, disabledReason }: SaveButtonProps) {
  const control = <Button isDisabled={disabled} onPress={onClick}>{label}</Button> // fixed: the web's word on the outside, `disabled`, and React Aria's on its part alone, `isDisabled`
  return disabledReason ? <Tooltip label={disabledReason}><span className="inline-flex">{control}</span></Tooltip> : control
}
```

The script checks every line marked fixed in the code.

Also checked: No prop's name starts with `is` and a capital letter, such as `isOpen`; a prop handed unchanged to an attribute of the web's own elements takes that attribute's name; a prop handed unchanged to React Aria's `isDisabled`, `isReadOnly`, `isRequired`, `isInvalid` or `isSelected` on a part takes the web's word, such as `disabled`; a press handed to React Aria's `onPress` is left to “Events name what they report”; a prop handed to `checked` or `defaultChecked` is left to “`selected` says whether it is the chosen one”, and one handed to `role` or `tabIndex` to “Controls are built from React Aria's parts”; an attribute for styling, wiring or assistive tech, such as `className`, `id` or `aria-…`, is left alone; and other names are left to their own standards.

## Options are named for what they show (`s-uc76g7`)

An option is a prop for something a component works with or without: a part it shows or leaves out, such as an icon or a count, or a fact that is on or off, such as `fullWidth`. Use it whenever a component can do its job without a prop.

Code example:

```
// The shape. Write an option this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import type { GlyphComponent } from '@/assets/icons'
import { Icon } from '@/components/data-display/icon'

type TagProps = {
  label: string                // fixed: the main content, required
  leadingIcon?: GlyphComponent // fixed: an icon's place as `leading` or `trailing` in front, where it has one, and an icon typed `GlyphComponent`, required or not
  count?: number
  fullWidth?: boolean
  density?: 'compact' | 'roomy' // fixed: a pick of its own, its words written out or typed by the keys of a lookup in this file, and `density:` without `?` where it is required
}

export function Tag({ label, leadingIcon, count, fullWidth, density = 'roomy' }: TagProps) { // fixed: a pick of its own with its default, or alone where it is required
  return (
    <span data-full-width={fullWidth} data-density={density}>
      {leadingIcon && <Icon type="icon" icon={leadingIcon} tone="secondary" />}
      {label}
      {count}
    </span>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: No switch repeats whether another prop was given, such as `showName` beside `name`, or says it is not there, such as `hideLabel` or `decorative` beside `label`; no switch hides a part the component draws itself, such as `hideArrow`; no two switches are one choice, such as `primary` and `secondary`, or pick one value between them, nor sit one in each shape of a union that nothing else tells apart, such as `labelTop` and `labelLeft`; `selected` beside `indeterminate` is left to “`selected` says whether it is the chosen one”; no prop says only where the component sits among others, such as `last`; no prop beside a list draws its rows, such as `renderItem`; on any component but a base, an option set whole on another component, or as an element's `data-…` or `aria-…`, shares a word with it, such as `leadingLogo` set as `data-logo`, and no line is named for its place alone, such as `trailing`; a pick of the component's own, a prop no other standard names that picks between words, such as `density`, takes its words written out, or the keys of a lookup written in its own file, and a default or is required, and free text compared against fixed words is such a pick; a setting taken with its `default…` start, such as `value` beside `defaultValue`, and that start take no default and are left to “`value`, `selected` and `open` come with their start and event”; no pick takes a word for nothing, such as `none` or `unselected`, since leaving it out says that, and a word handed to one of React Aria's parts, such as its `selectionMode`, is left alone; `type`, `size`, `variant`, `tone`, `position`, `placement` and `selected` are each left to the standard that names it, for its words and how it is typed; a component's main content, such as `children`, `items` or `rows`, left optional, is the agents' to read; and other names are left to their own standards.

What the model reads: Each component the script lists as leaving its main content optional, such as `children`, `items` or `rows`, read in its own file: what it draws where that content goes when the prop is left out. An empty box, or nothing, in that place is no job done; a line of its own there, such as one saying there is nothing yet, is.

The question: Does the component still do its job with that prop left out?

## Text props use the shared names (`s-4lkyi6`)

A text prop is a prop that holds a component's words, or the value, record, link or picture it shows, under the one name each job has wherever it is a prop. Use it whenever a component takes a prop typed `string`, or a list whose rows hold one.

Code example:

```
// The words. A text prop's name is one of these.
type TextName =
  | 'label'          // the main words, or an icon-only control's name
  | 'description'    // a sentence that explains the label, shown with it
  | 'text'           // body copy that goes with the label, such as a paragraph
  | 'hint'           // help that stays beside a field while someone fills it in
  | 'error'          // what is wrong with a field's value
  | 'disabledReason' // why the component cannot be used
  | 'value'          // what a field holds, or which choice this is
  | 'defaultValue'   // how the value starts
  | 'id'             // which record this is
  | 'href'           // where a link goes
  | 'src'            // the address of a picture
  | 'placeholder'    // example text in an empty field, gone once someone types

// The shape. Write text props this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
type ViewListProps = {
  label: string                                                    // fixed: `label?:` where it can be left out
  description?: string                                             // fixed
  items: { value: string; label: string; description?: string }[]   // fixed: a row's fields by the same names, as many as it takes
}

export function ViewList({ label, description, items }: ViewListProps) {
  return (
    <section>
      <strong>{label}</strong>
      <p>{description}</p>
      <ul>
        {items.map((item) => (
          <li key={item.value}>
            {item.label}
            <small>{item.description}</small>
          </li>
        ))}
      </ul>
    </section>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: Every name but `value` and `defaultValue` is typed `string`, or as the same prop of the component it is handed to, such as `FieldBaseProps['hint']`; words cut off with `truncate`, a line clamp or `text-ellipsis` show whole in the one Tooltip on their own, where no state lifts the clamp, such as `expanded:line-clamp-none`, and no setting switches that on or off, such as `truncateTooltip`, nor a field of a list's rows, such as `truncate`; no other line of words is named for how its words look, nor in more than two words but for a part's setting, such as `tagLabel`, with the place it starts with, such as `trailing`, left out; an icon-only control's name is left to “Every control and picture has a name”, a `value`'s start and event to “`value`, `selected` and `open` come with their start and event”, and other names to their own standards.

## Events name what they report (`s-f3zzmu`)

An event is the prop a component calls to tell the page that something happened, named for what it reports. Use it whenever a component takes a function prop that hands nothing back.

Code example:

```
// The shape. Write events this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'

type FileRowProps = {
  label: string
  onClick?: () => void  // fixed: a press, where pressing is all it does; without `?` where it is required
  onRemove?: () => void // fixed: `on` in front of what happened
}

export function FileRow({ label, onClick, onRemove }: FileRowProps) {
  return (
    <li>
      <Button onPress={onClick}>{label}</Button>
      <Button onPress={onRemove}>Remove</Button>
    </li>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: An event for something the component takes no prop for, such as `onSectionChange`, is held to its `on` alone; the event that reports a prop's change, such as `onPageChange` or `onValueChange`, a bare `onChange`, and a prop's start are left to “`value`, `selected` and `open` come with their start and event”; nothing beside `onOpenChange` or `onToggle` reports the same opening or closing; no two events are called one after the other in one block with the same values; and other names are left to their own standards.

## Dependent props use a discriminated union (`s-oewp7p`)

A discriminated union is a props type made of several shapes, told apart by the value of one prop or by which part is passed. Use it whenever a component reads a prop only beside one value of another, or two optional parts fill one place.

Code example:

```
// The shape. Write props that depend on another this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'

type TagProps = { label: string } & (
  | { removable?: false; onRemove?: never }    // fixed: one value of `removable`, and `?: never` on what it does not take and the component takes apart where the props come in
  | { removable: true; onRemove: () => void }  // fixed: another value of `removable`
)

export function Tag({ label, removable, onRemove }: TagProps) {
  return <Button data-removable={removable} onPress={onRemove}>{label}</Button>
}

// The second shape: optional parts that fill one place.
import type { GlyphComponent } from '@/assets/icons'
import { Icon } from '@/components/data-display/icon'

type ChipProps =
  | { leadingIcon?: GlyphComponent; leadingLogo?: never } // fixed: one part, and `?: never` on every other
  | { leadingIcon?: never; leadingLogo?: string }         // fixed: the same for the next part

export function Chip({ leadingIcon, leadingLogo }: ChipProps) {
  return <span data-logo={leadingLogo}>{leadingIcon && <Icon type="icon" icon={leadingIcon} tone="secondary" />}</span>
}

// The third shape: two versions that each require a different prop.
type SourceProps =
  | { integration: string; fileName?: never } // fixed: `?: never` on what the other version requires, where no prop's value tells them apart
  | { integration?: never; fileName: string } // fixed

export function Source({ integration, fileName }: SourceProps) {
  return <span data-integration={integration}>{fileName}</span>
}
```

The script checks every line marked fixed in the code.

Also checked: The prop that tells the shapes apart is optional in one shape at most; where one prop's value tells the shapes apart, a shape leaves a prop it does not take unnamed only if the component takes that prop apart inside a branch, as “Every setting is its own line in the component's props” shows, never where the props come in; in props of one shape, no optional prop is read only beside one word of another prop or only where a switch is on; and in props of one shape, no two optional parts are named for one place, `leading`, `trailing`, `before` or `after`.

## A component controls its own element (`s-j9tjfx`)

A component's element is what it draws for a page, styled by the component's own props alone and reached only through React's `ref`. Use it whenever a component draws an element.

Code example:

```
// The shape. Write a component's element this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import type { Ref } from 'react'

const sizeClasses = {
  sm: 'h-6 px-2',
  md: 'h-8 px-3',
}

type TagProps = {
  label: string
  size?: keyof typeof sizeClasses
  ref?: Ref<HTMLSpanElement> // fixed: React's `ref`, typed `Ref<…>` for the element, where a page can reach it
}

export function Tag({ label, size = 'md', ref }: TagProps) {
  return <span ref={ref} className={sizeClasses[size]}>{label}</span>
}

// The second shape: a base, which takes `className` from the components of its own family.
// The base's file, tile/bse/tile-base.tsx: its doc comment says `Level: base`.
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TileBaseProps = {
  children: ReactNode
  className?: string // fixed: `className`, on a base alone
}

export function TileBase({ children, className }: TileBaseProps) {
  return <div className={cn('rounded-md p-3', className)}>{children}</div>
}

// tile/cmp/photo-tile.tsx, in the same family's folder
type PhotoTileProps = {
  label: string
}

export function PhotoTile({ label }: PhotoTileProps) {
  return <TileBase className="aspect-square">{label}</TileBase> // fixed: `className` handed to a base of the component's own family, and to no other component
}

// The third shape: a component that wraps one of React Aria's parts.
import { Button } from 'react-aria-components'

type SaveButtonProps = {
  label: string
  onClick?: () => void
}

export function SaveButton({ label, onClick }: SaveButtonProps) {
  return <Button className="h-8 px-3" onPress={onClick}>{label}</Button> // fixed: each prop named in the type and handed to the part by name, the system's own name kept on the outside
}
```

The script checks every line marked fixed in the code.

Also checked: No prop is named or typed for styling, such as `wrapperClassName`, `sx` or a style object, or handed whole to an element's classes or style, and only a base takes `className`; no field of a list's rows holds a class name, such as `cellClassName`; a family is the components in one folder directly under a group's folder, and a base loose in its group is a family of its own; a component built on another family's base hands it that base's own props; what a provider gives reaches them only as a key of the component's own lookup, such as `sizeClasses[size]`, or as a test; no prop swaps the element, such as `asChild` or `as`; no spread hands on props the type does not name, as over `ComponentProps<'p'>` or the props type of one of React Aria's parts, or in plain JavaScript on a component that arranges others; only a `…Provider` takes `theme`; and files outside the components and layouts folders are left alone.

## Every setting is its own line in the component's props (`s-jif0pb`)

A component's props type says everything it takes: one line for each setting, typed by what it takes, whether a value, a part, children or rows. Use it whenever a component takes a prop or children.

Code example:

```
// The words. A frame is one of these.
type Frame =
  | 'Tooltip'       // a hint that opens beside what it is written around
  | 'Popover'       // a small surface that opens beside its trigger
  | 'Modal'         // a surface over the page that holds a task
  | 'Drawer'        // a surface that slides in from an edge
  | 'MessageBubble' // one message of a conversation, whatever it holds
  | 'Message'       // one message, whatever it holds

// The values. An object a prop takes is one of these, written as it is here.
type Value =
  | Date                                                               // one day or one moment
  | File                                                               // a file a person chose
  | ReadonlySet<string>                                                // the ids of the items picked from a list
  | { start: Date; end: Date }                                         // a span between two dates, such as a stay
  | { start: number; end: number }                                     // a span between two numbers, such as a price filter
  | { column: string; direction: 'ascending' | 'descending' }          // the order of a table
  | { page: number; pageSize: number }                                 // where a reader is in a long list
  | { count: number; total: number }                                   // how many of a whole, such as 3 of 12 checks passed
  | { amount: number; direction: 'up' | 'down' }                       // how much a number moved, and which way
  | { x: number; y: number }                                           // a place on a surface, such as where a menu opens
  | { width: number; height: number }                                  // how wide and how tall a thing is, such as a picture
  | { amount: number; currency: string }                               // an amount of money in one currency
  | { amount: number; unit: 'seconds' | 'minutes' | 'hours' | 'days' } // a length of time

// The shape. Write a component's props this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import type { ReactElement, ReactNode } from 'react'
import { Button, Radio, RadioGroup } from 'react-aria-components'

type TagProps = {                                           // fixed: `<Name>Props`, one line a setting
  label: string
  count?: number
}

export function Tag({ label, count }: TagProps) {           // fixed: the props taken apart where they come in, but in the sixth shape
  return <span>{label} {count}</span>
}

type ChooseProps = {                                        // fixed
  label: string
}

export function Choose({ label }: ChooseProps) {            // fixed
  return <Button>{label}</Button>
}

type PlanFeatureProps = {                                   // fixed
  label: string
}

export function PlanFeature({ label }: PlanFeatureProps) {  // fixed
  return <li>{label}</li>
}

export type PlanCardChildren = { PlanFeature: { min: 1; max: 6 } } // fixed: each component it takes, and how many

type PlanCardProps = {                                      // fixed
  label: string
  tagLabel?: TagProps['label']                              // fixed: a part's setting, typed from its props and called part + setting, or the part alone for its `type`
  tagCount?: TagProps['count']                              // fixed: two at most for one part
  action: ReactElement<ChooseProps>                         // fixed: a part taken whole, naming its props
  children: ReactNode                                       // fixed: the children `PlanCardChildren` names
  options: { value: string; label: string; disabled?: boolean }[] // fixed: rows of words, numbers and yes-or-no fields
  value: string                                             // fixed: the pick
  onValueChange: (value: string) => void                    // fixed: the event that reports it
}

export function PlanCard({ label, tagLabel, tagCount, action, children, options, value, onValueChange }: PlanCardProps) { // fixed
  return (
    <article>
      <strong>{label}</strong>
      {tagLabel && <Tag label={tagLabel} count={tagCount} />} {/* fixed: each part line handed to the part under the setting's own name */}
      <ul>{children}</ul>
      <RadioGroup aria-label={label} value={value} onChange={onValueChange}>
        {options.map((option) => (
          <Radio key={option.value} value={option.value} isDisabled={option.disabled} className="focus-whole">
            {option.label}
          </Radio>
        ))}
      </RadioGroup>
      {action}
    </article>
  )
}

export function TeamPlan() {
  return (
    <PlanCard label="Team" tagLabel="New" action={<Choose label="Choose" />} options={[{ value: 'month', label: 'Monthly' }]} value="month" onValueChange={() => {}}> {/* fixed: into `action`, only the component its line names */}
      <PlanFeature label="Ten seats" />                       {/* fixed: inside it, only the children `PlanCardChildren` names, in its numbers */}
      <PlanFeature label="Shared library" />
    </PlanCard>
  )
}

// The second shape: children that depend on a prop.
import type { ReactNode } from 'react'

const sizeClasses = {
  sm: 'p-2',
  md: 'p-4',
}

export type CardRowChildren =
  | { size: 'sm'; children: { Tag: { max: 1 } } }           // fixed: the value these children are for, and how many
  | { size: 'md'; children: { Tag: { max: 3 } } }           // fixed

type CardRowProps = {
  size?: keyof typeof sizeClasses
  children?: ReactNode
}

export function CardRow({ size = 'md', children }: CardRowProps) {
  return <article className={sizeClasses[size]}>{children}</article>
}

// The third shape: a setting a parent gives its children.
import { createContext, useContext, type ReactNode } from 'react'

const TotalsCurrency = createContext('')

export type TotalsChildren = { Total: { min: 2 } }

type TotalsProps = {
  currency: string
  children: ReactNode
}

export function Totals({ currency, children }: TotalsProps) {
  return <TotalsCurrency.Provider value={currency}>{children}</TotalsCurrency.Provider> // fixed: the provider gives the parent's own prop, as it came in
}

type TotalProps = {
  label: string
  amount: number
}

export function Total({ label, amount }: TotalProps) {
  const currency = useContext(TotalsCurrency)               // fixed: read in the component itself
  return <p>{label} {amount} {currency}</p>
}

// The fourth shape: a least of every kind together, where each kind alone may be left out.
import type { ReactNode } from 'react'
import type { AtLeast } from '@/lib/at-least'

type ShortcutProps = {
  label: string
}

export function Shortcut({ label }: ShortcutProps) {
  return <li>{label}</li>
}

export function ShortcutRule() {
  return <li role="separator" />
}

export type ShortcutListChildren = AtLeast<1, {             // fixed: `AtLeast`, a whole number of 1 or more, round every kind, where the children together have a least and each kind alone has none
  Shortcut: { min: 0 }
  ShortcutRule: { min: 0; max: 2 }
}>

type ShortcutListProps = {
  label: string
  children: ReactNode
}

export function ShortcutList({ label, children }: ShortcutListProps) {
  return <ul aria-label={label}>{children}</ul>
}

// The fifth shape: a component that code fires and no page places.
type ToastProps = {
  label: string
}

const waiting: ToastProps[] = []

export function Toast({ label }: ToastProps) {
  return <output>{label}</output>
}

export function toast(props: ToastProps) {                  // fixed: one function, named for the component, with one argument typed as its props
  waiting.push(props)
}

// The sixth shape: the one element a thing that opens is shown beside.
import type { ReactElement } from 'react'
import { Dialog, DialogTrigger, Heading, Popover } from 'react-aria-components'

type HintCardProps = {
  label: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger: ReactElement                                     // fixed: any one element, on the one such line beside the component's own `open`
}

export function HintCard({ label, open, defaultOpen, onOpenChange, trigger }: HintCardProps) {
  return (
    <DialogTrigger isOpen={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      <Popover className="rounded-md p-2">
        <Dialog>
          <Heading slot="title">{label}</Heading>
        </Dialog>
      </Popover>
    </DialogTrigger>
  )
}

// The seventh shape: props that are a union of shapes, where a branch reads a prop only one shape takes.
type NoteProps =
  | { type?: 'summary'; label: string }
  | { type: 'detail'; label: string; description: string }

export function Note(props: NoteProps) {                    // fixed: the props taken whole, so each branch narrows them
  if (props.type === 'detail') {
    const { label, description } = props                    // fixed: taken apart inside each branch
    return <p>{label}: {description.length}</p>
  }
  const { type = 'summary', label } = props
  return <p data-type={type}>{label}</p>
}

// The eighth shape: lines a family shares, and `disabled` with its reason from the one type that writes the pair.
// lib/disabled-props.ts writes `DisabledProps` once: `{ disabled?: false; disabledReason?: never } | { disabled: true; disabledReason: string }`.
import { Button } from 'react-aria-components'
import type { DisabledProps } from '@/lib/disabled-props'
import { Tooltip } from '@/components/data-display/tooltip'

type SaveLabelProps = {                                     // fixed: a type taken under a name is written as lines, in a file of the component's own family folder
  label: string
}

type SaveProps = SaveLabelProps & DisabledProps             // fixed: only such a type, and `DisabledProps` from `lib/disabled-props`, are taken under a name

export function Save({ label, disabled, disabledReason }: SaveProps) {
  const control = <Button isDisabled={disabled}>{label}</Button>
  return disabledReason ? <Tooltip label={disabledReason}><span className="inline-flex">{control}</span></Tooltip> : control
}

// The ninth shape: a table, which takes its columns and its records as lists and draws React Aria's Table from them itself.
import { Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components'

type TextCellProps = { type: 'text'; value: string; tone?: 'primary' | 'secondary' }
type TimeCellProps = { type: 'time'; value: Date }
type ReportCellProps = TextCellProps | TimeCellProps

function ReportCell(props: ReportCellProps) {
  switch (props.type) {
    case 'text': {
      const { value, tone = 'primary' } = props
      return <span data-tone={tone}>{value}</span>
    }
    case 'time': {
      const { value } = props
      return <time dateTime={value.toISOString()}>{value.toLocaleDateString()}</time>
    }
  }
}

type ReportTableProps = {
  label: string
  columns: (
    | { id: string; label: string; type: TextCellProps['type']; tone?: TextCellProps['tone'] } // fixed: a column for each kind of cell, its `type` and that kind's own settings under their own names, typed from the cell's props
    | { id: string; label: string; type: TimeCellProps['type'] }
  )[]
  rows: { id: string; [column: string]: TextCellProps['value'] | TimeCellProps['value'] }[] // fixed: an `id`, and one value for each column under the column's `id`, typed from the cell's props
}

export function ReportTable({ label, columns, rows }: ReportTableProps) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        {columns.map((column, at) => ( // fixed: the columns mapped inside `TableHeader`
          <Column key={column.id} id={column.id} isRowHeader={at === 0}>
            {column.label}
          </Column>
        ))}
      </TableHeader>
      <TableBody>
        {rows.map((record) => ( // fixed: the records mapped inside `TableBody`
          <Row key={record.id} id={record.id}>
            {columns.map((column) => {
              const value = record[column.id]
              return (
                <Cell key={column.id}>
                  {column.type === 'time'
                    ? value instanceof Date && <ReportCell type="time" value={value} />
                    : typeof value === 'string' && <ReportCell type="text" value={value} tone={column.tone} />}
                </Cell>
              )
            })}
          </Row>
        ))}
      </TableBody>
    </Table>
  )
}

// The tenth shape: a table whose records all sit in groups, each under a heading.
import { Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components'

type GroupedTableProps = {
  label: string
  columns: { id: string; label: string }[]
  rows: { id: string; label: string; description?: string; rows: { id: string; [column: string]: string }[] }[] // fixed: a group, one level deep: an `id`, a `label`, a `description` where it has one, and its own records
}

export function GroupedTable({ label, columns, rows }: GroupedTableProps) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        {columns.map((column, at) => (
          <Column key={column.id} id={column.id} isRowHeader={at === 0}>
            {column.label}
          </Column>
        ))}
      </TableHeader>
      <TableBody>
        {rows.flatMap((group) => [
          <Row key={group.id} id={group.id}>
            <Cell colSpan={columns.length}>
              <strong>{group.label}</strong>
              {group.description && <p>{group.description}</p>}
            </Cell>
          </Row>,
          ...group.rows.map((record) => (
            <Row key={record.id} id={record.id}>
              {columns.map((column) => (
                <Cell key={column.id}>{record[column.id]}</Cell>
              ))}
            </Row>
          )),
        ])}
      </TableBody>
    </Table>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: A family is the folder directly under a group's folder, and a component loose in its group is a family of its own; a type taken under a name is written as lines in a file of the component's own family folder, or is `DisabledProps`, and its lines are read as the component's own; no line is borrowed any other way, such as with `Omit<…>`, `Pick<…>`, `VariantProps<…> &` or `React.ComponentProps<…>`, from another family's type, or from a name that holds one of them; a line typed from a `cva` table, such as `size?: NonNullable<VariantProps<typeof table>['size']>`, is one setting's line; only a component whose props type is a union of shapes takes its props whole, each shape written out or made of lines it may take under a name; an object a prop takes is one of the values; a record's values are words, numbers, yes or no, a `Date`, or typed from the props of the cell they are handed to; a list drawn anywhere but inside React Aria's `TableHeader` or `TableBody`, such as a menu's or a plain `<table>`'s, holds no `[…]:` line and no field named for a setting; and the rows of `options` have a `value`; a component shown only when a prop is given is a part, and every further line read only on it is a part's setting; a component drawn on both sides of a condition is shown always, and is no part for it; a line another standard names, such as `description`, `value` or `placement`, handed to a part under that same name keeps its name; the line that shows a part, such as `leadingIcon` or a `disabledReason` shown in the Tooltip, is the component's own, its name left to “Options are named for what they show”; a `?: never` line is no read; open content, `children: ReactNode` with no `<Name>Children`, is taken only by a frame, a base, a section, which is a component in `layouts/sections/`, or a page template; in a `pages/` folder every line takes a section whole but `label: string`, the page's title, and the page writes no section itself; the only function exported beside a component is the one that fires it; a line named for an icon and taken as markup, such as `leadingIcon?: ReactNode`, is left to “Options are named for what they show”; a line typed `XProps['y']` under the name `y`, such as a `tone` handed to a base, is held to what that line of `XProps` takes; a part's setting, typed `XProps['y']`, is called by the part's name and the setting's, such as `tagCount`, but for the part's `type`, which is called by the part's name alone, such as `statusMark`, since “`type` names a component's versions” names no prop after `type`; and `children` that take words are left alone.


# Accessibility

## Focus moves in reading order (`s-za1opw`)

Reading order is the order Tab visits controls in: the order they appear, with focus moving by itself only into a panel just opened. Use it whenever a component sets `tabIndex` or `autoFocus`, or calls `focus()`.

Code example:

```
// The shape. Write focus this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Dialog, Heading, Input, Modal, TextField } from 'react-aria-components'

type RenameSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RenameSheet({ open, onOpenChange }: RenameSheetProps) {
  return (
    <Modal isOpen={open} onOpenChange={onOpenChange} className="rounded-md p-4">
      <Dialog>
        <Heading slot="title">Rename</Heading>
        <TextField name="name" aria-label="Name" autoFocus> {/* fixed: `autoFocus`, or a `focus()` as it first appears, only inside a dialog, a menu, a popover, a date picker, or the list of a select or a combo box */}
          <Input />
        </TextField>
      </Dialog>
    </Modal>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: No `tabIndex` is above 0, as an attribute or as a key of an object; a `focus()` as it first appears is one in an effect with an empty list of dependencies or none, or in a ref callback; markup kept in a variable is read at every place the file puts it; an `autoFocus={false}`, and an `autoFocus` passed on from the component's own prop or through a spread, are left to where the prop is set; a text input or a text area that commits on Enter or cancels on Escape may take focus as it appears, such as a rename field; and a panel is React Aria's Dialog, Modal, Popover, Menu or DatePicker, the list of its Select or ComboBox, or a component of the system's own built on one.

## Every control shows the focus ring (`s-9j0xtl`)

The focus ring is the one outline the base stylesheet draws round whatever holds keyboard focus, so a keyboard user always sees where they are. Use it whenever a component draws something the keyboard reaches.

Code example:

```
// The shape. Write keyboard focus this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
// No mark can sit inside a stylesheet, so its fixed lines are named under it.
// index.css, the base stylesheet:
// :focus-visible {
//   outline: var(--focus-ring-width) solid var(--border-color-focus);
//   outline-offset: var(--focus-ring-gap);
// }
// fixed: one rule on `:focus-visible` that draws an outline, in a stylesheet of the design system
import { Button } from 'react-aria-components'

type ChipButtonProps = {
  label: string
  onClick?: () => void
}

export function ChipButton({ label, onClick }: ChipButtonProps) {
  return <Button className="h-8 rounded-md px-3" onPress={onClick}>{label}</Button>
}

// The second shape: a control whose own input is hidden.
import { Checkbox } from 'react-aria-components'

type OptInProps = {
  label: string
}

export function OptIn({ label }: OptInProps) {
  return <Checkbox className="focus-whole inline-flex items-center gap-2 rounded-md">{label}</Checkbox> // fixed: `focus-whole` on the part whose own input React Aria hides, or on the element round an input hidden with `sr-only`
}
```

The script checks every line marked fixed in the code.

Also checked: No control switches the ring off, such as with `outline-none`, or draws focus another way, with an outline, a ring, a border or a shadow under a focus variant, in its classes or its stylesheet; no stylesheet switches the outline off for every element at once; a fill a control takes with keyboard focus is left alone; the field that filters one of React Aria's lists may switch the ring off; and a list that hands focus to its rows, a group, an element out of the Tab order and a panel that takes focus only from code, such as a dialog's own box, are left alone.

## Every control and picture has a name (`s-8jve2h`)

A name is what a screen reader says for a control or a picture shown without words, and what the Tooltip shows a person who sees it. Use it whenever a component draws a button or a link with only an icon, or a picture.

Code example:

```
// The shape. Write a name this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
import { Button } from 'react-aria-components'
import { AddIcon } from '@/assets/icons'
import { Icon } from '@/components/data-display/icon'
import { Tooltip } from '@/components/data-display/tooltip'

type AddButtonProps = {
  onClick?: () => void
}

export function AddButton({ onClick }: AddButtonProps) {
  const button = (
    <Button className="rounded-md p-1" aria-label="Add" onPress={onClick}> {/* fixed: `aria-label` on the button or link that shows only an icon */}
      <Icon type="icon" icon={AddIcon} tone="secondary" />
    </Button>
  )
  return <Tooltip label="Add">{button}</Tooltip> // fixed: the same name shown in the one Tooltip
}
```

The script checks every line marked fixed in the code.

Also checked: The design system has one Tooltip component, and every hint shows through it or a part its file exports; no hint or name is given with a `title=` that is not empty, other than on an `<iframe>`, or with a `<title>` inside a drawing; an `Avatar`, and a component named as one that shows only an icon, such as `IconButton`, renders the Tooltip, in its own file or its base's; an icon beside visible words, a control whose words the page passes in, such as `children`, and a button inside one of React Aria's own parts, such as a calendar's arrows, are left alone; a dialog's title is left to “Controls are built from React Aria's parts”; and a disabled control's reason is left to “State comes from props and the person”.

## Every meaning a component shows reaches a screen reader (`s-n344bc`)

A meaning shown by look is what a component says through a mark, a colour, a position or a movement, put into words once, by the component or the one placing it. Use it whenever a component's look changes with a prop, a part moves, or it places a mark.

Code example:

```
// The shape. Write a meaning shown by look this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
const toneClasses = {
  success: 'bg-success',
  danger: 'bg-danger',
}

type SyncDotProps = {
  tone: keyof typeof toneClasses
  label?: string // fixed: the words a screen reader reads, left out where words beside the mark say the same
}

export function SyncDot({ tone, label }: SyncDotProps) {
  return (
    <span className="inline-flex" aria-hidden={label ? undefined : true}> {/* fixed: hidden exactly when it has no `label` */}
      <span className={toneClasses[tone]} />
      {label ? <span className="sr-only">{label}</span> : null} {/* fixed: the words where given, or `aria-label={label}` with `role={label ? 'img' : undefined}` */}
    </span>
  )
}

// The second shape: a component that places the mark beside words that say what it shows, so the mark stays silent.
const statusWords = {
  success: 'Synced',
  danger: 'Sync failed',
}

type SyncStatusProps = {
  tone: SyncDotProps['tone']
}

export function SyncStatus({ tone }: SyncStatusProps) {
  return (
    <span className="inline-flex gap-1">
      <SyncDot tone={tone} />
      {statusWords[tone]}
    </span>
  )
}

// The third shape: a movement that shows work is under way.
type WorkingProps = {
  label: string
}

export function Working({ label }: WorkingProps) {
  return <p role="status" className="animate-pulse">{label}</p>
}
```

The script checks every line marked fixed in the code.

Also checked: A mark is a component that hides all it draws from a screen reader with `aria-hidden` and whose look a prop changes, so one that takes a prop and no `label` and writes no words is refused, an ornament among them; a mark placed with `label` is met, and one written this way and placed somewhere is read where it is placed; every other component file under `components/`, and every file that places a mark with no `label`, is the agents' to read, with that mark's file beside it; a switch that says a mark is silent, such as `decorative`, is left to “Options are named for what they show”; and a name for a control that shows only an icon or a picture is left to “Every control and picture has a name”.

What the model reads: The component's own file, read whole, and beside it the file of each mark it places with no words: each meaning the component shows by a mark, a colour, a position or a movement, its own or a placed mark's, and what the component's own markup tells a screen reader of it. Words the component writes beside a silent mark count when they say what the mark means. A comment saying another file puts words beside it, or a `data-` attribute, tells a screen reader nothing.

The question: Does the component show a meaning only by how it looks, through a mark, a colour, a position or a movement of its own or of a mark it places, that its own markup never puts into words for a screen reader or, for work under way, never announces?


# Documentation

## Every component has a JSDoc (`s-8pzqtu`)

A JSDoc is the comment that opens a component's file and says, in five fixed parts, what the component is and when to use it. Use it whenever a file in the components or layouts folders offers a component.

Code example:

```
// The shape. Write a component's JSDoc this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
// No mark can sit inside the comment, so each of its fixed lines is named under it.
/**
 * Stamp
 * A short label that marks an item with one fact about it.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking an item with its status, such as draft or archived
 *
 * When not to use:
 * - Do not use for starting an action with a click. Use Button.
 */
// fixed: `/**` on the file's first line, with nothing above it but blank lines
// fixed: the component's name, as the file exports it, alone on the next line
// fixed: what the component is, in the paragraph under its name
// fixed: `Level:` and one word
// fixed: `When to use:`, with its bullets under it
// fixed: `When not to use:`, last, with its bullets or the one word `none` under it
type StampProps = { label: string }

export function Stamp({ label }: StampProps) {
  return <span className="rounded-md p-1">{label}</span>
}
```

The script checks every line marked fixed in the code.

Also checked: Each part is written once, and the comment holds nothing beside the five, such as a `Props:` part or a paragraph under the bullets; no second JSDoc for the component sits anywhere in the design system's folder; a component is a function named with a capital letter that returns markup, and a layout is one and holds a JSDoc too; a file in the assets folder, such as a drawn icon, is left alone; only the component a file is named for holds one, and anything else the file exports is left alone; the word on the `Level:` line is left to “Every component is a base, a component or a pattern”; and what the description and the bullets say is left to “Write a component's JSDoc”.

## Write a component's JSDoc (`s-hnbo80`)

A JSDoc's bullets are how a builder picks a component: the jobs this one does, and the cases it leaves to another. Use it whenever a component's file opens with a JSDoc.

Code example:

```
// How to write it.
// A When to use bullet, in this order: `Use when`; the job, as one verb ending in -ing; what it acts on; what makes this the right component. It names no one who uses it.
// A When not to use bullet, in this order: `Do not use for`; the case, as an action, what it acts on and its context; `Use` and the component, only where one exists.
// Each bullet is 120 characters at most, writes no value and names no component but the one to use instead.
// ✗ - Use on the settings page
// ✓ - Use when picking one value from a list longer than five options

// The shape. Write a JSDoc's bullets this way and no other.
// A line marked fixed is written this way in every component. Everything else is the component's own.
// No mark can sit inside the comment, so each of its fixed lines is named under it.
/**
 * Stamp
 * A short label that marks an item with one fact about it.
 *
 * Level: component
 *
 * When to use:
 * - Use when marking an item with its status, such as draft or archived
 * - Use when sorting an item into one of a few named groups
 *
 * When not to use:
 * - Do not use for starting an action with a click. Use Button.
 * - Do not use for showing a sentence or more of text.
 */
// fixed: `- Use when` opening each When to use bullet
// fixed: `- Do not use for` opening each When not to use bullet, and `Use` and the component closing it where the design system has one for the case
type StampProps = { label: string }

export function Stamp({ label }: StampProps) {
  return <span className="rounded-md p-1">{label}</span>
}

// The second shape: a component that leaves no case to another.
/**
 * StampRow
 * Stamps laid out in a row that wraps.
 *
 * Level: pattern
 *
 * When to use:
 * - Use when marking one item with several facts at once
 *
 * When not to use:
 * none
 */
// fixed: `none`, alone under `When not to use:`
import { Stamp } from './stamp'

type StampRowProps = { labels: string[] }

export function StampRow({ labels }: StampRowProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {labels.map((label) => <Stamp key={label} label={label} />)}
    </div>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: When to use holds at least one bullet; each bullet is 120 characters at most, a bullet wrapped onto more lines counted whole; no bullet names a component but the one to use instead, and the comment may name its own; every component the comment names, its description included, is one the design system has; the comment writes no value, such as a colour (`#2563eb`) or a measurement (`16px`); and a component with no JSDoc, or a JSDoc missing a part, is left to “Every component has a JSDoc”.

What the model reads: Each JSDoc the script passes, read beside the code in the component's own file: the bullets under When to use.

The question: Does each When to use bullet name a job this component's code does, and not a place the component appears?

## A comment says why the code is as it is (`s-2f6n8p`)

A comment inside a component's code is a note a reader needs: without it they would undo the code under it, or get it wrong. Use it whenever a line is written the way it is because of a browser, a library or a workaround.

Code example:

```
// How to write it.
// Ask of each comment: would someone reading this code undo it, or get it wrong, without this comment? If no, delete the comment.
// A comment, in this order: what forces the code, such as a browser, a library, a workaround or what breaks without it; then what the code does about it, only where the line does not show it.
// It says nothing the code under it already says, names nothing outside its own file, and is deleted, never moved into the JSDoc.
// ✗ /* Sets the width from the longest line. */
// ✓ /* Safari reports a wrapped line's width a pixel short, so the width is rounded up. */

// The shape. Write a comment inside code this way and no other.
import { useLayoutEffect, useRef } from 'react'

type HugProps = {
  /** The words the box holds. */
  label: string
}

export function Hug({ label }: HugProps) {
  const box = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    /* The width is known only once the browser has laid the words out, so it is set here and not in render. */
    el.style.setProperty('--hug-width', `${Math.ceil(el.getBoundingClientRect().width)}px`)
  }, [label])
  return <span ref={box} className="inline-block w-(--hug-width)">{label}</span>
}
```

Also checked: A comment is any `//`, `/* */` or `{/* */}` in a script under `components/` or `layouts/`, and a `/** */` on anything the file does not export; the comment that opens the file, a `/** */` on a line of a props type or on an export, and a directive a tool reads, such as `eslint-disable` or `@ts-expect-error`, are left alone; no comment holds code that was switched off; no comment is a line of dashes or a banner naming a part of the file; no comment names a file; no comment names, between backticks, a component the design system does not have, such as `TableCellBase` where no script writes it; a file with a comment and none of these is the agents' to read; and what the opening comment says is left to “Every component has a JSDoc” and “Write a component's JSDoc”.

What the model reads: Each file the script passes, read whole: every comment inside the code, read with the lines under it. Ask the question of each comment by itself. A yes keeps the comment. A no for any one comment breaks the standard, and you name that comment's line.

The question: Would someone reading this code undo it, or get it wrong, without this comment?


# Foundations

## Placing motion and transitions (`s-w9a8p2`)

Placing motion is how a component plays a motion class or eases a change of state: one class under each state it plays in, or one of two transitions. Use it when a component places an `animate-` or `transition` class, or a script library plays a movement.

Code example:

```
// The shape. Write motion on a component this way and no other.
// A line marked fixed is written this way in every design system. Everything else is the design system's own.
type PopupProps = {
  label: string
}

export function Popup({ label }: PopupProps) {
  return <div className="rounded-md data-entering:animate-pop-in data-exiting:animate-pop-out">{label}</div> // fixed: one motion class under each state it plays in
}

// The second shape: an arrow that turns as what it belongs to opens.
export function OpenArrow() {
  return <span className="inline-flex transition-transform duration-200 group-data-expanded/row:rotate-180" /> // fixed: `transition-transform`, on an arrow that turns
}

// The third shape: a bar that fills to show an amount.
type MeterProps = {
  value: number
}

export function Meter({ value }: MeterProps) {
  return <div className="h-1 rounded-full transition-[width] duration-300" style={{ width: `${value}%` }} /> // fixed: `transition-[width]`, on a bar that fills
}

// The fourth shape: a movement a script library plays.
import { animate } from 'motion/mini'

export function openPanel(panel: HTMLElement) {
  animate(panel, { height: [0, panel.scrollHeight] }, { duration: 0.2 }) // fixed: a `duration`, in seconds, that a duration alias of Base holds, such as `--duration-200`
}
```

The script checks every line marked fixed in the code.

Also checked: An `-in` class may sit bare where it plays as the element first shows, an `-out` class never does, and neither sits under the other's state; no element takes two motion classes under one state, or a movement built from parts, such as `animate-in` or `zoom-in-95`; no motion class sits under a side, such as `data-[placement=top]:`; no other transition is placed, such as `transition-colors` or a bare `transition`; no element answers a request for less motion, with `motion-reduce:` or `motion-safe:`; a `duration` given as a name rather than a number, and which movement a script library plays, are left alone; and whether a class is declared is left to “Using and adding classes”.

## State names (`s-i3mfil`)

A state name is a word written before a class, with a colon, so the element takes the class only while that state holds. Use it when you write the States part of `foundations.css`, or a component styles a state.

Code example:

```
// The words. A state name is one of these, defined in the State group.
type StateName =
  | 'state-hover'
  | 'state-focus'
  | 'state-pressed'
  | 'state-selected'
  | 'state-disabled'

// The words. A mode's name is one of these, defined in the Mode group.
type ModeName =
  | 'dark'

// The shape. Write a state name this way and no other.
// A line marked fixed is written this way in every design system. Everything else is the design system's own.
// No mark can sit inside a stylesheet, so its fixed lines are named under it.
// foundations.css, the States part:
// /* ==== States ==== */
//
// /* ---- State ---- */
// /* The states an element can be in, such as hovered, pressed or chosen, written before a class. */
//
// /** Holds while a mouse or pen pointer rests on an element that can be used. */
// @custom-variant state-hover {
//   &[data-hovered]:where(
//       :not(
//         :disabled,
//         [data-disabled],
//         [aria-disabled='true'],
//         [data-force-state~='disabled'] *
//       )
//     ) {
//     @slot;
//   }
//   &:is([data-force-state~='hover'] *):where(
//       :not(
//         :disabled,
//         [data-disabled],
//         [aria-disabled='true'],
//         [data-force-state~='disabled'] *
//       )
//     ) {
//     @slot;
//   }
// }
//
// /** Holds while the element has focus that the keyboard gave it. */
// @custom-variant state-focus (&:is(:focus-visible, [data-focus-visible], [data-force-state~='focus'] *));
//
// /** Holds while the element is held down. */
// @custom-variant state-pressed (&:is(:active, [data-pressed], [data-force-state~='pressed'] *):where(:not(:disabled, [data-disabled], [aria-disabled='true'], [data-force-state~='disabled'] *)));
//
// /** Holds while the element is the chosen one: a ticked control, the open tab or the current page. */
// @custom-variant state-selected (&:is([data-selected], [aria-selected='true'], [aria-current]:not([aria-current='false']), [data-force-state~='selected'] *));
//
// /** Holds while the element cannot be used, whether or not it can still take focus. */
// @custom-variant state-disabled (&:is(:disabled, [data-disabled], [aria-disabled='true'], [data-force-state~='disabled'] *));
//
// /* ---- Mode ---- */
// /* Which mode the page is in, for the few classes an element takes in one mode alone. */
//
// /** Holds while dark mode is on. */
// @custom-variant dark (&:is(.dark *));
// fixed: each name defined once with `@custom-variant`, in its group, directly under its `/** … */` description
// fixed: each name's selector holding every selector shown for it: the browser's own signal, each attribute React Aria or a component writes, and the preview's `[data-force-state~='…'] *`
// fixed: `state-hover` reading hover from React Aria's `[data-hovered]`, which its parts write, and `useHover` on a plain element, and from the preview's attribute alone, never from the browser's `:hover`, which no script can end
// fixed: `state-hover` and `state-pressed` leaving out, with `:not(…)`, every element `state-disabled` holds on
import { Button } from 'react-aria-components'

type RowButtonProps = {
  label: string
  onClick?: () => void
}

export function RowButton({ label, onClick }: RowButtonProps) {
  return (
    <Button className="group/row rounded-md state-disabled:opacity-disabled" onPress={onClick}> {/* fixed: a state that has a name read by that name */}
      <span className="opacity-0 group-state-hover/row:opacity-100">{label}</span> {/* fixed: another element's state read with `group-`, `peer-`, `has-`, `in-` or `not-` before the name */}
      <span className="inline-flex group-data-expanded/row:rotate-180" /> {/* fixed: a condition with no state name read from the attribute the library writes, such as `data-expanded` */}
    </Button>
  )
}
```

The script checks every line marked fixed in the code.

Also checked: No component reads a state that has a name with another word, such as `hover:`, `[&:hover]:`, `disabled:` or `data-disabled:`, reads focus with `focus:`, or reads the preview's attribute; a framework word for a condition, such as `open:` or `invalid:`, is read from the library's attribute instead; the States part holds no line that defines no state name; a word that reads no state, such as `before:` or `@3xl:`, `focus-within:` and `placeholder-shown:`, a selector in square brackets that reads the device or an element inside, such as `[&_svg]:`, and a rule inside `foundations.css` that reads a state by its selector are left alone; the group sentences and every other comment are left to “The shape of the foundations file”, and what each description says to “Descriptions in the foundations file”; and how focus is drawn is left to “Every control shows the focus ring”, a colour for one mode to “Only the system's named values”, a layout width to “Layout width classes”, entering and leaving to “Placing motion and transitions”, and the props behind a state to “State comes from props and the person”.
