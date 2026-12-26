/*
 * Bounded
 *
 * Why: a config component with a length-capped collection (a Breadcrumb of
 * 2–10 levels, a ButtonGroup of 1–3 actions) needs that cap in ONE place
 * that is both honest to consumers and machine-readable to the inspector. A
 * fixed-length tuple union enforces the cap but rejects `.map()` and dynamic
 * arrays, taxing every call site; a prose note ("2 to 5") the inspector can't
 * read leaves the rail unable to derive a count control. `Bounded` resolves
 * that: it IS a plain array (so every array a consumer builds — literal,
 * mapped, spread — type-checks with no ceremony), but it carries `Min` and
 * `Max` as type arguments where the rail extractor reads them structurally and
 * auto-derives the `<prop>Count` control (Rule C). The cap is documentation +
 * inspector-driving, not compile-enforced; a runtime guard is the place to
 * hard-stop an over-long list.
 *
 * Use:
 *   import type { Bounded } from '@/lib/bounded'
 *
 *   type PageHeaderProps = {
 *     metadata?: Bounded<PageHeaderMetadataItem, 1, 3>  // 1–3 fields
 *   }
 *
 *   type CardRowGroupProps = {
 *     items: Bounded<Row, 2>  // two or more, with no upper limit
 *   }
 *
 * A cap of "exactly N" is not Bounded's job — Min must be below Max. State
 * it as a tuple instead ([Item, Item]), which the compiler also enforces
 * (SegmentedControl's sm arm is the worked example).
 *
 * `Min` and `Max` must be integer literals with Min < Max; `Max` may be left
 * out for a list with a minimum and no upper limit. The rail reads them off
 * the alias's type arguments; the value the component receives is an
 * ordinary `Elem[]`.
 */

type Bounded<Elem, Min extends number, Max extends number = number> = Elem[] & {
  readonly __boundedMin?: Min
  readonly __boundedMax?: Max
}

export type { Bounded }
