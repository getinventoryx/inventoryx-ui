# Styling and theming

The library is styled with one plain stylesheet and 148 CSS custom properties.
There is no Tailwind config, CSS-in-JS runtime or theme provider to learn —
override variables and every component follows.

## How styling works

`src/styles.css` is the only public stylesheet. It imports, in order:

1. `tokens.css` — 148 custom properties on `:root`.
2. `base.css` — element-level resets and defaults (`box-sizing`, body type,
   heading and link colours, focus-visible outline, autofill styles, form
   control inheritance).
3. `helpers.css` — shared classes (`.ui-visually-hidden`, `.ui-truncate`,
   `.ui-icon`, `.ui-enter`, `.ui-stagger`) and keyframes.
4. One stylesheet per component category: `layout`, `typography`, `media`,
   `utilities`, `actions`, `feedback`, `forms`, `overlays`, `data`, `navigation`,
   `patterns`, `charts`.

Classes follow a flat BEM convention with a `ui-` prefix — `.ui-button`,
`.ui-button__label`, `.ui-button--primary` — and component-local custom
properties are namespaced `--ui-*` (for example `--ui-button-height`,
`--ui-range-fill`, `--ui-grid-columns`). Global design decisions live in the
unprefixed tokens.

All rules are **unlayered**. They win over layered styles (such as Tailwind
utilities) and over app rules that load earlier with the same specificity. Load
`inventoryx-ui/styles.css` first and place your overrides after it.

## Overriding tokens

Set variables on `:root` (global theme) or on any wrapper element (scoped
theme). Tokens cascade, so a subtree can carry its own palette. For example,
this replaces the brand tokens with an indigo palette (the defaults are teal):

```css
:root {
  --color-primary: #4f5bd5;
  --color-primary-hover: #414cbb;
  --color-primary-active: #3943a8;
  --color-primary-subtle: rgba(79, 91, 213, 0.14);
  --color-primary-subtle-hover: rgba(79, 91, 213, 0.22);
  --color-primary-strong: #3b46ad;
  --color-primary-solid: #434fc4;
  --color-primary-solid-hover: #333da3;
  --color-border-focus: #5b6ae0;
  --color-text-link: #3b46ad;
}
```

Change the whole brand family together. A new `--color-primary` needs matching
hover, active, subtle, subtle-hover, strong, solid, solid-hover, focus and link
values, or hover and focus states will drift. The showcase's **Styling &
theming** page has a live playground with six ready-made palettes.

Semantic tokens — success, warning, critical, danger, info, attention, new and
the inventory status colours — are deliberately separate from the brand palette
so status meaning survives a rebrand.

## Token groups

All tokens are declared on `:root` in [`src/tokens.css`](../src/tokens.css).

| Group | Token prefix | What it controls |
| --- | --- | --- |
| Colour | `--color-*` | Surfaces, text, borders, brand, semantic feedback and inventory status palettes. |
| Typography | `--font-*`, `--text-*`, `--leading-*`, `--weight-*`, `--tracking-*` | Two font stacks, nine type sizes from 0.625rem to 2.75rem, line heights, weights and tracking. |
| Spacing | `--space-*` | Thirteen steps: `0`, `025` (0.125rem), `1`, `15` (0.375rem), `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12`, `16` (4rem). |
| Radius | `--radius-*` | `xs` 4px, `sm` 6px, `md` 10px, `lg` 16px, `xl` 20px, `full` 9999px. |
| Shadow | `--shadow-*` | Four elevations plus `--shadow-focus`, `--shadow-focus-critical`, `--shadow-focus-danger`. |
| Motion | `--duration-*`, `--ease-*`, `--motion-*` | Durations (fast 120ms, base 180ms, slow 320ms and component-specific ones), easings, stagger step (70ms) and shift distance (18px). |
| Controls | `--control-height-*` | `micro` 1.75rem, `slim` 2rem, `medium` 2.5rem, `large` 2.75rem. |
| Layers | `--z-*` | `sticky` 100, `overlay` 600, `progress` 601, `popover` 610, `toast` 620. |
| Layout | `--sidebar-width`, `--topbar-height`, `--page-max-width` | 240px, 56px and 1200px defaults read by `Frame`, `TopBar`, `Sticky` and `Page`. |

### Colour families

- **Surfaces** — `--color-canvas`, `--color-canvas-subdued`, `--color-surface`,
  `--color-surface-hover`, `--color-surface-active`, `--color-surface-selected`,
  `--color-surface-inverse`, `--color-overlay`.
- **Text** — `--color-text`, `--color-text-strong`, `--color-text-subtle`,
  `--color-text-disabled`, `--color-text-inverse`,
  `--color-text-inverse-subtle`, `--color-text-link`.
- **Borders** — `--color-border`, `--color-border-strong`,
  `--color-border-subtle`, `--color-border-focus`.
- **Brand** — `--color-primary`, `--color-primary-hover`,
  `--color-primary-active`, `--color-primary-subtle`,
  `--color-primary-subtle-hover`, `--color-primary-strong`,
  `--color-primary-solid`, `--color-primary-solid-hover`, `--color-on-primary`,
  `--color-on-solid`.
- **Semantic** — `success`, `warning`, `critical`, `danger`, `info`, `attention`
  and `new`, each with base, hover, subtle and border values. `danger` is an
  alias of `critical`.
- **Inventory status** — `new`, `dead`, `stuck`, `slowing`, `moving`,
  `fast-moving`, `zero-stock` and `oversold`, each with a `-strong` variant.
  These back the `Badge` status tones and `StatusBadge`.

The showcase's **Colours** page lists every colour token (73) with its resolved value.

## Fonts

Space Grotesk is the intended typeface and is not bundled. Load it yourself:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Or use your own typeface by overriding the stack:

```css
:root {
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

With `next/font`, assign the generated variable to `--font-sans` on `<html>`.

## Theming rules

- **Override tokens, not internals.** Change `:root` variables or pass component
  props. Rules that target `.ui-*` classes couple your app to implementation
  details.
- **Scope a theme when you need to.** Setting variables on a wrapper element
  themes only that subtree.
- **Layout tokens are themeable.** `--page-max-width`, `--sidebar-width` and
  `--topbar-height` are read by `Page`, `Frame`, `TopBar`, `ContextualSaveBar`
  and `Sticky`.
- **Motion respects `prefers-reduced-motion`.** `helpers.css` collapses
  animations and transitions globally, and most category stylesheets
  additionally disable their own component-level motion. `usePresence`-driven
  overlays still complete, just without visible motion.
- **Dark mode is not bundled.** The stylesheets ship a light theme only
  (`base.css` sets `color-scheme: light`). A dark theme can be built by
  overriding the surface,
  text, border and semantic tokens, but no dark palette ships because none has
  been verified.

## Component-local variables

Components expose a few custom properties for per-instance tuning without
touching global tokens:

| Prefix | Used by |
| --- | --- |
| `--ui-button-height`, `--ui-button-inline`, `--ui-button-radius`, `--ui-button-border-width` | `Button` (set by `size` modifiers) |
| `--ui-range-fill`, `--ui-range-ring`, `--ui-range-progress`, `--ui-range-start`, `--ui-range-end` | `RangeSlider` track fill and focus ring |
| `--ui-tag-bg`, `--ui-tag-fg`, `--ui-tag-border` | `Tag` tone colours |
| `--ui-form-gap`, `--ui-form-columns` | `FormLayoutGroup` |
| `--ui-grid-columns`, `--ui-grid-columns-sm/md/lg`, `--ui-grid-cell-*-span*` | `InlineGrid`, `Grid`, `GridCell` |
| `--ui-chart-value`, `--ui-chart-color`, `--ui-chart-index`, `--ui-chart-count`, `--ui-chart-height`, `--ui-chart-bar-width` | `BarChart`, `ColumnChart` |
| `--ui-banner-bg`, `--ui-banner-border`, `--ui-banner-accent` | `Banner` |
| `--ui-toast-accent` | `Toast` |
| `--ui-progress-fill` | `ProgressBar` |
| `--ui-stat-accent` | `Stat` |
| `--ui-index-table-sticky-top` | `IndexTable` sticky header offset |
