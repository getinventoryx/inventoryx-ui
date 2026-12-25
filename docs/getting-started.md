# Getting started

`inventoryx-ui` is a standalone React 19 component library: 120 components, 156
icons and 148 design tokens in one package, with React and React DOM as the only
dependencies. It ships compiled ESM and TypeScript declarations plus one plain
stylesheet — no build step, no CSS framework and no config file are required in
the consuming app.

The interactive showcase (`pnpm showcase`) demonstrates each component live, with
code snippets and key-prop tables; the complete prop tables are in this
documentation.

## Requirements

| Requirement | Notes |
| --- | --- |
| React / React DOM | `^19.0.0` (peer dependencies). Components rely on React 19 behaviour such as ref cleanup callbacks and the boolean `inert` attribute. |
| Runtime dependencies | None. Icons are inline SVG, charts are SVG and CSS, overlay positioning and focus management are implemented in the package. |
| Module format | ESM. Use a bundler `moduleResolution` of `Bundler` (or `NodeNext`). Works with Vite, webpack, Next.js, Remix, Rspack, esbuild and Parcel, and loads directly in Node ESM for SSR. |
| CSS | One plain global stylesheet using custom properties, `:has()`, `color-mix()`, container queries and logical properties — current evergreen browsers. |
| Font | Not bundled. Space Grotesk is expected; without it the stack falls back to `system-ui`. See [Theming](./theming.md#fonts). |
| Node.js | `^20.19.0 || >=22.12.0` for building this repository and running the showcase (the range Vite 8 supports). Consumers only need Node for their own tooling. |

## Install

```bash
npm install inventoryx-ui
# or
pnpm add inventoryx-ui
# or
yarn add inventoryx-ui
# or
bun add inventoryx-ui
```

## Import the stylesheet once

Import it at your application entry point **before** your own styles, or from
your global CSS:

```tsx
import "inventoryx-ui/styles.css";
```

```css
@import "inventoryx-ui/styles.css";
```

That single file imports the tokens, base element styles, helpers and every
component stylesheet in the required order. Components never import CSS
themselves. Load the full stylesheet rather than cherry-picking category files:
a few components style the internals of others (for example `ResourceList`
renders a `Select`, and `UsageMeter` recolours a `ProgressBar`).

## Use components

```tsx
import { Button, Card, CardSection, Page } from "inventoryx-ui";
import "inventoryx-ui/styles.css";

export function ProductsPage() {
  return (
    <Page title="Products" primaryAction={<Button>Add product</Button>}>
      <Card>
        <CardSection>Product list</CardSection>
      </Card>
    </Page>
  );
}
```

A larger example with the app shell:

```tsx
import {
  AppProvider,
  Button,
  Card,
  CardSection,
  Frame,
  Navigation,
  NavigationSection,
  Page,
} from "inventoryx-ui";
import "inventoryx-ui/styles.css";

const navigation = (
  <Navigation accessibilityLabel="Main">
    <NavigationSection
      title="Products"
      items={[{ label: "All products", url: "/products", selected: true }]}
    />
  </Navigation>
);

export function App() {
  return (
    <AppProvider>
      <Frame navigation={navigation}>
        <Page title="Products" primaryAction={<Button>Add product</Button>}>
          <Card>
            <CardSection>Product list</CardSection>
          </Card>
        </Page>
      </Frame>
    </AppProvider>
  );
}
```

`AppProvider` is optional. It supplies text direction, page max width and shared
navigation-drawer state; `Frame` falls back to local drawer state when no
provider is present. `AppProvider`, `Frame` and `Portal` are SSR-safe.

## Entry points

| Import specifier | What it exports |
| --- | --- |
| `inventoryx-ui` | Everything: components and their `*Props` types across 13 categories, `Icon`, `createIcon`, all 156 `*Icon` components, `cn`, 11 hook-module exports (9 hooks and 2 focus/scroll helpers) and `Portal` / `Link` / `UnstyledLink`. |
| `inventoryx-ui/icons` | Only the 156 icon components — useful when a bundle should not include the rest of the library. |
| `inventoryx-ui/styles.css` | Tokens, base styles, helpers and all 12 component stylesheets. |
| `inventoryx-ui/package.json` | Package metadata for tooling. |

In total the root entry exports 290 runtime values (120 components, 156 icon
components, 11 hook-module exports: 9 hooks and 2 focus/scroll helpers, plus
`cn`, `createIcon` and `defaultStatusMap`) and 267 types.

## Conventions worth knowing

- **Icons and action slots take elements, not component types.** Pass
  `leadingIcon={<PlusIcon />}`, not `leadingIcon={PlusIcon}`.
- **Icon-only controls need a label.** Use the component's
  `accessibilityLabel` prop, or `aria-label` on plain elements. `Icon` renders
  `role="img"` with a label when one is supplied and is `aria-hidden` otherwise.
- **Overlays are controlled.** `Modal`, `Sheet` and `AlertPopup` take `open` +
  `onClose`; `Popover` takes `active` + `onClose(reason)`; `AlertPopup` actions
  run their `onAction` callbacks. (`MenuBar` manages its own hover and click
  panel state.)
- **Select, Combobox and Autocomplete are custom listboxes.** They portal their
  panel to `document.body` and position it with fixed coordinates, so they work
  inside overflow-hidden containers.
- **Several components are intentionally controlled** — their value props have
  no internal value state: `Collapsible` (`open`), `RangeSlider`, `ChoiceList`,
  `SegmentedControl`, `TagInput` (`values`), `Combobox` (`selected`),
  `DatePicker`, `IndexFilters` (`mode`/`selectedView`), `Tabs` (`selected`) and
  `ColorPicker` (`value`). Some still keep incidental UI state such as a draft
  input or an open popover.
- **Components that use hooks or DOM APIs carry `"use client"`**, so they can be
  imported into React Server Components without a wrapper. A few presentational
  components that accept event handlers (`Button`, `CardButton`) do not, so use
  them inside your own client components.

## Frameworks

### Next.js (App Router)

Import components into server components directly; interactive ones are marked
as client components. The package ships compiled JavaScript and declaration
files, so `transpilePackages` is not needed. Load the stylesheet once in the
root layout:

```tsx
import "inventoryx-ui/styles.css";
```

For Space Grotesk, use `next/font/google` and point `--font-sans` at the
generated variable.

### Vite, Remix, webpack

Import the stylesheet from the app entry and use components normally. No plugin
is required.

### Tailwind CSS

Component styles are emitted **unlayered**, while Tailwind utilities live in
`@layer utilities`. Unlayered rules always win, so a utility class that sets a
property a component already defines is silently ignored. In practice:

- Do not override `background`, `border`, `border-radius`, `box-shadow`,
  `width`, `height`, `display`, `flex-direction` or `text-align` on a component
  with utility classes.
- Use props instead: `Card` supports `selected` and `elevation`
  (`"none" | "1" | "2" | "3"`), `CardButton` supports `selected` and `pressed`,
  and `Box` supports `padding`, `background`, `border`, `borderRadius` and
  `shadow`.
- `CardButton` is a flex column with `width: 100%`; padding, gap and
  `align-items` can still be set with utilities because the component does not
  define them.
- `ProgressBar` supports `size="micro"`, `tone="solid"` and `track="primary"`
  for a flat brand-coloured indicator.

Import `inventoryx-ui/styles.css` before your Tailwind entry, or in the same
entry right after `@import "tailwindcss";`.

See [Architecture](./architecture.md) for the source layout and
[CONTRIBUTING](../CONTRIBUTING.md) for development commands.
