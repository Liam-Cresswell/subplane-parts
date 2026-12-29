# Breadcrumb: brief for the coding assistant

You are helping a designer bring two parts from Subplane, their own design system, into the design system of the company they work for, which has neither:

- **Breadcrumb**: a trail of links from the top level down to the current page.
- **BreadcrumbBar**: a page's top header strip, holding the trail on the left and a search field on the right.

The company's design system is built in Vue with Tailwind, and the team writes its own accessibility code, with no behaviour library. You should be running inside the company's repository or have been pointed at it; if you can't see its code, ask for it before anything else.

If the person has also given you `compact-table/`, its brief asks for a case for or against moving to React. Make that case once, there, not again here.

## What is in this folder

```
breadcrumb/
  AGENTS.md      this brief
  README.md      the same folder, explained for a person
  rules.md       Subplane's standards that apply to these parts (29 of them)
  spec/          the spec page: open it to see both parts working, with their props
    src/         the worked examples, in React
  source/ds/     the two parts and everything they import, for reference (does not build)
```

The two parts are `source/ds/components/navigation/breadcrumb.tsx` and `source/ds/components/navigation/breadcrumb-bar.tsx`. They are the design you are building: read them and the spec first.

## Step 1: look before you build

Answer each of these with file paths, then show the person and wait for their go-ahead:

- How does the company show where a page sits today, if at all? Is there a page header, title bar or app shell this bar would sit in?
- Does it have a search field component, and does it show a keyboard shortcut?
- How do its links reach the app's router: plain `href`, a router link component, or a click handler?
- Where do its colours, spacing and type live, and which of its values match Subplane's (in `source/ds/foundations/foundations.css`)?

## Step 2: build

**Breadcrumb** needs no behaviour library. Build it from plain HTML:

- a `<nav aria-label="Breadcrumb">` holding an `<ol>`, one `<li>` per level;
- each level with an address is a link; the last level is the current page, carries `aria-current="page"`, and is not a link; a level with no address is plain text;
- the `›` between levels is hidden from screen readers (`aria-hidden="true"`), so they hear the list, not the marks;
- 2 to 6 levels. The first is in the primary ink, the rest in the secondary, and a link darkens to the primary ink on hover. If a level takes a click handler for the router, the link keeps its `href`, so it still opens in a new tab.

**BreadcrumbBar** is a `<header>` 56px tall with a line under it: the Breadcrumb on the left, and the company's own search field on the right, 384px wide, with the shortcut on its trailing edge if their field shows one. Its layout is fixed: it takes no children. If the company has no search field, say so in step 1; building one is a separate job.

Hold both to `rules.md` wherever a rule fits their stack.

## Things to know

- **Changed from Subplane's Breadcrumb**: at most six levels, where Subplane takes ten and folds the middle ones into an `Ellipsis`; no icon or product-area mark before a level.
- **BreadcrumbBar was rebuilt** from the one Subplane removed in October 2026, on today's Breadcrumb and SearchField. The old one could also turn its search into a button that opens a search elsewhere, such as a command menu; that was left out, since a button does that better than a field that cannot be typed in.
- **`Ellipsis`** (`source/ds/components/data-display/ellipsis.tsx`) is packaged for later use. Neither part uses it now.
- **Opening the spec.** It needs a local web server; double-clicking `index.html` will not work. From this folder: `npx serve spec`.
- **`source/ds/` does not build.** It is Subplane's files copied as they are, apart from the two parts. Imports starting `@/` mean the root of `source/ds/` (`tsconfig.app.json`). The libraries and versions Subplane uses are in `package.json`, with what each is for under `designSystem.uses`. The avatar photos were left out.
