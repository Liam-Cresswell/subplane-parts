# The `ds/` structure shape

**What:** the structural law for the folder tree a design system is built in. One clause per thing a tool can check; every clause is one every system meets, Subplane's included.

**Why:** each kind of thing has one place, named for what it holds, so a coding assistant always knows where to look and where to put something new. The tree holds its shape because something checks it: a change that renames or moves part of the tree, or drops the key that names the system, breaks what Subplane works from without breaking a build. This doc states the shape; the structure check holds it, on every system the same way.

**Use:** read this before adding, moving or removing anything at the top of the tree. The tree itself is one list, `STRUCTURE_PATHS` in `ds/foundations/checks/structure-shape.ts`, which the structure check reads; this doc states what the list means. What `foundations.css` holds is the Foundations standards' (`shared/rules/foundations.ts`).

## The tree

```text
ds/
  package.json
  foundations/
    foundations.css
  assets/
    icons/
    index.ts
    logos/
    avatars/
    status-marks/
  components/
    actions/
    inputs/
    navigation/
    data-display/
  layouts/
    sections/
    pages/
  lib/
```

## The clauses

Each clause names what a tool checks. A failure says what broke and what good looks like, in plain words, and never cites Subplane or its files.

The clauses guard the base structure and nothing else: the skeleton is there, the key names the folder, and the package is named as a design system. Beyond that the folder is its owner's — they add folders and files as they like, and no check minds.

### Every path is there, with its name

Every folder and file of the tree above exists, under exactly that name. A folder is in git, which means it holds at least a `.gitkeep` while it holds nothing else.

✗ `assets/icon/`, `components/data_display/`, a missing `layouts/pages/`
✓ every path of the tree, as written

### The package file names the system

`ds/package.json` carries one key, `"designSystem": { "template": 1 }`. The folder holding that package file is the design system every check reads — whatever the folder is called. One package file in a repository carries the key; two is a refused state, and a template number the check does not know is too. There is no separate marker file: the key sits in a file every package has, under a name that is nobody's brand.

✗ `ds/subplane.json`, a marker file beside the package; two package files carrying the key
✓ `"designSystem": { "template": 1 }` in `ds/package.json`

### The package is named as a design system

`ds/package.json` names the system `@<scope>/ds`, or a name ending in `-ds`.

## What this doc does not govern

- **What goes inside the folders.** Which components sit in `actions/` or `inputs/`, and what a section or a page is, are the Components and Layouts standards' to say. What sits in `assets/logos/`, `assets/avatars/` and `assets/status-marks/`, and how `assets/index.ts` names each and how each is reached, is the Assets rule's (`shared/rules/assets.ts`); the index's own shape is `assets-index-shape.md`. `lib/` holds the helpers every system needs and no page places — the class merger, shared hooks, shared types; a component there is outside its home.
- **Where values live.** Only `foundations.css` defines a value, and no theme or token file sits beside it: the Foundations standard's, held by the foundations check.
- **The stylesheet's insides.** The Foundations standards say how `foundations.css` is written, starting with `s-qob87n`.
