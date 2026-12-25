# Typography & foundations

This page covers the icon renderer `Icon` and its factory `createIcon`, the 156 named `*Icon` components, the `Link`, `UnstyledLink` and `Portal` primitives, and the type primitives `Text`, `Heading`, `VisuallyHidden`, `Truncate` and `KeyboardKey`. Fonts are not bundled: the styles expect `Space Grotesk` through `--font-sans` (and `--font-mono` for keys and code), so load it yourself or point the tokens at another family. Live, interactive demos are on the showcase (`pnpm showcase`) at `#/typography` and `#/icons`, with the link and portal demos on `#/utilities`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Icon`](../../src/foundations/Icon.tsx) | Base SVG renderer for every icon: 24×24 viewBox, `currentColor` stroke, labelling and optional stroke-draw motion. | `src/foundations/Icon.tsx` |
| [`createIcon`](../../src/foundations/Icon.tsx) | Factory that returns a named `Icon` component from SVG shape content. | `src/foundations/Icon.tsx` |
| [`Link`](../../src/foundations/Link.tsx) | Styled anchor (`ui-link`) with `url`, external, disabled and custom `component` handling. | `src/foundations/Link.tsx` |
| [`UnstyledLink`](../../src/foundations/Link.tsx) | Same behaviour as `Link` with the `ui-unstyled-link` class instead of link styling. | `src/foundations/Link.tsx` |
| [`Portal`](../../src/foundations/Portal.tsx) | Renders children into `document.body` or a given container after mount, with no styles or focus management. | `src/foundations/Portal.tsx` |
| [`Text`](../../src/typography/Text.tsx) | Polymorphic text primitive that applies a required type-scale variant plus tone, weight, alignment and utility flags. | `src/typography/Text.tsx` |
| [`Heading`](../../src/typography/Heading.tsx) | Semantic heading (`h1`–`h6`) with the display variants `headingSm` through `heading2xl`. | `src/typography/Heading.tsx` |
| [`VisuallyHidden`](../../src/typography/VisuallyHidden.tsx) | Hides content visually while keeping it available to assistive technology. | `src/typography/VisuallyHidden.tsx` |
| [`Truncate`](../../src/typography/Truncate.tsx) | Single-line ellipsis `<span>` that defaults its `title` to string children. | `src/typography/Truncate.tsx` |
| [`KeyboardKey`](../../src/typography/KeyboardKey.tsx) | `<kbd>` key cap in `micro` and `slim` sizes. | `src/typography/KeyboardKey.tsx` |

## Icons

`Icon` renders an `<svg>` with `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth={1.3}`, `strokeLinecap="round"`, `strokeLinejoin="round"` and `focusable="false"`. `size` defaults to `20` and sets both `width` and `height`; colour is inherited from the surrounding text colour. An icon is labelled when `accessibilityLabel` (or a passed `aria-label` / `aria-labelledby`) is present: it then defaults to `role="img"`; otherwise it gets `aria-hidden="true"`. The SVG styling comes from `src/helpers.css` (`ui-icon`, `ui-icon--draw`).

With `motion="draw"`, the renderer walks the children and adds `pathLength={1}` to every `path`, `circle`, `rect`, `line`, `polyline`, `polygon` and `ellipse` shape that does not already set it (fragments are traversed; results are memoised in a `WeakMap`). The CSS then strokes the shapes on with `stroke-dasharray: 1`, staggered by shape order (0 / 60 / 110 / 160 ms) using `--duration-draw` (620 ms) and `--ease-standard`. The icon redraws with `--duration-redraw` (520 ms) on its own hover and when an interactive ancestor (`button`, `a`, `[role="button"]`, `label`, `summary`) is hovered or focus-visible (`label` uses focus-within). Under `prefers-reduced-motion: reduce` the animation and dash array are removed and the icon stays static.

**Demos:** `#/icons/icon`, `#/icons/gallery` (and `#/icons/create-icon` for the factory).

### Icon props

`IconProps` is `Omit<React.SVGProps<SVGSVGElement>, "color"> & { size?: IconSize | number; accessibilityLabel?: string; motion?: "draw" | "none" }`. `IconSize` is `16 | 20 | 24 | 32`. `Icon` itself also requires `children` (`React.ReactNode`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `IconSize \| number` | `20` | Sets the `width` and `height` attributes of the SVG. |
| `motion` | `"draw" \| "none"` | `"none"` | `"draw"` adds `ui-icon--draw`, assigns `pathLength={1}` to shape children and animates the stroke. |
| `accessibilityLabel` | `string` | — | Accessible name; takes precedence over an `aria-label` passed in `...rest`. When set (or when `aria-labelledby` is passed) the icon defaults to `role="img"`, otherwise it is `aria-hidden="true"`. |
| `role` | `React.AriaRole` | `"img"` when labelled | Explicit role; `role ?? (labelled ? "img" : undefined)` lets you override the default. |
| `className` | `string` | — | Merged with `ui-icon` (and `ui-icon--draw`) through `cn`. |
| `children` | `React.ReactNode` | — (required on `Icon`) | Shape elements to draw; named icons supply this through `createIcon`. |
| `...rest` | `Omit<React.SVGProps<SVGSVGElement>, "color">` | — | Native SVG attributes, spread onto the `<svg>` after the built-in stroke/fill defaults (so they can be overridden) but before `role`, `aria-label`, `aria-labelledby` and `aria-hidden`. |

### createIcon(name, content)

Returns a function component with `displayName = name` that renders `<Icon {...props}>{content}</Icon>`; it does not forward refs. `name` is the display name, `content` is the static shape tree drawn in a 24×24 viewBox (it is not a render prop).

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | `displayName` of the generated component. |
| `content` | `React.ReactNode` | SVG shape elements (`path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`) in a 24×24 viewBox. |

### Icon set

All 156 named components below are built with `createIcon` in `src/foundations/Icons.tsx`. They are exported from the package root (`inventoryx-ui`) and from the `inventoryx-ui/icons` entry. Count: **156**.

| Group | Count | Components |
| --- | --- | --- |
| Actions and editing | 25 | `PlusIcon`, `MinusIcon`, `CheckIcon`, `XIcon`, `CheckCircleIcon`, `XCircleIcon`, `EditIcon`, `DeleteIcon`, `CopyIcon`, `DuplicateIcon`, `DragHandleIcon`, `FilterIcon`, `SearchIcon`, `ExternalIcon`, `LinkIcon`, `ShareIcon`, `DownloadIcon`, `UploadIcon`, `SaveIcon`, `UndoIcon`, `RedoIcon`, `SendIcon`, `PrintIcon`, `PaperclipIcon`, `ArchiveIcon` |
| Direction and sorting | 12 | `ArrowRightIcon`, `ArrowLeftIcon`, `ArrowUpIcon`, `ArrowDownIcon`, `ChevronDownIcon`, `ChevronUpIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `DoubleChevronLeftIcon`, `DoubleChevronRightIcon`, `SortAscendingIcon`, `SortDescendingIcon` |
| Media and capture | 9 | `ImageIcon`, `ImagesIcon`, `CameraIcon`, `VideoIcon`, `MicrophoneIcon`, `VolumeIcon`, `PlayIcon`, `PauseIcon`, `StopIcon` |
| Layout and navigation | 12 | `HomeIcon`, `GridIcon`, `ListIcon`, `MenuIcon`, `MoreHorizontalIcon`, `MoreVerticalIcon`, `SettingsIcon`, `SidebarIcon`, `LayoutIcon`, `GlobeIcon`, `CompassIcon`, `LanguageIcon` |
| Commerce and inventory | 28 | `ProductIcon`, `ProductAddIcon`, `CollectionIcon`, `InventoryIcon`, `OrderIcon`, `CustomerIcon`, `CustomersIcon`, `DiscountIcon`, `TagIcon`, `PriceTagIcon`, `CartIcon`, `PaymentIcon`, `PointOfSaleIcon`, `WalletIcon`, `GiftCardIcon`, `ShipmentIcon`, `LocationIcon`, `ReturnIcon`, `RefundIcon`, `TaxIcon`, `ReceiptIcon`, `BarcodeIcon`, `QrCodeIcon`, `PackageIcon`, `GiftIcon`, `StoreIcon`, `CurrencyIcon`, `PercentIcon` |
| Communication and feedback | 22 | `MailIcon`, `PhoneIcon`, `MediumIcon`, `RedditIcon`, `ChatIcon`, `CommentIcon`, `BellIcon`, `MegaphoneIcon`, `QuestionIcon`, `InfoIcon`, `WarningIcon`, `AlertCircleIcon`, `AlertDiamondIcon`, `BugIcon`, `LightbulbIcon`, `StarIcon`, `StarFilledIcon`, `HeartIcon`, `ThumbsUpIcon`, `ThumbsDownIcon`, `BookmarkIcon`, `FlagIcon` |
| People | 5 | `PersonIcon`, `PersonAddIcon`, `UserIcon`, `UsersIcon`, `ProfileIcon` |
| Charts and analytics | 8 | `ChartLineIcon`, `ChartBarIcon`, `ChartDonutIcon`, `TrendingUpIcon`, `TrendingDownIcon`, `TargetIcon`, `AnalyticsIcon`, `DataTableIcon` |
| Date, time, security and infrastructure | 26 | `CalendarIcon`, `CalendarCheckIcon`, `ClockIcon`, `HistoryIcon`, `TimerIcon`, `ShieldIcon`, `ShieldCheckMarkIcon`, `LockIcon`, `UnlockIcon`, `KeyIcon`, `EyeIcon`, `EyeOffIcon`, `CodeIcon`, `TerminalIcon`, `DatabaseIcon`, `ServerIcon`, `CloudIcon`, `SunIcon`, `MoonIcon`, `MagicIcon`, `LightningIcon`, `AutomationIcon`, `WorkflowIcon`, `MobileIcon`, `DesktopIcon`, `TabletIcon` |
| Devices, tools and misc | 9 | `NoteIcon`, `FolderIcon`, `FolderAddIcon`, `ClipboardIcon`, `HashtagIcon`, `AdjustIcon`, `WrenchIcon`, `LiveIcon`, `ThemeIcon` |

## Typography

The type system is driven by tokens in `src/tokens.css` and applied by `src/typography/typography.css` (visually-hidden and truncate classes live in `src/helpers.css`). Size steps: `--text-2xs` 0.625rem, `--text-xs` 0.75rem, `--text-sm` 0.875rem, `--text-md` 1rem, `--text-lg` 1.25rem, `--text-xl` 1.5rem, `--text-2xl` 1.875rem, `--text-3xl` 2.25rem, `--text-4xl` 2.75rem. Weights: `--weight-regular` 400, `--weight-medium` 500, `--weight-semibold` 600, `--weight-bold` 700. Leading: `--leading-tight` 1.2, `--leading-normal` 1.5, `--leading-relaxed` 1.55. Tracking: `--tracking-tight` -0.01em, `--tracking-normal` 0, `--tracking-wide` 0.06em. Families: `--font-sans: "Space Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif` and `--font-mono: ui-monospace, "SF Mono", "Cascadia Code", monospace`. `Text` and `Heading` map named variants onto these tokens; `Text`'s `variant` is required.

| Variant | Font size | Line height | Weight | Tracking |
| --- | --- | --- | --- | --- |
| `bodySm` | `--text-sm` | `--leading-normal` | regular | — |
| `bodyMd` | `--text-md` | `--leading-relaxed` | regular | — |
| `bodyLg` | `--text-lg` | `--leading-relaxed` | regular | — |
| `headingSm` | `--text-lg` | `--leading-tight` | semibold | `--tracking-tight` |
| `headingMd` | `--text-xl` | `--leading-tight` | semibold | `--tracking-tight` |
| `headingLg` | `--text-2xl` | `--leading-tight` | semibold | `--tracking-tight` |
| `headingXl` | `--text-3xl` | `--leading-tight` | semibold | `--tracking-tight` |
| `heading2xl` (Heading only) | `--text-4xl` | `--leading-tight` | semibold | `--tracking-tight` |

## Text

Polymorphic paragraph primitive rendered as `p` by default. Always emits `ui-text`; the variant, tone, weight, alignment, truncate, break-word and numeric classes are appended through `cn` with your `className` last. On the heading variants, `tone="default"` resolves to `--color-text-strong`. When `truncate` is on and `children` is a string, the string becomes the native `title` unless `title` is passed.

**Demos:** `#/typography/text`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `ElementType` | `"p"` | Element or component to render; its props and ref are accepted and `color` is omitted. |
| `variant` | `"bodySm" \| "bodyMd" \| "bodyLg" \| "headingSm" \| "headingMd" \| "headingLg" \| "headingXl"` | — (required) | Type role from the scale table above. |
| `tone` | `"default" \| "subdued" \| "strong" \| "success" \| "warning" \| "critical" \| "info" \| "inverse" \| "caution" \| "magic"` | `"default"` | Foreground colour token. |
| `fontWeight` | `"regular" \| "medium" \| "semibold" \| "bold"` | — | Overrides the weight that comes with the variant. |
| `alignment` | `"start" \| "center" \| "end"` | — | Text alignment (`text-align: start/center/end`). |
| `truncate` | `boolean` | `false` | Single-line ellipsis (`ui-text--truncate`); string children become the `title` unless `title` is passed. |
| `breakWord` | `boolean` | `false` | `overflow-wrap: anywhere` and `word-break: break-word` so long words cannot overflow. |
| `numeric` | `boolean` | `false` | Tabular figures (`font-variant-numeric: tabular-nums`). |
| `...rest` | `Omit<React.ComponentPropsWithRef<As>, "color">` | — | Remaining element props, including `children`, `title`, `className` and `ref`, forwarded to the rendered element. |

## Heading

Semantic heading element with the display sizes. The element level (`as`, `h1`–`h6`, default `h2`) and the visual size (`variant`, required) are independent: choose `as` for the document outline. Always emits `ui-heading` plus the variant, tone and optional alignment class. On an inverse `Box`, tones are remapped to the inverse palette.

**Demos:** `#/typography/heading`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | `"h2"` | Heading level for the document outline, not for size. |
| `variant` | `"headingSm" \| "headingMd" \| "headingLg" \| "headingXl" \| "heading2xl"` | — (required) | Visual size from the type scale. |
| `tone` | `TextTone` (`default`, `subdued`, `strong`, `success`, `warning`, `critical`, `info`, `inverse`, `caution`, `magic`) | `"default"` | Foreground colour token. |
| `alignment` | `"start" \| "center" \| "end"` | — | Text alignment. |
| `...rest` | `Omit<React.ComponentPropsWithRef<As>, "color">` | — | Remaining heading element props, including `children`, `className` and `ref`, spread onto the rendered element. |

## VisuallyHidden

Hides content visually (1px clipped box, `ui-visually-hidden`) while keeping it available to assistive technology, for icon context, supplementary labels and skip links. With `focusable`, the `ui-visually-hidden--focusable` modifier restores normal visibility on `:focus` or `:focus-within`.

**Demos:** `#/typography/visually-hidden`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `ElementType` | `"span"` | Element to render; its props and ref are accepted. |
| `focusable` | `boolean` | `false` | Becomes visible when the element or a descendant receives focus, for skip links. |
| `...rest` | `Omit<React.ComponentPropsWithRef<As>, "color">` | — | Remaining element props, forwarded to the rendered element. |

## Truncate

Renders a single `<span>` with `ui-truncate` (`display: inline-block; min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap`) for table cells and tight columns. `title` defaults to the string `children` so the full text stays reachable on hover.

**Demos:** `#/typography/truncate`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | string `children` | Tooltip text. |
| `...rest` | `React.ComponentProps<"span">` | — | Native span attributes; `className` is merged after `ui-truncate` with `cn`. |

## KeyboardKey

Renders a `<kbd>` with `ui-keyboard-key` and `ui-keyboard-key--{size}`, styled with `--font-mono`, medium weight, a strong border with a 2px bottom edge and `nowrap`. `size` picks `micro` or `slim`; `accessibilityLabel` sets `aria-label` for symbol keys, and `...rest` is spread after it so a passed `aria-label` wins.

**Demos:** `#/typography/keyboard-key`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"micro" \| "slim"` | `"slim"` | Key cap size: `micro` uses `--text-2xs` and `--space-5` min-height; `slim` uses `--text-xs` and `--space-6` min-height. |
| `accessibilityLabel` | `string` | — | Overrides what assistive technology announces for symbol keys. |
| `...rest` | `React.ComponentProps<"kbd">` | — | Native `<kbd>` attributes and `ref`, spread after the built-in `aria-label`. |

## Link

A `"use client"` component that renders a styled anchor (`ui-link`: link colour, underline, focus-visible ring from `src/layout/layout.css`) or a custom element. `url` becomes `href` on anchors and is passed to custom components as both `href` and `to`, so router links need no adapter; `href` itself is omitted from the prop type. With `external`, an anchor or custom component gets `target="_blank"` and `rel` is merged: your existing `rel` tokens are kept and `noopener` and `noreferrer` are added without duplicates. An intrinsic non-anchor `component` (for example `button`) receives the class and props but no destination and no `external` handling.

With `disabled`, `target` is removed; intrinsic elements also lose `href` and `to`, while a custom component with a `url` receives it as both `href` and `to`. The link additionally gets `aria-disabled="true"`, `tabIndex={-1}` and an `onClick` that calls `preventDefault()` and then still invokes your own `onClick`. `accessibilityLabel` sets `aria-label` and takes precedence over one passed through `...rest`. `ref` is forwarded to the rendered element.

**Demos:** `#/utilities/link`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `string` | — | Destination. Sets `href` on anchors; custom components receive it as both `href` and `to`. |
| `external` | `boolean` | `false` | When an anchor or custom component is rendered, sets `target="_blank"` and merges `noopener noreferrer` into `rel`. |
| `component` | `React.ElementType` | `"a"` | Element or component to render instead of `"a"`. Custom components receive `href` and `to`; other intrinsic elements get no destination attribute. |
| `accessibilityLabel` | `string` | — | Sets `aria-label`; overrides an `aria-label` passed through `...rest`. |
| `disabled` | `boolean` | `false` | Removes `href` and `target`, sets `aria-disabled="true"` and `tabIndex={-1}`, and calls `preventDefault` on click while still calling your `onClick`. |
| `className` | `string` | — | Merged after `ui-link` with `cn`. |
| `ref` | `React.Ref<HTMLElement>` | — | Forwarded to the rendered anchor, component or element. |
| `children` | `React.ReactNode` | — | Link content. |
| `...rest` | `Omit<React.ComponentPropsWithoutRef<"a">, "href">` | — | Other anchor attributes and event handlers, forwarded to the rendered element. |

## UnstyledLink

The same implementation and prop type (`UnstyledLinkProps = LinkProps`) as `Link`, with `ui-unstyled-link` instead of `ui-link`: it inherits colour, drops the underline and keeps only the shared `:focus-visible` ring. `url`, `external`, `disabled`, `component` and `accessibilityLabel` behave identically. Padding, borders and hover states come from your `className` or `style`.

**Demos:** `#/utilities/unstyled-link`

### Props

UnstyledLink accepts every prop in the [`Link` props table](#link) above. Its only difference is the base class:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | — | Merged after `ui-unstyled-link` with `cn`. |
| `...rest` | `Omit<React.ComponentPropsWithoutRef<"a">, "href">` | — | Other anchor attributes and event handlers, forwarded to the rendered element. |

## Portal

A `"use client"` component that renders its children into a host element with `createPortal`. It ships no styles and no focus management; it only moves the DOM. The host is resolved in an effect after mount: `container` when given, otherwise `document.body`. Because the host starts as `null`, `Portal` renders `null` on the server and on the first client render, which makes it SSR-safe, and re-resolves when `container` changes. If no host can be resolved, it returns `null`.

`onMountChange` is called with `true` once the children are portalled into the host, and with `false` when the portal leaves that host or unmounts. It is read through a ref, so the latest callback is used without re-running the effect. With `disabled`, the portal is skipped and the children render inline at the `Portal` position.

**Demos:** `#/utilities/portal`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Content to render into the host, or inline when `disabled`. |
| `container` | `Element \| DocumentFragment \| null` | `document.body` | Element that receives the portalled children; read in an effect after mount. |
| `onMountChange` | `(mounted: boolean) => void` | — | Called with `true` once the children are portalled into the host, and with `false` when the portal leaves that host or unmounts. |
| `disabled` | `boolean` | `false` | Skips the portal and renders children inline at the `Portal`'s position. |
