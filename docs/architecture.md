# Architecture

This repository is the standalone home of `inventoryx-ui`, extracted one-to-one
from InventoryX's internal design system. The library source keeps the original
component boundaries, class names, CSS and props; what changed is the packaging
around it (compiled `dist/`, public metadata, a static showcase, documentation
and CI).

## Repository layout

```text
.
├── src/                     # library source of truth (React 19 + plain CSS)
│   ├── index.ts             # root barrel: re-exports every category
│   ├── styles.css           # single stylesheet entry (imports the files below)
│   ├── tokens.css           # 148 design tokens on :root
│   ├── base.css             # element resets and defaults
│   ├── helpers.css          # shared classes + keyframes
│   ├── cn.ts                # class-name joiner
│   ├── hooks.ts             # 10 hook & focus helpers (focus, layers, scroll lock, presence)
│   ├── foundations/         # Icon, 156 icons, Link, UnstyledLink, Portal
│   ├── actions/             # Button, ButtonGroup, Pagination
│   ├── forms/               # 18 form components + internal/ field & listbox helpers
│   ├── layout/              # 24 components for pages, cards, stacks and grids
│   ├── feedback/            # 17 status and feedback components
│   ├── overlays/            # 13 dialog, menu, popover and picker components
│   ├── data/                # 8 table and list components
│   ├── navigation/          # 10 shell and navigation components
│   ├── media/               # Avatar, Thumbnail, Image
│   ├── typography/          # Text, Heading, VisuallyHidden, Truncate, KeyboardKey
│   ├── utilities/           # Collapsible, Scrollable
│   ├── patterns/            # 9 inventory-oriented compositions
│   └── charts/              # Bar, Column, Donut and Line charts (SVG/CSS only)
├── dist/                    # build output: compiled ESM, .d.ts, CSS (generated)
├── showcase/                # Vite + React app with live demos and key-prop tables
│   ├── index.html, vite.config.ts, tsconfig.json
│   ├── public/favicon.svg
│   └── src/
│       ├── main.tsx, App.tsx, navigation.ts, showcase.css, vite-env.d.ts
│       ├── lib/             # kit.tsx (docs primitives), tokens.ts (foundation data)
│       └── pages/           # one module per showcase page + registry index.ts
├── demo/                    # static build of the showcase (generated)
├── docs/                    # guides and per-category references
│   ├── getting-started.md, theming.md, architecture.md
│   └── components/          # twelve references (foundations share typography.md)
├── scripts/                 # clean-dist.mjs, finalize-dist.mjs (CSS copy + ESM specifiers)
├── .github/workflows/       # ci.yml (typecheck/build), pages.yml (deploy demo/)
├── package.json, pnpm-lock.yaml, tsconfig.json, tsconfig.build.json
├── README.md, CONTRIBUTING.md, LICENSE, .gitignore
```

`dist/` and `demo/` are generated and git-ignored.

## Categories and exports

Every category folder has an `index.ts` barrel that re-exports its public
components and types; `src/index.ts` re-exports all 13 of them, plus `cn` and
the hooks. Twelve categories have their own stylesheet; `foundations/` has none
— `Icon` is styled in `helpers.css`, `Link`/`UnstyledLink` in `layout.css`, and
`Portal` has no styles. `src/foundations/Icons.tsx` is also exposed as the `inventoryx-ui/icons`
subpath.

| Category | Groups (showcase) | Component exports |
| --- | --- | --- |
| foundations | 2 | 4 (`Link`, `UnstyledLink`, `Portal`, `Icon`) |
| actions | 3 | 3 |
| forms | 17 | 18 (includes `FormLayoutGroup`) |
| layout | 18 | 24 (includes `CardHeader`, `CardSection`, `CardFooter`, `CardButton`, `GridCell`, `LayoutSection`) |
| feedback | 13 | 17 (includes four `Skeleton*` primitives and `ToastStack`) |
| overlays | 10 | 13 (includes `ModalSection`, `PopoverPane`, `PopoverSection`) |
| data | 4 | 8 (includes row/cell/item helpers) |
| navigation | 7 | 10 (includes `TabsPanel`, `NavigationSection`, `NavigationItem`) |
| media | 3 | 3 |
| typography | 5 (Foundations → Typography) | 5 |
| patterns | 8 | 9 (includes `StatGrid`) |
| charts | 4 | 4 |
| utilities | 5 (showcase groups Link, UnstyledLink, Portal here) | 2 |

Totals: **120 component exports** and **156 icon components**, plus **11
hook-module exports** (9 hooks and the helpers `getFocusableElements` and
`acquireScrollLock`; `useAppFrame` lives in the navigation barrel, the other ten
in `hooks.ts`), `cn`, `createIcon` and `defaultStatusMap` — **290 runtime
exports** in all, alongside **267 exported types**.

## Styling architecture

- **Tokens first.** Every visual decision reads a `:root` custom property from
  `tokens.css`. Component-scoped values use `--ui-*` names. See
  [Theming](./theming.md).
- **Plain, global CSS.** Components never import CSS. `styles.css` defines one
  predictable cascade; consumers import it once. Rules are unlayered.
- **BEM-ish naming.** `.ui-block`, `.ui-block__element`,
  `.ui-block--modifier`, with state modifiers such as `--disabled`, `--invalid`,
  `--open` and tone/variant/size modifiers generated from props.
- **Cross-component styling is intentional.** `data.css` adjusts `.ui-card` when
  it contains an `IndexTable`; `patterns.css` recolours `.ui-progress-bar__fill`
  inside `UsageMeter`; `layout.css` flattens `DataTable` and `FilterBar` inside
  `SectionCard`, and defines `.ui-link` / `.ui-unstyled-link` for foundations.
  This is why the full stylesheet is the supported entry point.
- **Responsive rules** are written per component (breakpoints at 479/480, 640,
  719/720, 920 and 1200px in CSS and in `Frame`/`Sheet`), plus intrinsic layouts
  with flex-wrap, `auto-fit`/`auto-fill` grids and horizontal scroll wrappers.
- **Motion** is opt-in per component with duration/easing tokens. `helpers.css`
  collapses animation and transition globally under `prefers-reduced-motion`,
  and most category stylesheets additionally disable their own component-level
  motion.

## Component architecture

**Foundations.** `createIcon(name, content)` wraps shared module-level SVG
shapes in `Icon`. `Icon` renders a 24×24 stroke SVG (`currentColor`, width 1.3),
sets `role="img"` only when labelled, and implements `motion="draw"` by cloning
shapes with `pathLength={1}` (cached in a `WeakMap`). `Link` writes `href` for
anchors and `to` for custom `component` renderers, merges `rel` when `external`,
and degrades to `aria-disabled` + prevented clicks when `disabled`. `Portal`
resolves `document.body` (or a supplied container) in an effect, so it renders
nothing during SSR and supports `onMountChange`.

**Layers and overlays.** `hooks.ts` owns a module-level layer stack. `useLayer`
attaches one capture-phase `keydown` (Escape) and `pointerdown` (outside)
listener while any layer is active; the topmost active layer handles the event
and refs mark "inside" regions. `useEscapeKey` and `useClickOutside` are thin
wrappers. `useFocusTrap` focuses on activation, wraps Tab/Shift+Tab and restores
the previously focused element if it is still connected. `useScrollLock` uses a
ref-counted `acquireScrollLock` that compensates for scrollbar width.
`usePresence(open, ms)` keeps overlay content mounted for the exit animation.
`Modal`, `Sheet`, `Popover`, `Tooltip`, `AlertPopup` and `Frame`'s drawer are
built on these primitives; none uses a positioning or headless-UI dependency.

**Portalled panels.** `Popover`, `Tooltip`, `Select`, `Combobox`, `Autocomplete`
and `ColorPicker` portal their floating panel to `document.body` and position it
with fixed coordinates measured from the anchor (`ResizeObserver` plus
scroll/resize listeners). Portalled panels use the `--z-popover` layer (610), so
they paint above modals (`--z-overlay` 600). `ToastStack` is fixed at
`--z-toast` (620) and is **not** portalled — mount one at the app root.

**Forms.** `internal/field.tsx` shares label, shell, footer, spinner and ARIA
wiring across the form controls (`TextField`, `TextArea`, `Select`, `Combobox`,
`Checkbox`, `RadioButton`, `ChoiceList`, `RangeSlider`, `DropZone`, `Filters`).
`internal/listbox.tsx` shares the filtered listbox state machine, keyboard
handling and anchoring for `Select`, `Combobox` and `Autocomplete`; each of them
wraps the panel in `Portal` itself. `Autocomplete` attaches behaviour to a
wrapper and clones the supplied `textField`, so the field must forward
props/events to its input (the package's `TextField` does). `DatePicker` is a
standalone calendar grid that shares only `cn` and icons with the other forms.

**Charts** are hand-drawn. `BarChart` and `ColumnChart` are divs sized by CSS
custom properties; `DonutChart` and `LineChart` are inline SVG. `ChartFrame`
renders `role="img"` with a generated description, a visually hidden data table
(or an exposed table for `LineChart`), and an empty state. `chart-utils.ts`
holds the pure helpers (clamping, max resolution, colours, largest-remainder
percentages).

**Domain vocabulary kept for fidelity.** Inventory-specific concepts remain part
of the library because the source of truth is an inventory product: the eight
`--color-status-*` palettes (new, dead, stuck, slowing, moving, fast-moving,
zero-stock, oversold), the corresponding `Badge` tones, `StatusBadge` and its
`defaultStatusMap`, `ProductCell`, and inventory icons such as `ProductIcon`,
`InventoryIcon` and `OrderIcon`. They are ordinary components and tokens — a
non-inventory app can ignore them or override `statusMap`.

**SSR and RSC.** Hooks are SSR-safe (`typeof document` guards, effects only).
Files that use hooks or DOM APIs start with `"use client"` (a few presentational
components that accept handlers, such as `Button` and `CardButton`, do not, so
they belong in a client component when given callbacks). `AppProvider`, `Frame`
and `Portal` render portal-dependent content only after mount.

## Packaging and build

`pnpm build` runs `prebuild` (`scripts/clean-dist.mjs`, which removes the old
`dist/`), then `tsc -p tsconfig.build.json`, then `scripts/finalize-dist.mjs`.
TypeScript emits one ESM file plus `.d.ts` and source maps per source module
into `dist/` (JSX compiled with `react-jsx`, target ES2022, `inlineSources` so
the maps are self-contained). The finalize script copies every `.css` file
preserving relative paths — `dist/styles.css` keeps its `@import` graph intact —
and rewrites relative imports in the emitted `.js` and `.d.ts` files to include
explicit `.js` extensions. `src/` keeps bundler-style extensionless imports;
`dist/` is therefore valid Node ESM (for SSR and native `import()`) as well as
bundler-friendly.

`package.json` declares:

- `main` → `dist/index.js`, `types` → `dist/index.d.ts`, `style` → `dist/styles.css`;
- `exports`: `.` and `./icons` (each with `types`, `import` and `default` conditions), `./styles.css`, `./package.json`;
- `files`: `dist`, `README.md`, `LICENSE`;
- `sideEffects: ["**/*.css"]`;
- `peerDependencies`: `react` and `react-dom` `^19.0.0`.

`prebuild` cleans `dist/`, `prepack` builds it before packing, and `prepublishOnly`
runs `pnpm verify`. There is no runtime dependency and no CommonJS build.

## Showcase architecture

The showcase is a Vite app rooted in `showcase/`. Its Vite config aliases the
public specifiers `inventoryx-ui`, `inventoryx-ui/icons` and
`inventoryx-ui/styles.css` to `src/`, so every demo is compiled from the same
source consumers import. There is no router dependency: `App.tsx` parses
`#/<page-slug>/<component-id>` hashes, scrolls to the anchor, updates the
document title and moves focus to `<main>` for page changes or to the anchored
card or section for `#/<slug>/<id>` deep links.

- `showcase/src/navigation.ts` lists the sidebar order, groups and page titles.
- `showcase/src/pages/index.ts` maps slugs to page modules. Each page module
  exports a default React component and a `meta` object (`description`, plus the
  ordered `components: [{ id, name }]` shown in the sidebar and used for
  component deep links).
- `showcase/src/lib/kit.tsx` provides the docs primitives: `PageHeader`,
  `ComponentCard`, `Example` (live preview with a collapsible code block),
  `PropsTable`, `CodeBlock`, `CopyButton`, `useCopyToClipboard`, `DocSection`,
  `FieldGroup` and the page-slug context.
- `showcase/src/lib/tokens.ts` provides colour groups, type-scale data and
  runtime token resolvers used by the foundations pages.
- `showcase/src/showcase.css` styles the showcase using the library's tokens.
  None of it is part of the package.

Showcase prop tables list the key props for quick reference; the complete
per-component tables live in [`docs/components/`](./components/actions.md).

`pnpm build:showcase` writes a static site to `demo/` with relative asset paths
(`base: "./"`), so it works from any GitHub Pages project path. The included
`pages.yml` workflow builds and deploys it.

## Limitations and deliberate choices

- **Light theme only.** Tokens define one light palette; no dark theme ships.
- **English defaults in some components.** Most user-facing strings are props,
  but a few defaults are fixed English text (for example the `Sheet` close
  label, `Frame` skip link, `TopBar` toggle labels, several `IndexFilters` and
  `Filters` labels, `RangeSlider` min/max aria labels and chart table headers).
- **No automated interaction tests.** Verification is type-checking, package and
  showcase builds, and manual interaction review through the showcase.
- **`ToastStack` is not portalled** and `ContextualSaveBar` is sticky, not
  fixed — mount them where they should render.
- **A few components are display-only by design**: `DatePicker` is a calendar
  grid (pair it with a field), charts do not support negative values, and
  `LineChart` scrolls horizontally below its 36rem minimum width.
