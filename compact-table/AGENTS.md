# Compact table: brief for the coding assistant

You are helping a designer bring a table from Subplane, their own design system, into the design system of the company they work for. You have three jobs, in this order:

1. Study how this company builds tables and what its design system is built on.
2. Make the case for or against moving the design system to React, setting the cost of the move aside.
3. Once the person has decided, build the compact table in the company's stack.

Stop after job 2 and show the person your report. Do not build anything until they say so.

What we know about the company so far: its design system is built in Vue with Tailwind, and the team writes its own accessibility code, with no behaviour library. You should be running inside the company's repository or have been pointed at it; if you can't see its code, ask for it before anything else.

## What is in this folder

```
compact-table/
  AGENTS.md      this brief
  README.md      the same folder, explained for a person
  rules.md       Subplane's standards that apply to these parts (29 of them)
  spec/          the spec page: open it to see the table working (see "Opening the spec")
    src/         the agreed shape of the props, in React: compact-table.tsx and worked examples in main.tsx
  source/ds/     Subplane's own files today, for exact looks and behaviour (reference only, does not build)
```

Read `spec/` first: it is the design you are building. `spec/src/compact-table.tsx` is the agreed shape of the props. `source/ds/components/data-display/table/ptn/table-compact.tsx` is the table Subplane ships today, which uses an older shape of props: use it for looks and behaviour, not for its props.

## Job 1: study the company's code

Before changing anything, read their code and answer each of these with file paths:

- How are their tables built today: a plain `<table>`, a library such as TanStack Table, or their own component?
- Does any table already have rows that open? How do a keyboard and a screen reader get on with it?
- Where does their accessibility code live? Have they written shared pieces, such as focus handling, tooltips or popovers?
- Which libraries does their design system use, with versions: Vue, Nuxt, Tailwind, and any behaviour, component, icon or code-highlighting library?
- Where do their colours, spacing and type live, and how are they named?

## Job 2: the case for React

Setting aside what moving would cost, would moving the design system from Vue to React, with React Aria for behaviour, let them use fewer libraries and work better with LLMs? Compare it with staying on Vue. Judge both on:

- how many libraries they would need, and what each is for;
- how well LLMs know those libraries: how widely they are used, how complete their docs and types are;
- how much accessibility the library handles for them, and how much they would write and maintain themselves;
- how much code they would own for the compact table and for the controls they already have.

The cost of moving is a separate decision for the company. Leave it out, beyond one line if something about it stands out.

What we already found about Vue, checked in December 2026:

- No Vue behaviour library builds a table whose rows open. Reka UI (the Vue port of Radix) has a Tree, but it is a list (`role="tree"`), not table rows with cells. Ark UI, Zag.js, Headless UI and TanStack Table have no such table either; TanStack Table gives the data for rows that open but no keyboard or screen reader support. PrimeVue's TreeTable does it, but it comes with PrimeVue's styling and a paid licence for larger companies.
- Reka UI is the best fit for the tooltip: unstyled, MIT, actively maintained, needs Vue 3.5 or later.
- React Aria covers everything this table does, which is why Subplane uses it: its Table with a tree column gives the rows that open, the keyboard and the screen reader support.

Write the report as: what you found for each question in job 1, then the comparison, then your recommendation and why. Then stop and wait.

## Job 3: build the compact table

Build it in whatever stack the person chooses, from `spec/` for how it looks and behaves and `spec/src/` for the shape of the props. Hold it to `rules.md` wherever a rule fits their stack.

The parts, from smallest to largest:

- **CellBase**: the box every cell sits in. A body cell is 40px tall, a header cell 36px, with 16px either side, 10px above its content and a 0.75px line under it, dashed inside an opened row. The focus ring sits inside the box.
- **Cell**: one value or control in a CellBase, picked by `type`: `text` (with `tone` and `wrap`, backticked words shown as an inline tag), `status-mark`, `code` and `button-link`. Each places the design system's own components, never hand-written markup.
- **CompactTable**: takes the rows and places everything else: the columns, the chevrons, a Cell for every cell, the lines, opening and closing, and the keyboard.

Rows are data, not components. There are three kinds, by depth, and a row holds nothing but its cells, keyed by the column they sit in:

- a top row: `cells: { name, end? }`, and `rows?` of second-level rows;
- a second-level row: `cells: { label, value?, end? }`, `rows?` of third-level rows, and `header?` naming their columns;
- a third-level row: `cells: { label?, value?, end? }`. It never opens.

The table places the columns itself: one 28px chevron column for each level that opens, `label` at 176px, `value` filling the rest, `end` at the far right. A top row's name runs across label and value. A code block in a row with no end cell runs to the table's edge. A `button-link` shows while its row is hovered or has focus, and always on a touch screen.

These are Subplane's cells, made for Subplane. Ask the person for the designs of the screens that will use the table, check which cells those need, and change, drop or add to them.

In Vue, unless the person chooses otherwise, build rows that open as a plain `<table>` with a button carrying `aria-expanded` on each parent row, as Carbon does. Accessibility writers report that screen readers handle a treegrid (the arrow-key pattern Subplane uses through React Aria) unreliably, and the plain table is about a third of the code. The full treegrid is the W3C pattern at https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/; a Vue version is at https://apg-patterns-examples.pages.dev/patterns/treegrid/vue.

Map Subplane's values to the company's own colours, spacing and type. Subplane's are in `source/ds/foundations/foundations.css`.

## Things to know

- **Opening the spec.** It needs a local web server; double-clicking `index.html` will not work. From this folder: `npx serve spec`.
- **`source/ds/` does not build.** It is Subplane's files copied as they are. Imports starting `@/` mean the root of `source/ds/` (`tsconfig.app.json`). Folders named `bse`, `cmp` and `ptn` hold a component's base, component and pattern (`docs/structure-shape.md`). The libraries and versions Subplane uses are in `package.json`, with what each is for under `designSystem.uses`; the files its `exports` names are Subplane's own checks and were not copied. The avatar photos were left out.
- **The spec is a development build of React.** The optimised build crashed on a table with a wide code block; the cause was not found and does not matter for a Vue build.
- `button-link` and the header inside a second-level row exist only in the prototype in `spec/src/`, not in Subplane yet.
