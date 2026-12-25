# InventoryX UI

**A standalone React 19 component library and design system extracted from InventoryX.**  
120 components, 156 icons and 148 design tokens in one package, with no runtime dependencies beyond React.

[Quick start](#quick-start) · [Components](#components) · [Styling & theming](#styling--theming) · [Showcase](#showcase) · [Contributing](CONTRIBUTING.md) · [Getting started](docs/getting-started.md) · [Website](https://getinventoryx.com/)

## Quick start

```bash
npm install inventoryx-ui
```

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

Requires React 19 and React DOM 19 (peer dependencies), a bundler that resolves ESM and a modern browser. Fonts are not bundled — load Space Grotesk yourself or point `--font-sans` at another family. The app-shell example and entry points are in [Getting started](docs/getting-started.md).

## Components

Live demos, code snippets and key-prop tables are in the [showcase](showcase/); the complete per-component prop tables are in [`docs/components/`](docs/components/).

| Category | Headline exports | Reference |
| --- | --- | --- |
| Typography & foundations | `Icon`, `createIcon`, 156 icons, `Link`, `UnstyledLink`, `Portal`, `Text`, `Heading`, `VisuallyHidden`, `Truncate`, `KeyboardKey` | [Typography & foundations](docs/components/typography.md) |
| Actions | `Button`, `ButtonGroup`, `Pagination` | [Actions](docs/components/actions.md) |
| Forms | `Form`, `FormLayout`, `Label`, `InlineError`, `TextField`, `TextArea`, `Select`, `Combobox`, `Autocomplete`, `Checkbox`, `RadioButton`, `ChoiceList`, `RangeSlider`, `Tag`, `Filters`, `DropZone`, `DatePicker` | [Forms](docs/components/forms.md) |
| Layout | `Page`, `PageHeader`, `PageActions`, `PageStack`, `Card`, `SectionCard`, `SectionHeading`, `FormSection`, `Box`, `BlockStack`, `InlineStack`, `InlineGrid`, `Grid`, `Divider`, `Layout`, `Bleed`, `Sticky`, `TextContainer` | [Layout](docs/components/layout.md) |
| Feedback & status | `Banner`, `Badge`, `Toast`, `ToastStack`, `ProgressBar`, `Spinner`, `Loading`, `Skeleton*`, `SkeletonTabs`, `CalloutCard`, `EmptyState`, `Indicator`, `ExceptionList`, `ContextualSaveBar` | [Feedback](docs/components/feedback.md) |
| Overlays | `Modal`, `Sheet`, `Popover`, `Tooltip`, `InfoTooltip`, `AlertPopup`, `ActionList`, `ActionMenu`, `IndexFilters`, `ColorPicker` | [Overlays](docs/components/overlays.md) |
| Data display | `IndexTable`, `DataTable`, `ResourceList`, `DescriptionList` | [Data display](docs/components/data.md) |
| Navigation & shell | `AppProvider`, `Frame`, `Navigation`, `TopBar`, `MenuBar`, `Tabs`, `Breadcrumbs` | [Navigation](docs/components/navigation.md) |
| Media | `Avatar`, `Thumbnail`, `Image` | [Media](docs/components/media.md) |
| Patterns | `Stat`, `StatGrid`, `UsageMeter`, `ProductCell`, `StatusBadge`, `SegmentedControl`, `TagInput`, `LoadingState`, `FilterBar` | [Patterns](docs/components/patterns.md) |
| Charts | `BarChart`, `ColumnChart`, `DonutChart`, `LineChart` | [Charts](docs/components/charts.md) |
| Primitives & utilities | `Collapsible`, `Scrollable`, 8 hooks + 2 helpers from `hooks.ts`, `cn` | [Primitives & utilities](docs/components/utilities.md) |

[Architecture](docs/architecture.md#categories-and-exports) breaks all 120 component exports down by category.

## Styling & theming

Import the single stylesheet once, before your own CSS. Any of the 148 CSS variables from [`src/tokens.css`](src/tokens.css) can be overridden on `:root` (or on a wrapper to scope a theme) — for example, this swaps the brand tokens to indigo (the defaults are teal):

```tsx
import "inventoryx-ui/styles.css";
```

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

See [Styling and theming](docs/theming.md) for the token map, fonts and component-local variables, and [Tailwind CSS](docs/getting-started.md#tailwind-css) for utility-class ordering.

## Showcase

`showcase/` is a Vite + React site that imports the library through its public specifiers: live demos, key-prop tables, the colour and type scales, a searchable icon gallery and a theme playground.

```bash
pnpm install
pnpm showcase          # http://localhost:5180
pnpm verify            # typecheck, build the package and build the showcase
```

`pnpm build` writes the publishable package to `dist/`; `pnpm build:showcase` writes the static showcase to `demo/`. Both folders are generated and ignored by git.

**Publish the showcase:** push the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. The included [`pages.yml`](.github/workflows/pages.yml) workflow builds and deploys `demo/` on every push to `main`.

Development needs Node.js `^20.19.0 || >=22.12.0` and pnpm 10. All commands are listed in [CONTRIBUTING.md](CONTRIBUTING.md); the repository layout and design notes are in [Architecture](docs/architecture.md).

## Good to know

- **Light theme only.** Tokens define one light palette; overriding them is the supported path to a dark theme.
- **ESM only.** There is no CommonJS build; the package loads in bundlers and native Node ESM.
- **CSS is unlayered.** Component rules win over Tailwind utilities for the properties they set; use component props for those.
- **Inventory vocabulary is part of the library.** The `--color-status-*` tokens, `Badge` status tones, `StatusBadge` and `ProductCell` come from the product the library was extracted from; ignore them or override `statusMap`.
- **More caveats** — fixed English defaults, `ToastStack` mounting, chart limits — are in [Architecture](docs/architecture.md#limitations-and-deliberate-choices).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are welcome.

## License

[MIT](LICENSE) © InventoryX
