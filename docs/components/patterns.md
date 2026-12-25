# Patterns

Patterns are higher-level compositions built from the primitives. Most are generic — `Stat`, `UsageMeter`, `SegmentedControl`, `TagInput`, `LoadingState`, and `FilterBar` — while two carry the inventory vocabulary: `ProductCell` and `StatusBadge` with its `defaultStatusMap` of 26 statuses. Live, interactive demos are available on the showcase (`pnpm showcase`) at `#/patterns`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Stat`](../../src/patterns/Stat.tsx) | Labelled metric tile with optional trend, hint, tone, and appearance. | `src/patterns/Stat.tsx` |
| [`StatGrid`](../../src/patterns/Stat.tsx) | Auto-fitting grid container for `Stat` tiles. | `src/patterns/Stat.tsx` |
| [`UsageMeter`](../../src/patterns/UsageMeter.tsx) | Labelled usage bar with automatic or explicit tone thresholds. | `src/patterns/UsageMeter.tsx` |
| [`ProductCell`](../../src/patterns/ProductCell.tsx) | Product row cell with media/thumbnail, title, subtitle, and actions. | `src/patterns/ProductCell.tsx` |
| [`StatusBadge`](../../src/patterns/StatusBadge.tsx) | Badge that resolves a status string through a status map. | `src/patterns/StatusBadge.tsx` |
| [`defaultStatusMap`](../../src/patterns/StatusBadge.tsx) | Built-in map of 26 status keys to labels and badge tones. | `src/patterns/StatusBadge.tsx` |
| [`SegmentedControl`](../../src/patterns/SegmentedControl.tsx) | Accessible radio-group selector rendered as a segmented control. | `src/patterns/SegmentedControl.tsx` |
| [`TagInput`](../../src/patterns/TagInput.tsx) | Controlled multi-value tag input with suggestions, dedupe, and keyboard commit. | `src/patterns/TagInput.tsx` |
| [`LoadingState`](../../src/patterns/LoadingState.tsx) | Loading placeholder with spinner, title, description, and optional action. | `src/patterns/LoadingState.tsx` |
| [`FilterBar`](../../src/patterns/FilterBar.tsx) | Composes search, select filters, actions, active filter tags, and clear-all. | `src/patterns/FilterBar.tsx` |

## Stat

Displays a labelled metric with an optional trend indicator and hint. It supports eight tones and three appearances, and appends a visually hidden trend label when `trendDirection` is provided.
**Demos:** `#/patterns/stat`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Metric label. |
| `value` | `React.ReactNode` | — | Primary metric value. |
| `trend` | `React.ReactNode` | — | Optional trend content shown beside the value. |
| `trendDirection` | `StatTrendDirection` | — | Adds a trend style and a visually hidden "Positive trend:", "Negative trend:", or "Neutral trend:" prefix. |
| `hint` | `React.ReactNode` | — | Optional supporting line below the value. |
| `tone` | `StatTone` | `"default"` | Colour tone of the tile. |
| `appearance` | `StatAppearance` | `"rail"` | Visual treatment; a decorative rail element is rendered only for `"rail"` and `"accent"`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` and `children` omitted). |

```ts
type StatTone = "default" | "primary" | "info" | "success" | "warning" | "critical" | "attention" | "new";
type StatAppearance = "rail" | "tinted" | "accent";
type StatTrendDirection = "positive" | "negative" | "neutral";
```

## StatGrid

Grid wrapper for `Stat` tiles using `repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr))` with a `--space-3` gap.
**Demos:** `#/patterns/stat`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | — | Grid content, typically `Stat` tiles. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` omitted). |

## UsageMeter

Shows a labelled usage percentage with a small `ProgressBar` and optional hint. The percent is clamped to 0–100 (non-finite values become 0), and every meter is exposed to assistive technology through `aria-labelledby` referencing both the label and value.
**Demos:** `#/patterns/usage-meter`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `percent` | `number` | — | Usage percentage; clamped to 0–100, non-finite values resolve to 0. |
| `label` | `React.ReactNode` | — | Meter label, referenced by `aria-labelledby`. |
| `valueLabel` | `React.ReactNode` | `Math.round(clamped)%` | Value text; defaults to the rounded clamped percent. |
| `hint` | `React.ReactNode` | — | Optional supporting line under the bar. |
| `tone` | `UsageMeterTone \| "auto"` | `"auto"` | Explicit tone or automatic thresholds on the clamped percent: `≥100` critical, `≥80` warning, otherwise primary. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` and `children` omitted). |

`UsageMeterTone` is `"default" \| "primary" \| "info" \| "success" \| "warning" \| "critical" \| "attention" \| "new"`. The resolved tone is applied as `ui-usage-meter--tone-{tone}` with CSS overrides, and the inner `ProgressBar` receives `progress={clamped}`, `size="small"`, and a mapped tone of `"success"`, `"critical"`, or otherwise `"primary"`.

## ProductCell

Product row cell with a media slot, a title, an optional subtitle, and optional trailing actions.
**Demos:** `#/patterns/product-cell`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `media` | `React.ReactNode` | `Thumbnail` | Custom media node; when provided (even `null`) it takes precedence over the default `Thumbnail`. |
| `title` | `React.ReactNode` | — | Required title text; when a string, it is also used as the `title` attribute and to derive initials. |
| `subtitle` | `React.ReactNode` | — | Optional secondary line; strings are used as the `title` attribute. |
| `actions` | `React.ReactNode` | — | Optional trailing action area. |
| `imageUrl` | `string \| null` | — | Image source passed to the default `Thumbnail` as `source`. |
| `imageAlt` | `string` | `""` | Alt text passed to the default `Thumbnail` when `imageUrl` is set. |
| `initials` | `string` | derived | Overrides initials for the default `Thumbnail`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` and `title` omitted). |

When `media` is `undefined`, the default `Thumbnail` is rendered with `size="sm"`. If `initials` is not supplied, a string title yields the first two letters of a single word or the first letters of the first and last words of a multi-word title, uppercased; non-string titles yield no initials.

## StatusBadge

Resolves a status string to a badge label and tone. Lookup order is: normalized custom `statusMap`, then `defaultStatusMap`, then the fallback `{ label: raw || "Unknown", tone: "attention-strong" }`.
**Demos:** `#/patterns/status-badge`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `string` | — | Status key; trimmed and lowercased before lookup. |
| `statusMap` | `StatusMap` | — | Custom map checked before `defaultStatusMap`; its keys are trimmed and lowercased. |
| `label` | `React.ReactNode` | map label | Overrides the resolved label. |
| `tone` | `BadgeTone` | map tone | Overrides the resolved tone. |
| `...rest` | `Omit<BadgeProps, "children" \| "tone">` | — | Forwarded to the underlying `Badge`. |

```ts
type StatusDefinition = { label: React.ReactNode; tone: BadgeTone };
type StatusMap = Record<string, StatusDefinition>;
```

### `defaultStatusMap`

| Key | Label | Tone |
| --- | --- | --- |
| `moving` | Moving | `status-moving-strong` |
| `fastmoving` | Fast moving | `status-fast-moving-strong` |
| `slowing` | Slowing | `status-slowing-strong` |
| `stuck` | Stuck | `status-stuck-strong` |
| `dead` | Dead | `status-dead-strong` |
| `oversold` | Oversold | `status-oversold-strong` |
| `new` | New | `status-new-strong` |
| `zerostock` | Zero stock | `status-zero-stock-strong` |
| `active` | Active | `success-strong` |
| `paused` | Paused | `default` |
| `enabled` | Enabled | `success-strong` |
| `disabled` | Disabled | `default` |
| `completed` | Completed | `success-strong` |
| `running` | Running | `info-strong` |
| `pending` | Pending | `default` |
| `failed` | Failed | `critical-strong` |
| `cancelled` | Cancelled | `default` |
| `reverted` | Reverted | `default` |
| `partial_revert` | Partially reverted | `warning-strong` |
| `applied` | Applied | `success-strong` |
| `updated` | Updated | `info-strong` |
| `removed` | Removed | `default` |
| `skipped` | Skipped | `default` |
| `high` | High | `critical-strong` |
| `medium` | Medium | `warning-strong` |
| `low` | Low | `default` |

Note that `fastmoving` and `zerostock` have no hyphen in their keys.

## SegmentedControl

Single-select control exposed as a `radiogroup` of `radio` buttons, with roving `tabIndex` and a horizontally scrollable track whose scrollbar is hidden.
**Demos:** `#/patterns/segmented-control`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SegmentedOption[]` | — | Options rendered in order. |
| `value` | `string` | — | Currently selected option value. |
| `onChange` | `(value: string) => void` | — | Called when a different option is selected. |
| `fitted` | `boolean` | `false` | Stretches the control to full width. |
| `size` | `SegmentedControlSize` | `"medium"` | Size variant (`"slim"` \| `"medium"` \| `"large"`). |
| `accessibilityLabel` | `string` | `"View"` | Accessible name for the `radiogroup`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` and `onChange` omitted); `onKeyDown` is called before built-in handling. |

```ts
type SegmentedControlSize = "slim" | "medium" | "large";
type SegmentedOption = {
  value: string;
  icon?: React.ReactNode;
  disabled?: boolean;
} & (
  | { label: React.ReactNode; accessibilityLabel?: string }
  | { label?: never; accessibilityLabel: string }
);
```

Arrow keys (all four) move to the next enabled option, wrapping and skipping disabled options; Home and End select and focus the first or last enabled option. When every option is disabled the container receives `tabIndex={0}`.

## TagInput

Controlled tag input where values live in the parent through `values`/`onChange`. Enter or comma commits the trimmed draft, duplicates are rejected case-insensitively, Backspace on an empty draft removes the last tag, and blur commits unless focus moves inside the field.
**Demos:** `#/patterns/tag-input`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` | `string[]` | — | Current tag values. |
| `onChange` | `(values: string[]) => void` | — | Called with the next array on add or remove. |
| `max` | `number` | — | Maximum number of tags; floored and clamped to at least 0. |
| `placeholder` | `string` | `"Type and press Enter"` | Placeholder shown only while there are no tags. |
| `suggestions` | `string[]` | `[]` | Populates a `datalist` bound to the input via `list`. |
| `label` | `React.ReactNode` | — | Field label. |
| `labelHidden` | `boolean` | `false` | Visually hides the label while keeping it associated. |
| `helpText` | `React.ReactNode` | — | Hint text, shown when there is no error. |
| `error` | `React.ReactNode` | — | Error content; truthy non-empty values mark the field invalid and render `InlineError`. |
| `disabled` | `boolean` | `false` | Disables input and tag removal. |
| `required` | `boolean` | `false` | Shows the required indicator and sets `aria-required`. |
| `id` | `string` | generated | Input id, also used to derive label, help, error, and list ids. |
| `name` | `string` | — | When set, one hidden input per value is rendered with this name. |
| `inputProps` | `Omit<React.ComponentProps<"input">, "value" \| "onChange" \| "onKeyDown" \| "onBlur">` | — | Extra input attributes; `aria-label` and `aria-describedby` are merged. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` and `onChange` omitted). |

IME composition is ignored via `isComposing` and `keyCode === 229`. `aria-invalid` is set when an error exists, `aria-describedby` links the error or help text, and the input falls back to the placeholder or `"Add tag"` as its accessible label when no label is given.

## LoadingState

Loading placeholder with a large spinner, title, optional description, and optional action. By default it wraps its contents in a `Card`; both variants set `aria-busy="true"`.
**Demos:** `#/patterns/loading-state`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | `"Loading"` | Title text; `null` hides it. |
| `description` | `React.ReactNode` | — | Optional supporting text. |
| `spinner` | `React.ReactNode` | `Spinner` | Custom spinner node; defaults to a large `Spinner` labelled with the string title or `"Loading"`. |
| `action` | `React.ReactNode` | — | Optional action area below the text. |
| `card` | `boolean` | `true` | Wraps the state in `Card` when true, otherwise a plain `div`. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the `Card` or root `div` (`color` and `title` omitted). |

## FilterBar

Composes a search field, select filters, trailing actions, arbitrary children, and a row of active filter tags with an optional clear-all button.
**Demos:** `#/patterns/filter-bar`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `search` | `FilterBarSearch` | — | Renders a slim search `TextField`; label defaults to `"Search"` (hidden) and placeholder to `"Search…"`. |
| `filters` | `FilterBarSelect[]` | `[]` | Slim `Select` filters; rendered when non-empty. |
| `activeFilters` | `FilterBarActiveFilter[]` | `[]` | Removable tags; rendered when non-empty under the literal heading `"Active"`. |
| `onClearAll` | `() => void` | — | Shows a plain "Clear all" button with `aria-label="Clear all filters"` when active filters exist. |
| `actions` | `React.ReactNode` | — | Trailing action area aligned to the end of the row. |
| `children` | `React.ReactNode` | — | Extra content rendered below the main row. |
| `...rest` | `React.ComponentProps<"div">` | — | Forwarded to the root `div` (`color` omitted). |

```ts
type FilterBarSearch = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: React.ReactNode;
};
type FilterBarSelect = {
  key: string;
  label: React.ReactNode;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
  labelHidden?: boolean;
};
type FilterBarActiveFilter = {
  key: string;
  label: React.ReactNode;
  onRemove: () => void;
};
```

The row wraps with `flex-wrap` and uses intrinsic minimum widths: the search area is `flex: 0 1 18rem` with `min-width: min(100%, 14rem)`, and each filter is `flex: 1 1 9.5rem` with `min-width: min(100%, 9rem)` and `max-width: 15rem`. The active filter list is a `role="group"` labelled by the "Active" heading.
