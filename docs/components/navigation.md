# Navigation & shell

The app shell is composed as `AppProvider` → `Frame` → `TopBar` + `Navigation` → page content, with `MenuBar`, `Tabs` and `Breadcrumbs` covering horizontal menus, panel switching and trails. Everything is router-agnostic: links are plain `<a href>` anchors, and `MenuBar` additionally accepts a `renderLink` callback so a router's link component can replace its anchors. Live, interactive demos with code snippets are on the showcase (`pnpm showcase`), hash route `#/navigation`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`AppProvider`](../../src/navigation/AppProvider.tsx) | Optional context wrapper supplying `dir`, `maxWidth` and shared navigation-drawer state to a `Frame`. | `src/navigation/AppProvider.tsx` |
| [`useAppFrame`](../../src/navigation/AppProvider.tsx) | Hook returning the nearest `AppProvider` context, or a local-state fallback outside one. | `src/navigation/AppProvider.tsx` |
| [`Frame`](../../src/navigation/Frame.tsx) | App shell with skip link, sidebar/drawer navigation, optional top bar and a focusable `<main>`. | `src/navigation/Frame.tsx` |
| [`Navigation`](../../src/navigation/Navigation.tsx) | `<nav>` landmark rendering a list of sections or items. | `src/navigation/Navigation.tsx` |
| [`NavigationSection`](../../src/navigation/Navigation.tsx) | Titled group of navigation rows inside a `Navigation`. | `src/navigation/Navigation.tsx` |
| [`NavigationItem`](../../src/navigation/Navigation.tsx) | Navigation row that is an anchor with `url`, a button otherwise, and can hold a nested sublist. | `src/navigation/Navigation.tsx` |
| [`TopBar`](../../src/navigation/TopBar.tsx) | Sticky `<header>` with optional navigation toggle, search region, secondary and user areas. | `src/navigation/TopBar.tsx` |
| [`MenuBar`](../../src/navigation/MenuBar.tsx) | Horizontal `<nav>` menu with hover/click panels of sectioned links. | `src/navigation/MenuBar.tsx` |
| [`Tabs`](../../src/navigation/Tabs.tsx) | Controlled tab list with roving tabindex, arrow-key navigation and an animated indicator. | `src/navigation/Tabs.tsx` |
| [`TabsPanel`](../../src/navigation/Tabs.tsx) | `role="tabpanel"` container shown or hidden by `active`. | `src/navigation/Tabs.tsx` |
| [`Breadcrumbs`](../../src/navigation/Breadcrumbs.tsx) | `<nav>` trail of links ending in the current page. | `src/navigation/Breadcrumbs.tsx` |

## AppProvider

Optional provider. Supplies `{ dir, maxWidth, navigationOpen, setNavigationOpen, toggleNavigation }` to `Frame` and `useAppFrame()` consumers. Renders a `<div className="ui-app-provider">` with `dir` set to the configured direction. Exports `AppProviderProps` and `AppProviderConfig`.

**Demos:** `#/navigation/app-provider`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `config` | `AppProviderConfig` | — | Direction and content width settings. |
| `children` | `React.ReactNode` | — | Usually a single `Frame`; any descendant can call `useAppFrame()`. |
| `className` | `string` | — | Merged onto the `ui-app-provider` wrapper `<div>`. |

`AppProviderConfig` is `{ dir?: "ltr" | "rtl"; maxWidth?: string }`: `dir` defaults to `"ltr"` and is applied to the wrapper and to `Frame`; `maxWidth` caps `Frame`'s `.ui-frame__content` container.

`AppProvider` is optional: without one, `Frame` manages its drawer with local state and `useAppFrame()` returns a per-call-site fallback (`dir: "ltr"`, `maxWidth: undefined`), so separate consumers do not share `navigationOpen`.

## useAppFrame

Reads the nearest `AppProvider` context. Outside a provider it returns a fallback backed by local React state.

**Demos:** `#/navigation/app-provider`

Returns `{ dir: "ltr" | "rtl", maxWidth?: string, navigationOpen: boolean, setNavigationOpen: (open: boolean) => void, toggleNavigation: () => void }`; without a provider `dir` is `"ltr"`, `maxWidth` is `undefined` and the drawer state is local to the calling component.

## Frame

App shell layout. Renders a hard-coded "Skip to content" link, an optional `<aside aria-label="Sidebar">` holding `navigation`, an optional top bar above a focusable `<main>`, and a backdrop when the drawer is open. Does not forward other native attributes. Exports `FrameProps`.

**Demos:** `#/navigation/frame`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `navigation` | `React.ReactNode` | — | Sidebar content, usually a `Navigation`; when omitted no sidebar renders and no toggle props are injected. |
| `topBar` | `React.ReactNode` | — | Rendered above `<main>`; a custom component element is cloned with `onNavigationToggle`, `navigationExpanded` and `navigationId` when `navigation` is set. |
| `children` | `React.ReactNode` | — | Page content rendered inside `<main>`, width-limited by `maxWidth`. |
| `contained` | `boolean` | `false` | Makes the frame fill its parent (`height: 100%`, relative positioning) and positions the sidebar, backdrop and skip link absolutely instead of relative to the viewport. |
| `className` | `string` | — | Merged onto the root `.ui-frame`. |

### Notes

- **Breakpoint:** desktop is detected with `matchMedia("(min-width: 920px)")` through `useSyncExternalStore` (server snapshot `false`); below 920px an open navigation becomes a drawer, and at 920px and wider `navigationOpen` is reset to `false`.
- **Top bar cloning:** only a valid React element whose `type` is not a host string, and only when `navigation` is set, is cloned with `{ onNavigationToggle, navigationExpanded, navigationId }`; other `topBar` values render untouched.
- **Skip link:** text is hard-coded as "Skip to content" and targets `<main id>`, which has `tabIndex={-1}` so focus lands on it.
- **Drawer:** when active, `useLayer` dismisses on Escape (and the backdrop click), `useScrollLock` locks scrolling, `useFocusTrap` traps focus in the sidebar, and the body wrapper gets `inert`. The sidebar is `inert` whenever not on desktop and not open.
- **Padding:** `<main>` adds its own padding (`--space-4`, `--space-6` at 920px and wider, `--space-3` at 479px and narrower) and the content container is centered with `max-width: var(--page-max-width)` unless `maxWidth` overrides it; a `Page` inside brings its own padding, so both apply cumulatively.

## Navigation

`<nav>` landmark wrapping a `<ul>` of sections or items. Sets `aria-label` from `accessibilityLabel`, then an `aria-label` passed in `...rest`, then `"Main"`.

**Demos:** `#/navigation/navigation`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accessibilityLabel` | `string` | `"Main"` | Sets `aria-label` on `<nav>`. |
| `children` | `React.ReactNode` | — | `NavigationSection` or `NavigationItem` elements. |
| `className` | `string` | — | Merged onto `<nav>`. |
| `...rest` | `React.ComponentProps<"nav">` minus `children` | — | Native `<nav>` attributes, spread before `aria-label` and `className`. |

## NavigationSection

Grouped list of navigation rows with an optional heading. Renders a `<li>` containing the heading (when `title` is set) and a nested `<ul>` of `NavigationItem`s. Exports `NavigationSectionProps`.

**Demos:** `#/navigation/navigation`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Uppercase section heading; omit for an unlabelled group. |
| `items` | `NavigationItemProps[]` | — | Required rows, each rendered as a `NavigationItem` at depth `0`. |
| `titleAs` | `"h2" \| "h3"` | `"h2"` | Heading element used for `title`. |
| `className` | `string` | — | Merged onto the section's `<li>`. |

## NavigationItem

Navigation row. With `url` it renders an `<a href>`; otherwise a `<button type="button">`. When `items` is non-empty it also renders a chevron toggle button and a nested sublist. Exports `NavigationItemProps`.

**Demos:** `#/navigation/navigation`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Row label; a string label also names the toggle `"Toggle <label>"` (otherwise `"Toggle section"`). |
| `url` | `string` | — | Renders the row as an anchor to this URL; without it the row is a button. |
| `icon` | `React.ReactNode` | — | Decorative leading icon, wrapped in `aria-hidden="true"`. |
| `badge` | `React.ReactNode` | — | Trailing content such as a count or `Badge`. |
| `disabled` | `boolean` | `false` | Disables the button natively; anchors get `aria-disabled="true"`, `tabIndex={-1}` and prevented clicks. Also disables the chevron toggle. |
| `selected` | `boolean` | `false` | Applies the selected style and `aria-current="page"`; a selected item or descendant expands its parent sublist. |
| `onAction` | `() => void` | — | Called on row activation (not on the chevron toggle). |
| `items` | `NavigationItemProps[]` | — | Nested rows rendered at `depth + 1` in a collapsible sublist. |
| `depth` | `number` | `0` | Nesting level, written as `data-depth`; depths 1–3 add indentation. |
| `className` | `string` | — | Merged onto the item's `<li>`. |

### Notes

- **Nested items:** the row button gets `aria-expanded` and `aria-controls` and toggles the sublist on click; the separate chevron button does the same and adds keyboard handling: ArrowRight/ArrowDown expand, ArrowLeft/ArrowUp collapse. The sublist lives in a wrapper `<div id>` (the `aria-controls` target, `aria-hidden` when collapsed) whose inner `<ul>` is `inert` while collapsed.
- **Selection:** the sublist starts expanded when the item or any descendant is selected and expands again whenever that condition becomes true; rows set `aria-current="page"` when selected.

## TopBar

Sticky `<header>` at `--z-sticky`. Lays out a start section (toggle and `children`), an optional search region and a trailing actions section. Exports `TopBarProps`.

**Demos:** `#/navigation/top-bar`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Leading content after the navigation toggle, such as a brand or workspace name. |
| `searchField` | `React.ReactNode` | — | Rendered inside a `role="search" aria-label="Search"` region centered in the bar. |
| `secondaryMenu` | `React.ReactNode` | — | Rendered before `userMenu`; CSS hides it at viewports 719px wide and narrower. |
| `userMenu` | `React.ReactNode` | — | Trailing account area. |
| `onNavigationToggle` | `() => void` | — | Shows the toggle button and handles its clicks; the toggle is not rendered without it. |
| `navigationExpanded` | `boolean` | `false` | Sets `aria-expanded` on the toggle and switches its label between "Open navigation" and "Close navigation". |
| `navigationId` | `string` | — | Sets `aria-controls` on the toggle (Frame passes the sidebar id). |
| `className` | `string` | — | Merged onto the `<header>`. |
| `...rest` | `React.ComponentProps<"header">` minus `children` | — | Native `<header>` attributes, spread before `className`. |

### Notes

- The toggle button exists only when `onNavigationToggle` is supplied, and CSS hides it at 920px and wider; `secondaryMenu` is hidden at 719px and narrower.

## MenuBar

Horizontal `<nav>` of top-level entries. Items without `sections` render as a direct link (`url` set) or as non-interactive text; items with `sections` render a trigger button that opens one full-width panel containing all sections. Exports `MenuBarProps`, `MenuBarItem`, `MenuBarSection`, `MenuBarLink` and `MenuBarLinkRenderProps`.

**Demos:** `#/navigation/menu-bar`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MenuBarItem[]` | — | Top-level entries. |
| `accessibilityLabel` | `string` | `"Main"` | Sets `aria-label` on `<nav>`; an `aria-label` in `...rest` is the fallback. |
| `renderLink` | `(props: MenuBarLinkRenderProps) => React.ReactNode` | `<a {...props} />` | Replaces the anchor for direct links and panel links. |
| `className` | `string` | — | Merged onto `<nav>`. |
| `...rest` | `React.ComponentProps<"nav">` minus `children` | — | Native `<nav>` attributes; `onPointerEnter`/`onPointerLeave` are composed with the hover timers and other handlers spread before the built-ins. |

### Item, section and link shapes

| Interface | Field | Type | Description |
| --- | --- | --- | --- |
| `MenuBarItem` | `id` | `string` | Stable identifier used for keys and generated DOM ids. |
| `MenuBarItem` | `label` | `React.ReactNode` | Trigger text. |
| `MenuBarItem` | `url` | `string` | Direct link target; only used when `sections` is empty. |
| `MenuBarItem` | `disabled` | `boolean` | Disables the trigger (native `disabled`) or renders a disabled direct link as a span. |
| `MenuBarItem` | `selected` | `boolean` | Marks the item selected; a selected section link also marks its parent item. |
| `MenuBarItem` | `sections` | `MenuBarSection[]` | Panel content; presence of sections turns the item into a trigger button (any `url` is ignored). |
| `MenuBarSection` | `id` | `string` | Key for the section. |
| `MenuBarSection` | `title` | `React.ReactNode` | Optional section heading. |
| `MenuBarSection` | `description` | `React.ReactNode` | Optional paragraph under the title. |
| `MenuBarSection` | `links` | `MenuBarLink[]` | Links rendered in the section. |
| `MenuBarLink` | `id` | `string` | Key for the link. |
| `MenuBarLink` | `label` | `React.ReactNode` | Link label. |
| `MenuBarLink` | `url` | `string` | Link target; a disabled link or one without `url` renders as a span. |
| `MenuBarLink` | `description` | `React.ReactNode` | Optional secondary line under the label. |
| `MenuBarLink` | `badge` | `React.ReactNode` | Optional trailing content. |
| `MenuBarLink` | `disabled` | `boolean` | Renders the link as a span with `aria-disabled="true"`. |
| `MenuBarLink` | `selected` | `boolean` | Adds the selected class and `aria-current="page"`. |

### MenuBarLinkRenderProps

`React.AnchorHTMLAttributes<HTMLAnchorElement>` minus `href` and `children`, plus `href: string` and `children: React.ReactNode`. For direct item links the props include `href`, `className`, `aria-current` and `children`; for panel links they also include `onClick` (the close handler), which a custom link must forward for the panel to close on navigation.

### Notes

- **Hover intent:** mouse pointer enter on a trigger opens after 80ms (or immediately if another panel is open); mouse leave from the nav closes after 150ms; closing panel presence lasts 180ms via `usePresence`.
- **Activation and dismissal:** clicking a trigger toggles its panel, and the native trigger button handles Enter and Space. Escape closes and refocuses the open trigger, a `pointerdown` outside the nav closes, and there is no arrow-key roving between triggers.
- **Panel and selection:** the panel is absolutely positioned inside the `<nav>` (not portalled), `role="region"` with `aria-labelledby` pointing at the trigger, `data-state` of `open`/`closed`, and `hidden`/`inert` once fully closed; IDs derive from `useId`. An open trigger is styled selected; otherwise an item is styled selected while no panel is open when it or a descendant link has `selected`. `aria-current="page"` is set on direct links (when selected and closed) and on panel links (when selected), not on trigger buttons.

## Tabs

Controlled tab list. Selection lives in `selected`/`onSelect`; the component renders `role="tablist"` buttons, an indicator span and optional panels. Exports `TabsProps` and `TabDescriptor`.

**Demos:** `#/navigation/tabs`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TabDescriptor[]` | `[]` | Tabs to render. |
| `selected` | `string` | — | Required `id` of the active tab. |
| `onSelect` | `(id: string) => void` | — | Required; called with the tab id on click and on keyboard navigation. |
| `fitted` | `boolean` | `false` | Tabs share the available width equally. |
| `accessibilityLabel` | `string` | — | Sets `aria-label` on the tablist; an `aria-label` in `...rest` is the fallback. |
| `children` | `React.ReactNode` | — | Usually `TabsPanel` elements; wrapped in `.ui-tabs__panels` when present. |
| `className` | `string` | — | Merged onto the root `<div>`. |
| `...rest` | `React.ComponentProps<"div">` minus `children`, `onSelect` | — | Native `<div>` attributes on the root. |

`TabDescriptor` is `{ id: string; content: React.ReactNode; panelId?: string; accessibilityLabel?: string }`: `id` is passed to `onSelect` and compared with `selected`, `content` is the visible label, `panelId` overrides the panel DOM id for `aria-controls` and `TabsPanel` matching, and `accessibilityLabel` sets the tab's `aria-label`.

### Notes

- **Keyboard:** roving tabindex (`0` on the selected tab, or the first tab when `selected` matches none). ArrowLeft/ArrowRight wrap with RTL awareness from the computed direction, Home/End jump to the ends, and selection follows focus (automatic activation). The selected tab is scrolled into view in the tablist.
- **Indicator and linking:** a decorative `aria-hidden` span is positioned from `offsetLeft`/`offsetWidth` of the selected tab, re-measured with `ResizeObserver` on the list and tabs, on window resize, and after `document.fonts.ready`. A tab's `aria-controls` is `panelId` when set, otherwise `id` while `children` are present, and `TabsPanel` derives its `aria-labelledby` by matching its `id` against `panelId ?? id`.

## TabsPanel

Tab panel. Renders a `<div role="tabpanel">` with `tabIndex={0}` that is hidden via the `hidden` attribute while inactive. Exports `TabsPanelProps`.

**Demos:** `#/navigation/tabs`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id of the panel; must match the tab's `panelId ?? id`. |
| `active` | `boolean` | — | Shows the panel; when false the panel stays mounted and hidden. |
| `children` | `React.ReactNode` | — | Panel content. |
| `className` | `string` | — | Merged onto the panel `<div>`. |

`aria-labelledby` is set automatically to the controlling tab's id when the panel is rendered inside `Tabs`; outside a `Tabs` it is omitted.

## Breadcrumbs

`<nav>` trail. Renders `backAction` (when given), then an ordered list of crumbs separated by `aria-hidden` chevrons. Defaults `aria-label` to `"Breadcrumb"` unless one is passed in `...rest`. Exports `BreadcrumbsProps` and `Breadcrumb`.

**Demos:** `#/navigation/breadcrumbs`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `breadcrumbs` | `Breadcrumb[]` | — | Trail items from root to current page. |
| `backAction` | `React.ReactNode` | — | Optional control rendered before the trail, such as a back `Button`. |
| `className` | `string` | — | Merged onto `<nav>`. |
| `...rest` | `React.ComponentProps<"nav">` minus `children` | — | Native `<nav>` attributes; `aria-label` defaults to `"Breadcrumb"`. |

`Breadcrumb` is `{ content: React.ReactNode; url?: string }`, where `url` is a link target that is ignored on the last crumb.

### Notes

- The last crumb is always a `<span aria-current="page">`, even if `url` is set; non-last crumbs with `url` render as `<a href>`, and those without a `url` render as plain spans. The separator chevron is mirrored under `[dir="rtl"]` via CSS, and the file needs no `"use client"` directive.
