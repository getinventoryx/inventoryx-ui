# Layout

Structural components that define page chrome, card composition, spacing primitives, responsive grids, and scroll-aware content. These pieces carry no product semantics: they arrange other components and own the shared spacing tokens, the 720 / 920 / 1200px grid breakpoints, and the small viewport rules at 640px. Every example is live and interactive in the showcase (`pnpm showcase`) at `#/layout`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Page`](../../src/layout/Page.tsx) | Full-screen wrapper with title, metadata, actions, content, and pagination slots. | `src/layout/Page.tsx` |
| [`PageHeader`](../../src/layout/PageHeader.tsx) | Standalone header block for content that is not wrapped in `Page`. | `src/layout/PageHeader.tsx` |
| [`PageActions`](../../src/layout/PageActions.tsx) | Groups secondary actions, custom children, and a primary action in page-header order. | `src/layout/PageActions.tsx` |
| [`PageStack`](../../src/layout/PageStack.tsx) | Vertical grid that stacks page sections with a consistent gap and optional stagger animation. | `src/layout/PageStack.tsx` |
| [`Card`](../../src/layout/Card.tsx) | Bordered surface for grouped content with elevation and selected states. | `src/layout/Card.tsx` |
| [`CardHeader`](../../src/layout/Card.tsx) | Card title row with a heading, optional sub-content, and trailing actions. | `src/layout/Card.tsx` |
| [`CardSection`](../../src/layout/Card.tsx) | Padded content region inside a card with an optional heading block and flush mode. | `src/layout/Card.tsx` |
| [`CardFooter`](../../src/layout/Card.tsx) | Top-bordered action row at the bottom of a card with alignment control. | `src/layout/Card.tsx` |
| [`CardButton`](../../src/layout/Card.tsx) | Card rendered as an interactive `<button>` for selection or navigation. | `src/layout/Card.tsx` |
| [`SectionCard`](../../src/layout/SectionCard.tsx) | Card with a built-in `SectionHeading` and padded body for table or filter sections. | `src/layout/SectionCard.tsx` |
| [`SectionHeading`](../../src/layout/SectionHeading.tsx) | Section title row combining a heading, inline hint, description, and actions. | `src/layout/SectionHeading.tsx` |
| [`FormSection`](../../src/layout/FormSection.tsx) | Card-based form group with heading, body, and footer/footer-actions slots. | `src/layout/FormSection.tsx` |
| [`Box`](../../src/layout/Box.tsx) | Token-driven container for padding, background, border, radius, shadow, and dimensions. | `src/layout/Box.tsx` |
| [`BlockStack`](../../src/layout/BlockStack.tsx) | Vertical flex stack with token gaps and cross/inline alignment. | `src/layout/BlockStack.tsx` |
| [`InlineStack`](../../src/layout/InlineStack.tsx) | Horizontal flex stack with token gaps, wrapping, and alignment. | `src/layout/InlineStack.tsx` |
| [`InlineGrid`](../../src/layout/InlineGrid.tsx) | Responsive grid whose column count changes at the 720 / 920 / 1200px breakpoints. | `src/layout/InlineGrid.tsx` |
| [`Grid`](../../src/layout/Grid.tsx) | Responsive grid paired with `GridCell` for column- and row-span placement. | `src/layout/Grid.tsx` |
| [`GridCell`](../../src/layout/Grid.tsx) | Child of `Grid` that spans columns and rows per breakpoint. | `src/layout/Grid.tsx` |
| [`Divider`](../../src/layout/Divider.tsx) | Horizontal rule using border tokens, with optional bleed into padded parents. | `src/layout/Divider.tsx` |
| [`Layout`](../../src/layout/Layout.tsx) | Page layout grid that becomes six columns at 920px and wider. | `src/layout/Layout.tsx` |
| [`LayoutSection`](../../src/layout/Layout.tsx) | Sized or secondary section placed inside `Layout`. | `src/layout/Layout.tsx` |
| [`Bleed`](../../src/layout/Bleed.tsx) | Applies negative margins from the space scale to extend content past padded parents. | `src/layout/Bleed.tsx` |
| [`Sticky`](../../src/layout/Sticky.tsx) | Pins content to the top of its scroll container and reports when it becomes stuck. | `src/layout/Sticky.tsx` |
| [`TextContainer`](../../src/layout/TextContainer.tsx) | Constrains line length for body copy with default, tight, or loose measures. | `src/layout/TextContainer.tsx` |

## Shared types

| Type | Values | Used by |
| --- | --- | --- |
| `Gap` | `"0" \| "025" \| "1" \| "15" \| "2" \| "3" \| "4" \| "5" \| "6" \| "8" \| "10"` | `Box`, `BlockStack`, `InlineStack`, `InlineGrid`, `Grid`, `Bleed` |
| `BoxBackground` | `"surface" \| "surface-subdued" \| "surface-selected" \| "inverse" \| "transparent"` | `Box` |
| `BoxBorderRadius` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `Box` |
| `BoxBorder` | `"none" \| "base" \| "strong" \| "subtle"` | `Box` |
| `BoxShadow` | `"none" \| "1" \| "2" \| "3" \| "4"` | `Box` |
| `BoxElement` | `"div" \| "span" \| "section" \| "article" \| "aside" \| "header" \| "footer" \| "nav" \| "ul" \| "ol" \| "li" \| "fieldset" \| "legend"` | `Box.as` |
| `CardElevation` | `"none" \| "1" \| "2" \| "3"` | `Card`, `SectionCard` |
| `GridSpanValue` | `{ xs?: number; sm?: number; md?: number; lg?: number }` | `GridColumns`, `GridSpan` |
| `GridSpan` | `number \| GridSpanValue` | `GridCell.columnSpan`, `GridCell.rowSpan` |
| `GridColumns` | `number \| GridSpanValue` | `Grid.columns` |
| `InlineGridColumns` | `number \| { xs?: number; sm?: number; md?: number; lg?: number }` | `InlineGrid.columns` |
| `LayoutSectionVariant` | `"oneHalf" \| "oneThird" \| "twoThirds" \| "fullWidth"` | `LayoutSection.variant` |
| `FormColumns` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | Form layout components (`src/forms/FormLayout.tsx`) |

## Page

Outer wrapper for a screen: renders the header (`title`, `subtitle`, metadata, actions) above a content area and an optional pagination row. Sets `max-width: var(--page-max-width)`, centres with `margin-inline: auto`, and applies vertical gap `space-5`.

**Demos:** `#/layout/page`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Heading text; rendered as `Heading` with `headingLg`, or `headingMd` when `compactTitle`. |
| `subtitle` | `React.ReactNode` | — | Subdued `bodyMd` paragraph below the title row. |
| `backAction` | `React.ReactNode` | — | Usually a back button, placed before the title. |
| `primaryAction` | `React.ReactNode` | — | Forwarded to the trailing `PageActions` as its primary action. |
| `secondaryActions` | `React.ReactNode` | — | Forwarded to the trailing `PageActions` as its secondary actions. |
| `fullWidth` | `boolean` | `false` | Removes the `--page-max-width` cap (`ui-page--full-width`). |
| `narrowWidth` | `boolean` | `false` | Caps width at 55% of `--page-max-width`; ignored when `fullWidth` is set. |
| `titleAs` | `"h1" \| "h2" \| "h3"` | `"h1"` | Heading element for `title`. |
| `titleMetadata` | `React.ReactNode` | — | Inline metadata shown beside the heading (for example a badge). |
| `additionalMetadata` | `React.ReactNode` | — | Row rendered below the subtitle in the title group. |
| `actionGroups` | `React.ReactNode \| React.ReactNode[]` | — | Custom action groups rendered before `PageActions`; `null`/`false` entries are dropped. |
| `pagination` | `React.ReactNode` | — | Rendered in a right-aligned row after the content. |
| `compactTitle` | `boolean` | `false` | Uses `headingMd` instead of `headingLg` for the title. |
| `titleHidden` | `boolean` | `false` | Visually hides the title while keeping it for assistive technology. |
| `animate` | `boolean` | `false` | Adds the `ui-enter` entrance animation class to the page header. |
| `...rest` | native `<div>` attributes | — | Forwards all other `<div>` attributes (`title` is omitted from the type). |

## PageHeader

Standalone header block that is not wrapped in `Page`: it owns its own bottom margin (`space-5`) and renders the same title group and actions row. Unlike `Page`, the metadata prop is called `metadata`, `actions` is a free-form node, and there is no content, pagination, width, or animation prop.

**Demos:** `#/layout/page-header`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Heading text rendered with `headingLg`, or `headingMd` when `compact`. |
| `subtitle` | `React.ReactNode` | — | Subdued paragraph below the title row, capped at 65ch. |
| `backAction` | `React.ReactNode` | — | Rendered before the title. |
| `titleMetadata` | `React.ReactNode` | — | Inline metadata beside the heading. |
| `metadata` | `React.ReactNode` | — | Muted metadata row below the subtitle. |
| `primaryAction` | `React.ReactNode` | — | Forwarded to the internal `PageActions`. |
| `secondaryActions` | `React.ReactNode` | — | Forwarded to the internal `PageActions`. |
| `actions` | `React.ReactNode` | — | Custom actions node rendered before the internal `PageActions`. |
| `level` | `"h1" \| "h2" \| "h3"` | `"h1"` | Heading element for `title`. |
| `compact` | `boolean` | `false` | Uses `headingMd` instead of `headingLg`. |
| `titleHidden` | `boolean` | `false` | Visually hides the title while keeping it accessible. |
| `...rest` | native `<header>` attributes | — | Forwards to the root `<header>` (`color` and `title` are omitted from the type). |

## PageActions

Action cluster for page headers: renders `secondaryActions`, then `children`, then `primaryAction`, right-aligned with `space-2` gaps. At 640px and below it spans the full width, aligns to the start, and gives both action groups their own full-width row.

**Demos:** `#/layout/page-actions`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `primaryAction` | `React.ReactNode` | — | Rendered last in the `.ui-page-actions__primary` wrapper. |
| `secondaryActions` | `React.ReactNode` | — | Rendered first in the `.ui-page-actions__secondary` wrapper. |
| `children` | `React.ReactNode` | — | Native children rendered between secondary and primary actions. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>`. |

## PageStack

Single-column grid that spaces page sections with `space-5`. With `animate`, adds `ui-stagger` so each direct child fades and slides in with a 70ms step delay; nested `ui-stagger` containers suppress the animation on their own children. Reduced-motion users get the near-instant animation fallback from the global stylesheet.

**Demos:** `#/layout/page-stack`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `animate` | `boolean` | `false` | Applies `ui-stagger` to the stack for staggered child entrances. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>`. |

## Card

Bordered, rounded surface (`--color-surface`, `--radius-lg`) with a `--shadow-1` base shadow. `selected` switches the border to the primary colour; `elevation` replaces the base shadow.

**Demos:** `#/layout/card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Primary-coloured border for the selected state. |
| `elevation` | `"none" \| "1" \| "2" \| "3"` | — (base shadow is `--shadow-1`) | Shadow token; `"none"` removes the shadow. Values outside the union are ignored. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## CardHeader

Header row for a `Card`: `space-5`/`space-6` padding, space-between layout, and wrapping. `title` is rendered as a `headingSm` heading and `children` sit directly under it; `actions` render in a right-hand cluster.

**Demos:** `#/layout/card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Heading content. |
| `actions` | `React.ReactNode` | — | Trailing action cluster, rendered only when provided. |
| `level` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading element for `title`. |
| `children` | `React.ReactNode` | — | Additional content stacked below the title inside the header content column. |
| `...rest` | native `<div>` attributes | — | Forwards to the header `<div>` (`title` is omitted from the type). |

## CardSection

Padded region (`space-5` block, `space-6` inline) inside a card. Passing `title`, `description`, or `actions` renders a section header row above the children; `flush` removes all padding for tables or media that should touch the edges.

**Demos:** `#/layout/card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Section heading (`headingSm`); also triggers the section header row. |
| `description` | `React.ReactNode` | — | Subdued `bodySm` description below the title. |
| `actions` | `React.ReactNode` | — | Trailing actions in the section header. |
| `level` | `"h3" \| "h4" \| "h5"` | `"h3"` | Heading element for `title`. |
| `flush` | `boolean` | `false` | Sets section padding to `0` (`ui-card__section--flush`). |
| `...rest` | native `<section>` attributes | — | Forwards to the `<section>` root (`title` is omitted from the type). |

## CardFooter

Bottom action row separated from the card body by a top border, with horizontal padding `space-6` and `space-2` gaps.

**Demos:** `#/layout/card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end" \| "space-between"` | `"end"` | Horizontal distribution of footer items. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>`. |

## CardButton

`<button>` styled as a card (`ui-card ui-card--interactive`): full width, column flex, hover border change, disabled opacity, and focus-visible outline. `selected` adds the primary border plus a tinted background (`--color-primary-subtle`).

**Demos:** `#/layout/card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Primary border and subtle tinted background for the selected card. |
| `pressed` | `boolean` | — | Passed to `aria-pressed` for toggle semantics. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native button type. |
| `...rest` | native `<button>` attributes | — | Forwards to the `<button>` (`color` is omitted from the type). |

## SectionCard

`Card` with built-in padding (`space-5`/`space-6`) that renders a `SectionHeading` when `title` is provided, followed by a body wrapper. Inside the body, `FilterBar` and `DataTable` are reset to borderless/transparent surfaces so they sit flush in the card; a `DataTable` with `bordered` keeps a single border.

**Demos:** `#/layout/section-card`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Renders the `SectionHeading`; omitted when not set. |
| `description` | `React.ReactNode` | — | Forwarded to `SectionHeading.description`. |
| `hint` | `React.ReactNode` | — | Forwarded to `SectionHeading.hint`. |
| `actions` | `React.ReactNode` | — | Forwarded to `SectionHeading.actions`. |
| `level` | `"h2" \| "h3" \| "h4"` | `"h2"` | Forwarded to `SectionHeading.level`. |
| `children` | `React.ReactNode` | — | Card body content; rendered inside `.ui-section-card__body` when not `null`. |
| `bodyClassName` | `string` | — | Extra class for the body wrapper. |
| `elevation` | `"none" \| "1" \| "2" \| "3"` | — | Forwarded to the underlying `Card`. |
| `selected` | `boolean` | — | Forwarded to the underlying `Card`. |
| `...rest` | native `<div>` attributes | — | Forwards to the underlying `Card` root (`color` and `title` are omitted from the type). |

## SectionHeading

Heading row for a section: title, inline hint, optional description, and right-aligned actions. `h2` uses `headingMd`; `h3` and `h4` use `headingSm`.

**Demos:** `#/layout/section-heading`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Heading content. |
| `description` | `React.ReactNode` | — | Subdued `bodySm` paragraph below the title row, capped at 65ch. |
| `hint` | `React.ReactNode` | — | Subdued `bodySm` span on the title row after the heading. |
| `actions` | `React.ReactNode` | — | Right-aligned action cluster. |
| `level` | `"h2" \| "h3" \| "h4"` | `"h2"` | Heading element and the variant switch (`h2` → `headingMd`). |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` and `title` are omitted from the type). |

## FormSection

`Card`-based form group with `space-5`/`space-6` padding and `space-4` internal gaps: a `SectionHeading`, a body grid, and an optional footer row with its own top border. The footer renders only when `footer` or `footerActions` is provided.

**Demos:** `#/layout/form-section`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Forwarded to `SectionHeading.title`. |
| `description` | `React.ReactNode` | — | Forwarded to `SectionHeading.description`. |
| `hint` | `React.ReactNode` | — | Forwarded to `SectionHeading.hint`. |
| `actions` | `React.ReactNode` | — | Forwarded to `SectionHeading.actions`. |
| `level` | `"h2" \| "h3" \| "h4"` | `"h2"` | Forwarded to `SectionHeading.level`. |
| `children` | `React.ReactNode` | required | Form body, rendered in `.ui-form-section__body`. |
| `footer` | `React.ReactNode` | — | Footer text or summary on the start side of the footer row. |
| `footerActions` | `React.ReactNode` | — | Footer action cluster on the end side of the footer row. |
| `...rest` | native `<div>` attributes | — | Forwards to the underlying `Card` root (`color` and `title` are omitted from the type). |

## Box

Token-driven `div` (or `as` element) for spacing, surfaces, borders, radius, shadow, and dimensions. Token props are validated at runtime: unknown values are dropped rather than emitted as classes, while `width`/`minWidth`/`maxWidth` numbers become pixels and blank strings are ignored. Inline `style` overrides win over the generated styles.

**Demos:** `#/layout/box`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `BoxElement` | `"div"` | Rendered element. |
| `padding` | `Gap` | — | All-sides padding mapped to `var(--space-<token>)`. |
| `paddingBlock` | `Gap` | — | Block-axis padding token. |
| `paddingInline` | `Gap` | — | Inline-axis padding token. |
| `background` | `BoxBackground` | — | Background token; `inverse` also sets inverse text colour. |
| `borderRadius` | `BoxBorderRadius` | — | Radius token. |
| `border` | `BoxBorder` | — | Border token; `none` resolves to `border: 0`. |
| `shadow` | `BoxShadow` | — | Shadow token (`--shadow-1` … `--shadow-4`, or `none`). |
| `width` | `string \| number` | — | CSS width; numbers are converted to `px`. |
| `minWidth` | `string \| number` | — | CSS min-width; numbers are converted to `px`. |
| `maxWidth` | `string \| number` | — | CSS max-width; numbers are converted to `px`. |
| `...rest` | native `<div>` attributes | — | Forwards to the rendered element (`color` is omitted from the type). |

## BlockStack

Column flex stack (`gap` default `space-2`). `align` controls `justify-content` along the column, `inlineAlign` controls `align-items`; without `inlineAlign` children stretch. `gap` is validated through `spaceVar` and falls back to `"2"` when invalid; `align` values are not validated at runtime.

**Demos:** `#/layout/block-stack`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end" \| "space-between" \| "space-around" \| "space-evenly"` | `"start"` | Main-axis distribution (`justify-content`). |
| `inlineAlign` | `"start" \| "center" \| "end" \| "baseline" \| "stretch"` | — (children stretch) | Cross-axis alignment (`align-items`). |
| `gap` | `Gap` | `"2"` | Gap between children. |
| `as` | `"div" \| "span" \| "ul" \| "ol" \| "li" \| "fieldset"` | `"div"` | Rendered element. |
| `...rest` | native `<div>` attributes | — | Forwards to the rendered element (`color` is omitted from the type). |

## InlineStack

Row flex stack (`gap` default `space-2`) that wraps by default. `align` controls `justify-content`, `blockAlign` controls `align-items`; without `blockAlign` children stretch. `gap` is validated through `spaceVar` and falls back to `"2"` when invalid.

**Demos:** `#/layout/inline-stack`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end" \| "space-between" \| "space-around" \| "space-evenly"` | `"start"` | Main-axis distribution (`justify-content`). |
| `blockAlign` | `"start" \| "center" \| "end" \| "baseline" \| "stretch"` | — (children stretch) | Cross-axis alignment (`align-items`). |
| `gap` | `Gap` | `"2"` | Gap between children. |
| `wrap` | `boolean` | `true` | Enables `flex-wrap: wrap`; `false` renders a nowrap row. |
| `as` | `"div" \| "span" \| "ul" \| "ol" \| "li"` | `"div"` | Rendered element. |
| `...rest` | native `<div>` attributes | — | Forwards to the rendered element (`color` is omitted from the type). |

## InlineGrid

Always-rendered `<div>` CSS grid with a token gap (default `space-4`). Column counts are resolved per breakpoint: base, `sm` at 720px, `md` at 920px, `lg` at 1200px.

- **Number** `columns` (default `2`): base 1, `sm` = `min(2, n)`, `md` = `n`, `lg` = `n`.
- **Object** `columns`: `xs` defaults to `2`; each later breakpoint inherits the previous value when omitted. Counts are floored to integers with a minimum of 1; non-finite values fall back to the inherited/default count.

**Demos:** `#/layout/inline-grid`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `number \| { xs?: number; sm?: number; md?: number; lg?: number }` | `2` | Column count, fixed or responsive. |
| `gap` | `Gap` | `"4"` | Gap between grid tracks. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## Grid

Always-rendered `<div>` CSS grid that shares its resolved column counts with child `GridCell`s through context. The default columns are responsive: 1 below 720px, 2 from 720px, 3 from 920px, and 4 from 1200px. A numeric `columns` value applies the same count at every breakpoint; an object cascades `xs` (default 1) into later breakpoints. Gap defaults to `space-4`.

**Demos:** `#/layout/grid`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `number \| { xs?: number; sm?: number; md?: number; lg?: number }` | `{ xs: 1, sm: 2, md: 3, lg: 4 }` | Column count, fixed or responsive. |
| `gap` | `Gap` | `"4"` | Gap between grid tracks. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## GridCell

Grid child that sets `grid-column: span` and `grid-row: span` per breakpoint. Column spans are clamped to the parent `Grid`'s column count; row spans are floored at 1 (using the `1 / 2 / 3 / 4` defaults outside a `Grid`), and omitted or invalid spans resolve to 1. Each breakpoint inherits the previous one unless overridden.

**Demos:** `#/layout/grid`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columnSpan` | `number \| { xs?: number; sm?: number; md?: number; lg?: number }` | `1` | Columns to span, fixed or per breakpoint, clamped to the parent column count. |
| `rowSpan` | `number \| { xs?: number; sm?: number; md?: number; lg?: number }` | `1` | Rows to span, fixed or per breakpoint. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## Divider

Native `<hr>` styled with border tokens: full width, zero margin, and a 1px top border. `bleed` expands the rule horizontally with matching negative inline margins: `xs` → `space-1`, `sm` → `space-2`, `md` → `space-4`, `lg` → `space-6` (which matches `Box` padding `1`, `2`, `4`, and `6`).

**Demos:** `#/layout/divider`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `borderColor` | `"base" \| "strong" \| "subtle"` | `"base"` | Border colour token. |
| `bleed` | `"none" \| "xs" \| "sm" \| "md" \| "lg"` | `"none"` | Negative inline bleed into a padded parent. |
| `...rest` | native `<hr>` attributes | — | Accepts and forwards native `<hr>` attributes. |

## Layout

Layout grid for a page body: a single column with `space-5` gaps below 920px, and a six-column grid with `align-items: start` at 920px and wider. Accepts native `<div>` attributes with no component-specific props.

**Demos:** `#/layout/layout`

### Props

Accepts native `<div>` attributes (no component-specific props).

## LayoutSection

Section placed inside `Layout`. Below 920px every section is full width in source order; at 920px and wider `variant` and `secondary` choose grid columns on the six-column grid:

| Variant | Primary columns | `secondary` columns |
| --- | --- | --- |
| `fullWidth` (default) | `1 / -1` (all six) | `5 / -1` (columns 5–6) |
| `twoThirds` | `1 / 5` (columns 1–4) | `3 / -1` (columns 3–6) |
| `oneHalf` | `1 / 4` (columns 1–3) | `4 / -1` (columns 4–6) |
| `oneThird` | `1 / 3` (columns 1–2) | `5 / -1` (columns 5–6) |

Primary sections occupy the leading columns and secondary sections the trailing columns, so a `secondary` section must follow its primary sibling in source order (for example `twoThirds` then secondary `oneThird`). Both examples are placed by CSS grid auto-placement; a secondary section placed first would take the leading columns before its primary sibling.

**Demos:** `#/layout/layout`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"oneHalf" \| "oneThird" \| "twoThirds" \| "fullWidth"` | `"fullWidth"` | Column span on the six-column desktop grid. |
| `secondary` | `boolean` | `false` | Places the section in the trailing columns. |
| `...rest` | native `<div>` attributes | — | Forwards to the section `<div>`. |

```tsx
<Layout>
  <LayoutSection variant="twoThirds">Main content</LayoutSection>
  <LayoutSection variant="oneThird" secondary>Sidebar</LayoutSection>
</Layout>
```

## Bleed

Expands content beyond a padded parent by applying negative margins derived from the `Gap` scale: each prop sets `calc(var(--space-<token>) * -1)` on the matching logical margin. Tokens are validated; unknown values are ignored. Inline `style` overrides win.

**Demos:** `#/layout/bleed`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `marginInline` | `Gap` | — | Negative inline margin on both sides. |
| `marginBlock` | `Gap` | — | Negative block margin on both sides. |
| `marginBlockStart` | `Gap` | — | Negative block-start margin. |
| `marginBlockEnd` | `Gap` | — | Negative block-end margin. |
| `marginInlineStart` | `Gap` | — | Negative inline-start margin. |
| `marginInlineEnd` | `Gap` | — | Negative inline-end margin. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## Sticky

Creates a `position: sticky` wrapper (`z-index: var(--z-sticky)`) preceded by a 1px-tall, `aria-hidden` sentinel that overlaps the content by `-1px` so it takes no layout space. A client-side `IntersectionObserver` watches the sentinel using the nearest scroll parent (`root` overrides it) with `rootMargin: -<offset>px 0px 0px 0px`; when the sentinel's bottom edge crosses the root's top edge, `ui-sticky--stuck` is added and `onStickyChange` fires on each state change.

- `offset={false}` (default): `top: 0`, observer margin 0.
- `offset={true}`: `top: var(--topbar-height, 0px)`; the observer reads `--topbar-height` from the sentinel's computed style.
- `offset` as a number: `top: <n>px`, negative or non-finite values resolve to 0.
- If `IntersectionObserver` is unavailable the component still renders, but stays unstuck.

**Demos:** `#/layout/sticky`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `offset` | `boolean \| number` | `false` | Top offset: a pixel number, or `true` to read `--topbar-height`. |
| `root` | `Element \| Document \| null` | nearest scroll parent | IntersectionObserver root; defaults to the nearest ancestor whose `overflow-x` or `overflow-y` is `auto`, `scroll`, or `overlay`. |
| `onStickyChange` | `(isSticky: boolean) => void` | — | Called when the stuck state changes. |
| `children` | `React.ReactNode` | — | Content of the sticky element. |
| `...rest` | native `<div>` attributes | — | Forwards to the sticky `<div>` (not the sentinel); `color` is omitted from the type. |

## TextContainer

Constrains line length: `max-width: 60ch` by default, `40ch` with `spacing="tight"`, and `80ch` with `spacing="loose"`.

**Demos:** `#/layout/text-container`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `spacing` | `"tight" \| "loose"` | — (`60ch` base) | Selects the 40ch tight or 80ch loose measure. |
| `children` | `React.ReactNode` | — | Text content. |
| `...rest` | native `<div>` attributes | — | Forwards to the root `<div>` (`color` is omitted from the type). |

## Notes

- **Breakpoints.** Layout CSS uses three min-width breakpoints: 720px (`sm`, the first column step for `Grid`/`InlineGrid`), 920px (`md`, `Layout` switches to six columns and grids take their third step), and 1200px (`lg`, the final `Grid`/`InlineGrid` step). Max-width 640px rules shrink `Page` padding and gap, stack `PageHeader`/`PageActions` actions full width, and reduce `SectionCard`/`FormSection` padding to `space-4`. The 479px breakpoint is not in `layout.css`: it comes from `Frame` (`navigation.css`), which reduces the main region padding to `space-3`.
- **Page inside Frame.** `Frame` already pads its main region (`space-4`, `space-6` at 920px and up, `space-3` at 479px and below) and caps content at `--page-max-width` (1200px). `Page` adds its own padding (`space-6` / `space-5`, or `space-4` / `space-3` at 640px and below) and its own 1200px cap, so the two paddings stack; use `fullWidth` on `Page` to stop double-capping content inside the frame. `Page` sets `overflow-x: clip`, which clips horizontal overflow without creating a scroll container.
- **Card separators.** Adjacent `CardSection`s, and a `CardSection` directly after a `CardHeader`, receive a 1px top border automatically. Placing a `Divider` directly between them suppresses that border (`.ui-card__header + .ui-divider + .ui-card__section` and `.ui-card__section + .ui-divider + .ui-card__section` reset the top border), so the divider draws the single rule instead of a doubled line.
- **`CardSection` `flush`.** `flush` sets padding to zero, which is how tables and media sit edge to edge inside a `Card`; the inter-section top border still applies.
- **Sticky caveats.** `position: sticky` resolves against the nearest scrolling ancestor, so an ancestor with `overflow: hidden` or `overflow: clip` between `Sticky` and that scroll container prevents it from sticking. The nearest-scroll-parent search only looks for `auto`, `scroll`, or `overlay` overflow, so pass `root` when the scroll container is known or is not an ancestor. `Sticky` renders a fragment (sentinel plus sticky box), and `...rest`/`style` apply to the sticky box only.
- **`Grid` defaults.** Leaving `columns` unset gives responsive columns `{ xs: 1, sm: 2, md: 3, lg: 4 }` (1 → 2 at 720px → 3 at 920px → 4 at 1200px). Passing a number fixes the same count at every breakpoint, and cell spans are clamped to that count.
- **Token validation.** `Box` validates `background`, `borderRadius`, `border`, and `shadow` against fixed token lists, and `gap`/padding tokens are validated through `spaceVar`; invalid values are dropped. `BlockStack` and `InlineStack` accept `Gap` and validate it the same way (falling back to `"2"`), but their narrower `as` unions (`div`, `span`, `ul`, `ol`, `li`, plus `fieldset` for `BlockStack`) and `align`/`inlineAlign`/`blockAlign` values are TypeScript-only constraints.
- **`PageHeader` vs `Page`.** `PageHeader` is a self-contained `<header>` block for pages that are not wrapped in `Page`: it has its own bottom margin, uses `metadata` (not `additionalMetadata`), `level` (not `titleAs`), `compact` (not `compactTitle`), and a free-form `actions` node, and it has no content, pagination, width, or animation props. `Page` owns the outer wrapper, content region, pagination slot, `fullWidth`/`narrowWidth`, and the `ui-enter` header animation.
- **Animation.** `Page`'s `animate` adds `ui-enter` to its header only (a short horizontal slide and fade). `PageStack`'s `animate` adds `ui-stagger` to its direct children, which animate `ui-enter` with a 70ms per-child delay capped at the eighth child; nested `ui-stagger` instances do not animate their children. The global `prefers-reduced-motion: reduce` rule reduces both to near-zero duration.
