# Actions

Components for triggering tasks and moving through paged data. `Button` is the single action control (button, link or `asChild` slot), `ButtonGroup` lays related buttons out in a row and fills in shared defaults, and `Pagination` wraps two tertiary `Button`s in a named `<nav>` landmark. Live, interactive demos with code snippets are on the showcase (`pnpm showcase`), hash route `#/actions`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Button`](../../src/actions/Button.tsx) | Styled button that can render as `<button>`, `<a>`, or apply its styling to a single child element. | `src/actions/Button.tsx` |
| [`ButtonGroup`](../../src/actions/ButtonGroup.tsx) | `<div role="group">` row that propagates `variant`, `tone`, `size` and `fullWidth` to direct `Button` children. | `src/actions/ButtonGroup.tsx` |
| [`Pagination`](../../src/actions/Pagination.tsx) | `<nav>` landmark with previous/next controls, an optional live label and loading handling. | `src/actions/Pagination.tsx` |

## Button

Primary action control. Choose the element with `url` (renders an `<a>`) or `asChild` (clones the single child element); otherwise it renders a native `<button type="button">`. Exports the types `ButtonProps`, `ButtonVariant`, `ButtonTone` and `ButtonSize`.

**Demos:** `#/actions/button`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "tertiary" \| "plain" \| "monochrome-plain"` | `"primary"` | Visual weight, mapped to `ui-button--<variant>`. |
| `tone` | `"default" \| "critical" \| "success"` | `"default"` | Semantic colour; `default` adds no tone class. |
| `size` | `"micro" \| "slim" \| "medium" \| "large"` | `"medium"` | Control size, mapped to `ui-button--size-<size>`. |
| `fullWidth` | `boolean` | `false` | Adds `ui-button--full-width` to stretch to the container. |
| `loading` | `boolean` | `false` | Replaces the icons with animated dots, sets `aria-busy="true"` and `aria-disabled="true"`; the control stays focusable and its click is prevented. |
| `disabled` | `boolean` | `false` | Straight `disabled` on `<button>`; `aria-disabled="true"` on anchors and `asChild` children; on non-button `asChild` children also `tabIndex={-1}`. |
| `leadingIcon` | `React.ReactNode` | — | Rendered before the label inside `ui-button__icon`. |
| `trailingIcon` | `React.ReactNode` | — | Rendered after the label inside `ui-button__icon ui-button__icon--trailing`. |
| `motion` | `"none" \| "underline" \| "sheen"` | `"none"` | Hover flourish class `ui-button--motion-<motion>`. |
| `asChild` | `boolean` | `false` | Clones the single child element with button classes, ARIA state and click handling instead of rendering a `<button>`. |
| `submit` | `boolean` | `false` | Default `type` becomes `"submit"` instead of `"button"`; an explicit `type` prop wins. For `<button>` children under `asChild`, sets `type="submit"`. |
| `disclosure` | `boolean \| "down" \| "up" \| "select"` | `false` | Appends a decorative `aria-hidden` chevron; `"up"` and `"select"` add `ui-button__disclosure--up`. |
| `accessibilityLabel` | `string` | — | Sets `aria-label`. |
| `pressed` | `boolean` | — | When defined, sets `aria-pressed={pressed}`. |
| `url` | `string` | — | Renders an `<a>` with `href={url}` instead of a `<button>` (unless `asChild` is set). |
| `external` | `boolean` | `false` | With `url`: sets `target="_blank"`, `rel="noopener noreferrer"` and appends an `aria-hidden` external-link icon. |
| `children` | `React.ReactNode` | — | Label or child element for `asChild`. |
| `className` | `string` | — | Merged last with `cn`. |
| `ref` | `React.Ref<HTMLButtonElement>` | — | Forwarded to the rendered button or anchor, or set on the cloned child. |
| `...rest` | `React.ComponentProps<"button">` minus `variant`, `tone`, `color` | — | Native attributes and handlers, spread onto the `button`, the `a` (cast to anchor attributes) or the cloned child. |

### Notes

- **Icon-only buttons:** when `children` is missing, `false` or `""` and an icon is supplied, `ui-button--icon-only` is added. Pass `accessibilityLabel` for the accessible name; a loading icon-only button without `accessibilityLabel` renders a visually hidden `Loading` label.
- **Disabled/loading click guard:** on `<button>`, on anchors and on `asChild` children, clicks while `disabled` or `loading` call `preventDefault()` and `stopPropagation()` and skip your `onClick`; with `asChild`, `onClick` and the child's own `onClick` both run when interactive.
- **`asChild` details:** requires exactly one element child (`React.Children.only`). If the child is a native `button`, `disabled` and `submit` are applied as attributes; any other element gets `tabIndex={-1}` when disabled. `ref` is assigned to the cloned child element.
- **Loading state:** stays focusable by design (unlike native `disabled`), so focus is not lost when a click starts a request.
- **Native defaults:** rendered `<button>` gets `type={type ?? (submit ? "submit" : "button")}` and `disabled={disabled}`.

## ButtonGroup

Horizontal container (`role="group"`) for related `Button`s. It does not render or clone non-`Button` children.

**Demos:** `#/actions/button-group`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | — | Applied to direct `Button` children that do not set their own `variant`. |
| `tone` | `ButtonTone` | — | Applied to direct `Button` children that do not set their own `tone`. |
| `size` | `ButtonSize` | — | Applied to direct `Button` children that do not set their own `size`. |
| `gap` | `"0" \| "1" \| "2"` | `"1"` | Gap class `ui-button-group--gap-<gap>`. |
| `segmented` | `boolean` | `false` | Adds `ui-button-group--segmented` to join buttons into one segmented control. |
| `fullWidth` | `boolean` | `false` | Adds `ui-button-group--full-width` and sets `fullWidth` on direct `Button` children that do not set it. |
| `children` | `React.ReactNode` | — | Group content; direct `Button` elements receive inherited props. |
| `className` | `string` | — | Merged last with `cn`. |
| `...rest` | `React.ComponentProps<"div">` minus `color`, `className` | — | Native `<div>` attributes, spread before the built-in `role="group"`. |

### Notes

- Inheritance applies only to direct `Button` children and uses `child.props.x ?? groupProp`, so an explicit value on a child (including `fullWidth={false}`) is never overridden.
- `gap`, `segmented` and `fullWidth` affect only the group wrapper; the per-child `fullWidth` propagation is the only child-level effect of `fullWidth`.
- No `aria-label` is generated: pass one through `...rest` when the group needs an accessible name.

## Pagination

Previous/next navigation landmark. Each control is a tertiary `Button` with a leading chevron icon; it renders as a link when `previousURL`/`nextURL` is given, otherwise as a button calling `onPrevious`/`onNext`. Exports `PaginationProps` and `PaginationAccessibilityLabels`.

**Demos:** `#/actions/pagination`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hasPrevious` | `boolean` | `previousURL != null` | Whether the previous control is available; defaults to whether `previousURL` is set. |
| `onPrevious` | `() => void` | — | Click handler for the previous button when `previousURL` is not set. |
| `hasNext` | `boolean` | `nextURL != null` | Whether the next control is available; defaults to whether `nextURL` is set. |
| `onNext` | `() => void` | — | Click handler for the next button when `nextURL` is not set. |
| `previousURL` | `string` | — | Renders the previous control as an `<a href>` to this URL. |
| `nextURL` | `string` | — | Renders the next control as an `<a href>` to this URL. |
| `label` | `React.ReactNode` | — | Rendered between the controls in a `<span>` with `aria-live="polite"` and `aria-atomic="true"`. |
| `accessibilityLabel` | `string` | `"Pagination"` | Sets `aria-label` on the `<nav>`. |
| `accessibilityLabels` | `PaginationAccessibilityLabels` (`{ previous?: string; next?: string }`) | — | Overrides the button `aria-label`s; fallbacks are `"Previous page"` and `"Next page"`. |
| `type` | `"page" \| "table"` | `"page"` | Adds `ui-pagination--<type>`; also picks the button `size`: `"slim"` for `page`, `"micro"` for `table`. |
| `loading` | `boolean` | `false` | Sets `aria-busy` on the `<nav>` and `aria-disabled` on both controls; prevents navigation and skips the client handlers while loading. |
| `className` | `string` | — | Merged last with `cn`. |
| `...rest` | `React.ComponentProps<"nav">` minus `color`, `className` | — | Native `<nav>` attributes, spread before `aria-label` and `aria-busy`. |

### Notes

- **Availability:** a control is disabled when its available flag is falsy or when it has neither a URL nor a callback (`onPrevious`/`onNext`). Setting `hasPrevious`/`hasNext` explicitly overrides the URL-based default.
- **Loading:** when `loading` is true, URL controls remain focusable (`disabled` plus `tabIndex={0}`) so focus is not lost, and clicks are prevented with `preventDefault()`/`stopPropagation()`. Client-side callbacks are simply skipped while loading.
- **Links:** URL controls render through `Button`'s `url` mode without `external`, so navigation happens in the same tab.

## Exported types

| Type | Source |
| --- | --- |
| `ButtonProps`, `ButtonVariant`, `ButtonTone`, `ButtonSize` | `src/actions/Button.tsx` |
| `ButtonGroupProps` | `src/actions/ButtonGroup.tsx` |
| `PaginationProps`, `PaginationAccessibilityLabels` | `src/actions/Pagination.tsx` |
