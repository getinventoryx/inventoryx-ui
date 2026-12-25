# Feedback & status

Feedback & status components report outcomes, progress and inventory state: inline banners, badges, toasts, progress and loading indicators, skeleton placeholders, callout and empty surfaces, status dots, exception lists and a sticky save bar. They are presentational and mostly stateless; only `Banner` (dismissal), `Toast` (timers/exit) and `ContextualSaveBar` (open/closed visibility) keep local UI state. Every component accepts `className` (appended to its root class list) and forwards native attributes to its root element. Live, interactive demos for each component are on the showcase (`pnpm showcase`) at `#/feedback`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Banner`](../../src/feedback/Banner.tsx) | Inline status message with tone, appearance, icon, actions and optional dismissal. | `src/feedback/Banner.tsx` |
| [`Badge`](../../src/feedback/Badge.tsx) | Compact label for statuses, counts and categories, with 37 tones and three sizes. | `src/feedback/Badge.tsx` |
| [`Toast`](../../src/feedback/Toast.tsx) | Transient notification with tone, action and timed dismissal. | `src/feedback/Toast.tsx` |
| [`ToastStack`](../../src/feedback/Toast.tsx) | Fixed-position stack that places toasts in a viewport corner. | `src/feedback/Toast.tsx` |
| [`ProgressBar`](../../src/feedback/ProgressBar.tsx) | Determinate or indeterminate horizontal progress indicator. | `src/feedback/ProgressBar.tsx` |
| [`Spinner`](../../src/feedback/Spinner.tsx) | Small or large loading ring, announced as a status region by default. | `src/feedback/Spinner.tsx` |
| [`Loading`](../../src/feedback/Loading.tsx) | Centered loading surface pairing a large spinner with an optional title and content. | `src/feedback/Loading.tsx` |
| [`SkeletonBodyText`](../../src/feedback/Skeleton.tsx) | Placeholder bars standing in for body copy. | `src/feedback/Skeleton.tsx` |
| [`SkeletonDisplayText`](../../src/feedback/Skeleton.tsx) | Single placeholder bar standing in for a display heading. | `src/feedback/Skeleton.tsx` |
| [`SkeletonThumbnail`](../../src/feedback/Skeleton.tsx) | Square placeholder standing in for a thumbnail image. | `src/feedback/Skeleton.tsx` |
| [`SkeletonPage`](../../src/feedback/Skeleton.tsx) | Page-shaped placeholder with an optional title bar and content slot. | `src/feedback/Skeleton.tsx` |
| [`SkeletonTabs`](../../src/feedback/SkeletonTabs.tsx) | Row of placeholder tab bars for a tab list. | `src/feedback/SkeletonTabs.tsx` |
| [`CalloutCard`](../../src/feedback/CalloutCard.tsx) | Section card with a heading, body, actions and an illustration. | `src/feedback/CalloutCard.tsx` |
| [`EmptyState`](../../src/feedback/EmptyState.tsx) | Centered empty-state block with an optional heading, body and action. | `src/feedback/EmptyState.tsx` |
| [`Indicator`](../../src/feedback/Indicator.tsx) | Small coloured status dot with an optional pulse. | `src/feedback/Indicator.tsx` |
| [`ExceptionList`](../../src/feedback/ExceptionList.tsx) | List of pass/fail items with one tone-driven icon per list. | `src/feedback/ExceptionList.tsx` |
| [`ContextualSaveBar`](../../src/feedback/ContextualSaveBar.tsx) | Sticky bar with Save and Discard actions for unsaved changes. | `src/feedback/ContextualSaveBar.tsx` |

## Banner

Inline message for page- or section-level status with a tone-derived icon, optional title, description, actions and dismissal. **Demos:** `#/feedback/banner`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"info" \| "success" \| "warning" \| "critical" \| "danger"` | `"info"` | Colour tokens and default icon; unknown values fall back to `"info"` at runtime. |
| `appearance` | `"tinted" \| "accent" \| "outline" \| "solid"` | `"accent"` | Visual treatment; no runtime fallback (an unknown value gets the base tinted look). |
| `title` | `React.ReactNode` | — | Rendered as a title paragraph above the description. |
| `icon` | `React.ReactNode` | Tone icon | Replaces the default icon (Info, CheckCircle, Warning, AlertCircle for `critical`/`danger`); pass `null` to hide it. |
| `action` | `React.ReactNode \| BannerAction` | — | Primary action, rendered after `secondaryAction`; a descriptor becomes a slim `secondary` Button. |
| `secondaryAction` | `React.ReactNode \| BannerAction` | — | First action in the group; a descriptor becomes a slim `tertiary` Button (`monochrome-plain` when `appearance="solid"`). |
| `dismissible` | `boolean` | `false` | Shows the dismiss button and lets internal state remove the banner. |
| `onDismiss` | `() => void` | — | Called after the dismiss button sets the internal dismissed state. |
| `children` | `React.ReactNode` | — | Description body under the title. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`; `title` and `color` are omitted from the type. `role`, `aria-live` and `aria-atomic` are also accepted and override the defaults. |

**`BannerAction` shape:** `{ content: React.ReactNode; onAction?: () => void; loading?: boolean; disabled?: boolean; accessibilityLabel?: string }`. A value is treated as a descriptor when it is a non-null object that is not a valid React element and has a `content` key; any other node renders as-is.

- Dismissal is uncontrolled: clicking the dismiss button sets internal `dismissed` state, the component returns `null`, and `onDismiss` runs. There is no prop to reopen a dismissed banner short of remounting it (for example with a new `key`).
- Accessibility defaults by tone: `critical` and `danger` set `role="alert"`, `aria-live="assertive"`; `info`, `success` and `warning` set `role="status"`, `aria-live="polite"`; `aria-atomic` defaults to `true`. All three are overridable.
- Appearance: `accent` is a surface background with a 4px accent border on the inline start; `outline` is a surface background with an accent-coloured border; `solid` is an accent background with inverse text. `tinted` has no rule in `feedback.css` and falls back to the base `.ui-banner` tokens (the tone's `*-subtle` background and `*-border`).
- A descriptor `action` renders a `secondary` Button with `tone="critical"` when the resolved tone is `critical`/`danger` and the appearance is not `solid`; otherwise it uses the default tone. Hard-coded English: the dismiss button's `aria-label` is "Dismiss notification", and the default icon sits in an `aria-hidden` wrapper.

## Badge

Compact, non-interactive label for statuses, counts, categories and inventory states; it renders an inline `<span>` with an optional decorative icon. **Demos:** `#/feedback/badge`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `BadgeTone` (37 values; see below) | `"default"` | Colour variant; unknown values fall back to `"default"` at runtime. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding and font size; unknown values fall back to `"medium"` at runtime. |
| `icon` | `React.ReactNode` | — | Rendered before the label in an `aria-hidden` wrapper; icon SVGs size to `1em`. |
| `children` | `React.ReactNode` | — | Label content. |
| `...rest` | `React.ComponentProps<"span">` | — | Forwarded to the root `<span>`; `color` is omitted from the type. |

**`BadgeTone` values (37):** base tones `"default"`, `"info"`, `"success"`, `"warning"`, `"critical"`, `"attention"`, `"new"`, `"magic"`, `"primary"`, `"primary-strong"`, `"primary-solid"`, `"danger"`, `"danger-strong"`, `"new-strong"`, `"info-strong"`, `"success-strong"`, `"warning-strong"`, `"critical-strong"`, `"attention-strong"`, `"read-only"`, `"enabled"`; inventory status tones `"status-new"`, `"status-new-strong"`, `"status-dead"`, `"status-dead-strong"`, `"status-stuck"`, `"status-stuck-strong"`, `"status-slowing"`, `"status-slowing-strong"`, `"status-moving"`, `"status-moving-strong"`, `"status-fast-moving"`, `"status-fast-moving-strong"`, `"status-zero-stock"`, `"status-zero-stock-strong"`, `"status-oversold"`, `"status-oversold-strong"`.

- Both enumerations are checked against runtime sets: an invalid `tone` renders `default` and an invalid `size` renders `medium`. The resolved tone is mirrored to the root `data-tone` attribute alongside the `ui-badge--{tone}` class.

## Toast

Transient notification for the outcome of an action: a tone accent and icon, content, an optional action node and an optional dismiss button. **Demos:** `#/feedback/toast`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"success" \| "critical" \| "info" \| "warning"` | `"info"` | Accent colour, default icon and ARIA defaults; unknown values fall back to `"info"`. |
| `content` | `React.ReactNode` | required | Message body. |
| `action` | `React.ReactNode` | — | Extra action node rendered before the dismiss button. |
| `onDismiss` | `() => void` | — | Enables the auto-dismiss timer and the dismiss button; called after the exit animation finishes. |
| `duration` | `number` | `5000` | Auto-dismiss delay in ms; `undefined`/`null` uses `5000`, while `0`, negative or non-finite values disable the timer. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`; `content`, `title` and `color` are omitted from the type. Pointer and focus handlers you pass are still called; `role`, `aria-live` and `aria-atomic` override the defaults. |

- Auto-dismiss only runs when `onDismiss` is provided and the resolved timeout is greater than 0. Changing `duration` or whether `onDismiss` exists resets the remaining time.
- The countdown pauses while the pointer is over the toast or focus is inside it, and resumes with the remaining time when the pointer leaves or focus moves outside the toast.
- Timer expiry and the dismiss button both enter a `leaving` state: `.ui-toast--leaving` sets `pointer-events: none`, the dismiss button is disabled, and `onDismiss` fires after a 180 ms exit. Under `prefers-reduced-motion: reduce` the exit delay is 0 (the fade is instant).
- `critical` defaults to `role="alert"` and `aria-live="assertive"`; the other tones default to `role="status"` and `aria-live="polite"`; `aria-atomic` defaults to `true`. All three are overridable. The tone icon is always rendered in an `aria-hidden` wrapper and cannot be replaced; the dismiss button's `aria-label` is the hard-coded English "Dismiss notification".

## ToastStack

Fixed-position container that places `Toast` children in one corner of the viewport. **Demos:** `#/feedback/toast`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"bottom-left" \| "bottom-center" \| "bottom-right" \| "top-center"` | `"bottom-left"` | Viewport corner; unknown values fall back to `"bottom-left"`. |
| `children` | `React.ReactNode` | — | Toasts to render in the stack. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, except `role` and `aria-label`, which are applied after the spread. |

```tsx
const [toasts, setToasts] = React.useState<{ id: number; tone: ToastTone; content: string }[]>([]);

<ToastStack placement="bottom-right">
  {toasts.map((toast) => (
    <Toast key={toast.id} tone={toast.tone} content={toast.content}
      onDismiss={() => setToasts((all) => all.filter((t) => t.id !== toast.id))} />
  ))}
</ToastStack>
```

- `ToastStack` is `position: fixed` with `z-index: var(--z-toast)`, is **not portalled** and has **no React context or queue state**. Mount one stack near the app root and render every toast inside it; DOM position does not decide where toasts appear, but an ancestor with `transform` or `filter` would change the containing block.
- The stack is `pointer-events: none` with `pointer-events: auto` restored on direct children. Offsets are `--space-4` from the viewport edges, and `[dir="rtl"]` swaps `bottom-left` and `bottom-right`.
- `top-center` uses `flex-direction: column-reverse`: the first child sits at the bottom of the stack and later children stack upward, so the newest toast appears nearest the top edge.
- `role="region"` and the hard-coded English `aria-label="Notifications"` are set after `...rest`, so they cannot be overridden.

## ProgressBar

Horizontal determinate or indeterminate progress indicator with a percentage fill. **Demos:** `#/feedback/progress-bar`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `progress` | `number` | — | Completion percentage; clamped to 0–100. Omit it (or pass `NaN`) for an indeterminate bar. |
| `size` | `"micro" \| "small" \| "medium" \| "large"` | `"medium"` | Bar height: 0.125rem (square corners), 0.375rem, 0.5rem or 0.75rem. |
| `tone` | `"primary" \| "solid" \| "success" \| "critical" \| "danger"` | `"primary"` | Fill colour. |
| `track` | `"default" \| "primary"` | `"default"` | Track colour: subdued canvas or primary-subtle. |
| `animated` | `boolean` | `false` | Adds a moving shimmer highlight over the fill (removed under reduced motion). |
| `accessibilityLabel` | `string` | `"Progress"` | Accessible name; takes precedence over `aria-label`, and is ignored when only `aria-labelledby` is provided. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>` (`role="progressbar"`); `color` and `children` are omitted from the type. `aria-label` and `aria-labelledby` are also honoured. |

- Indeterminate when `progress` is `undefined`, `null` or `NaN`: `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext` are omitted, `aria-busy="true"` is set, and the fill animates across the full width. `Infinity` is not indeterminate: only nullish values and `NaN` are indeterminate, so `Infinity` clamps to 100.
- Determinate values are clamped to 0–100, drawn at the exact percentage, and exposed as `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow={Math.round(value)}` and `aria-valuetext="{rounded}%"`.
- The accessible name resolves as `accessibilityLabel ?? aria-label ?? "Progress"` unless only `aria-labelledby` is provided, in which case no `aria-label` is emitted; "Progress" is hard-coded English.
- Unknown `size`, `tone` or `track` values fall back to `medium`, `primary` and `default`. Under reduced motion the width transition, the `animated` shimmer and the indeterminate slide are disabled (the indeterminate fill becomes a static full-width bar at 0.7 opacity).

## Spinner

Small or large loading ring, announced as a status region by default and switchable to a decorative hidden spinner. **Demos:** `#/feedback/spinner`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "large"` | `"small"` | Ring size: 1.25rem or 2rem; unknown values fall back to `"small"`. |
| `accessibilityLabel` | `string` | — | Accessible name when announced; takes precedence over `aria-label`. |
| `announce` | `boolean` | `true` | When true, exposes `role="status"`; when false, the spinner is `aria-hidden`. |
| `...rest` | `React.ComponentProps<"span">` | — | Forwarded to the root `<span>`; `color` is omitted from the type. `aria-label` and `aria-hidden` are consumed by the announce logic. |

- Announced state (`announce` is true and `aria-hidden !== true`): the root gets `role="status"` and `aria-label` from `accessibilityLabel ?? aria-label`. If neither label is given, a visually hidden span reading "Loading" is rendered inside (hard-coded English).
- Non-announced state (`announce={false}` or a consumer `aria-hidden={true}`): the root gets `aria-hidden="true"` and no role or label. A consumer-supplied `aria-hidden` is overridden in both states, and the inner circle is always `aria-hidden`.
- Under reduced motion the spin animation is removed and the ring's track is softened.

## Loading

Centered loading surface that pairs a large, non-announced spinner with an optional title and content. **Demos:** `#/feedback/loading`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Heading paragraph; when present and unlabelled, it names the status region. |
| `accessibilityLabel` | `string` | — (see notes) | Accessible name; takes precedence over `aria-label`. Without a title and without any label, the name falls back to the hard-coded English "Loading". |
| `children` | `React.ReactNode` | — | Supplementary content rendered in `.ui-loading__content` under the title. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`; `title` and `color` are omitted from the type. `aria-label` and `aria-labelledby` are also honoured. |

- One live status region: the root is `role="status"`, `aria-live="polite"`, `aria-busy="true"`, and the nested `Spinner` is rendered with `announce={false}`, so the loading state is announced once.
- Labelling: `aria-label` is `accessibilityLabel ?? aria-label ?? (title present ? undefined : "Loading")`. When a title is present and neither `accessibilityLabel` nor `aria-label` is given, the root uses `aria-labelledby={aria-labelledby ?? generatedId}`, where the id comes from `React.useId()` and is also set on the title paragraph. Otherwise a passed `aria-labelledby` is forwarded unchanged.

## SkeletonBodyText

Placeholder block of shimmering horizontal bars standing in for body copy. **Demos:** `#/feedback/skeleton`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `number` | `3` | Number of bars; floored and clamped to at least 1, with non-finite values falling back to `3`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, which is always `aria-hidden="true"`; `color` is omitted from the type. |

The last line is 60% wide; the bar shimmer animation is disabled under `prefers-reduced-motion: reduce`.

## SkeletonDisplayText

Single shimmering bar standing in for a display heading. **Demos:** `#/feedback/skeleton`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large" \| "extra-large"` | `"medium"` | Bar height and width: 0.75rem/40%, 1rem/55%, 1.25rem/70% or 1.75rem/85%; unknown values fall back to `"medium"`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, which is always `aria-hidden="true"`; `color` is omitted from the type. |

## SkeletonThumbnail

Square shimmering placeholder standing in for a thumbnail image. **Demos:** `#/feedback/skeleton`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | Maps `xs` and `sm` to `small` (2.5rem), `md` to `medium` (3.75rem) and `lg` to `large` (6rem); unknown values fall back to `medium`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, which is always `aria-hidden="true"`; `color` is omitted from the type. |

## SkeletonPage

Page-shaped placeholder with an optional title bar and a slot for skeleton children. **Demos:** `#/feedback/skeleton`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showTitle` | `boolean` | `true` | Renders the header with a title bar. |
| `children` | `React.ReactNode` | — | Rendered inside `.ui-skeleton-page__content` below the header. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, which is always `aria-hidden="true"`; `color` is omitted from the type. |

## SkeletonTabs

Row of shimmering placeholder tab bars for a tab list not yet loaded. **Demos:** `#/feedback/skeleton-tabs`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | `4` | Number of placeholder tabs; floored and clamped to at least 1, with non-finite values falling back to `4`. |
| `fitted` | `boolean` | `false` | Makes tabs share the width evenly (`flex: 1 1 0`). |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`, which is always `aria-hidden="true"`; `color` is omitted from the type. |

Every `Skeleton*` primitive, including `SkeletonTabs` and `SkeletonPage`, sets `aria-hidden="true"` on its root after `...rest`, so skeleton output is always hidden from assistive technology; the shared shimmer stops under reduced motion.

## CalloutCard

Section card with a required heading, body content, primary and secondary actions and an optional decorative illustration. **Demos:** `#/feedback/callout-card`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | required | Heading content, rendered with the tag named by `headingAs`. |
| `children` | `React.ReactNode` | — | Body content rendered in `.ui-callout-card__body`. |
| `illustration` | `React.ReactNode` | — | Decorative node placed at the end in an `aria-hidden` container (max-width 8rem). |
| `primaryAction` | `React.ReactNode` | — | First action in the action row. |
| `secondaryAction` | `React.ReactNode` | — | Second action in the action row. |
| `headingAs` | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | `"h3"` | Element used for the heading. |
| `...rest` | `React.ComponentProps<"section">` | — | Forwarded to the root `<section>`; `title` and `color` are omitted from the type. `aria-labelledby` is consumed. |

- Labelling: the root `<section>` receives `aria-labelledby={aria-labelledby ?? titleId}`, where `titleId` comes from `React.useId()`. The heading element always carries the generated `titleId`; passing `aria-labelledby` replaces the section's label only.
- Action nodes render as given (no descriptor handling), `primaryAction` before `secondaryAction`. At 640px and below the card switches to `flex-direction: column-reverse`, placing the illustration above the content at 5rem max-width.

## EmptyState

Centered empty-state block with an optional heading, body content and a single action node. **Demos:** `#/feedback/empty-state`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Heading content; treated as absent when `null`, `undefined`, `false` or `""`. |
| `headingAs` | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | `"h2"` | Element used for the heading. |
| `action` | `React.ReactNode` | — | Single action node rendered in `.ui-empty-state__action`. |
| `children` | `React.ReactNode` | — | Supporting copy rendered in `.ui-empty-state__body`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`; `color` and `title` are omitted from the type. `role`, `aria-label` and `aria-labelledby` are consumed. |

- A heading is rendered only when `title` is present; it gets a `React.useId()` id, and the root's `aria-labelledby` is `aria-labelledby ?? titleId` (with no heading a passed `aria-labelledby` is forwarded as-is). `role` defaults to `"group"` when a heading, `aria-label` or `aria-labelledby` is present, and to no role otherwise; an explicit `role` always wins.

## Indicator

Small coloured status dot, optionally pulsing, for presence or health at a glance. **Demos:** `#/feedback/indicator`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"default" \| "success" \| "warning" \| "critical" \| "danger" \| "info"` | `"default"` | Dot colour; unknown values fall back to `"default"`. |
| `size` | `"small" \| "medium"` | `"small"` | Dot size (`--space-15` or `--space-2`); unknown values fall back to `"small"`. |
| `pulse` | `boolean` | `false` | Adds an expanding halo via `::after`, removed under reduced motion. |
| `accessibilityLabel` | `string` | — | Accessible name; takes precedence over `aria-label`. |
| `...rest` | `React.ComponentProps<"span">` | — | Forwarded to the root `<span>`; `color` is omitted from the type. `aria-label` is consumed. |

- With a label (`accessibilityLabel ?? aria-label`) the root is `role="img"` with that `aria-label`; without one it is `aria-hidden="true"` with no role. A consumer-supplied `aria-hidden` is overridden in both cases.

## ExceptionList

List of plain-string pass/fail items that share one tone-driven icon for the whole list. **Demos:** `#/feedback/exception-list`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | required | Item texts; each is keyed `${index}-${item}`. |
| `tone` | `"default" \| "warning" \| "critical"` | `"default"` | Icon and colour for every item: `default` shows a check, `warning`/`critical` show an X; unknown values fall back to `"default"`. |
| `...rest` | `React.ComponentProps<"ul">` | — | Forwarded to the root `<ul>`; `children` and `color` are omitted from the type. `role` defaults to `"list"` and is overridable. |

- The icon is chosen by list tone, not per item, and is wrapped in `aria-hidden`; write each item as a complete phrase. A list mixing passes and failures needs two lists. Items are plain strings with no per-item tone, icon or action.

## ContextualSaveBar

Sticky bar shown while a form has unsaved changes, with a status message, optional context control and Save and Discard actions. **Demos:** `#/feedback/contextual-save-bar`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | required | Visibility; when false the bar stays mounted with `hidden`, `inert` and `aria-hidden="true"`. |
| `message` | `React.ReactNode` | `"Unsaved changes"` | Text shown in the polite status region; the default is hard-coded English. |
| `saveAction` | `ContextualSaveBarAction` | required | Descriptor for the `primary` Save Button. |
| `discardAction` | `ContextualSaveBarAction` | required | Descriptor for the `monochrome-plain` Discard Button, rendered before Save. |
| `fullWidth` | `boolean` | `false` | Removes the bar's max-width and border radius. |
| `contextControl` | `React.ReactNode` | — | Node rendered at the start of the bar in its own container. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `<div>`; `children`, `title` and `color` are omitted from the type. `hidden`, `inert` and `aria-hidden` are applied after the spread from `open`. |

**`ContextualSaveBarAction` shape:** `{ content?: React.ReactNode; onAction?: () => void; loading?: boolean; disabled?: boolean }`. `content` defaults to the hard-coded English "Save" and "Discard"; descriptors do not accept an `accessibilityLabel`.

- Sticky, not fixed: `position: sticky`, `top: 0`, `z-index: var(--z-sticky)`, `max-width: var(--page-max-width)` (removed by `fullWidth`). It stays in normal flow and only sticks while its containing block is on screen, so render it in the page layout next to the form rather than portalling it.
- Closing is fully controlled: while `open` is false the bar remains mounted and hidden (`hidden` gives `display: none`), `inert` and `aria-hidden="true"` keep it out of the tab order and accessibility tree, and only your state closes it.
- Animation is CSS-only: `.ui-contextual-save-bar` declares the `ui-slide-up` entrance (disabled under `prefers-reduced-motion: reduce`); there is no exit animation and no JavaScript transition driven by `open`, and because the bar is never unmounted React does not remount it on open/close.
- The message sits in a region with `role="status"`, `aria-live="polite"` and `aria-atomic="true"`. Save and Discard Buttons only receive `onClick`, `loading` and `disabled` from their descriptors.
