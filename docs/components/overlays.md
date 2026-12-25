# Overlays

Dialogs, drawers, anchored panes, menus, toolbars and colour picking, built on the package's own layer stack, focus trap, scroll lock and presence hooks (`useLayer`, `useFocusTrap`, `useScrollLock`, `usePresence` in [`src/hooks.ts`](../../src/hooks.ts)); positioning is computed from `getBoundingClientRect` and clamped to an 8px viewport inset, with no positioning library or headless-UI dependency. Live, interactive demos are on the showcase (`pnpm showcase`) at `#/overlays`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Modal`](../../src/overlays/Modal.tsx) | Dialog with header, scrollable body, optional footer and five sizes. | `src/overlays/Modal.tsx` |
| [`ModalSection`](../../src/overlays/Modal.tsx) | Padded body section with a divider between adjacent sections. | `src/overlays/Modal.tsx` |
| [`Sheet`](../../src/overlays/Sheet.tsx) | Bottom sheet below 920px, right-side drawer at 920px and wider. | `src/overlays/Sheet.tsx` |
| [`Popover`](../../src/overlays/Popover.tsx) | Anchored, portalled pane positioned against one activator. | `src/overlays/Popover.tsx` |
| [`PopoverPane`](../../src/overlays/Popover.tsx) | Styled popover surface, usable standalone. | `src/overlays/Popover.tsx` |
| [`PopoverSection`](../../src/overlays/Popover.tsx) | Padded pane section with a divider between adjacent sections. | `src/overlays/Popover.tsx` |
| [`Tooltip`](../../src/overlays/Tooltip.tsx) | Hover, focus and touch tip portalled next to its trigger. | `src/overlays/Tooltip.tsx` |
| [`InfoTooltip`](../../src/overlays/InfoTooltip.tsx) | Info icon button wrapped in a `Tooltip`. | `src/overlays/InfoTooltip.tsx` |
| [`AlertPopup`](../../src/overlays/AlertPopup.tsx) | Confirmation `alertdialog` built on `Modal`. | `src/overlays/AlertPopup.tsx` |
| [`ActionList`](../../src/overlays/ActionList.tsx) | Keyboard-navigable action list, flat or in sections. | `src/overlays/ActionList.tsx` |
| [`ActionMenu`](../../src/overlays/ActionMenu.tsx) | Action buttons that roll overflow into a popover menu. | `src/overlays/ActionMenu.tsx` |
| [`IndexFilters`](../../src/overlays/IndexFilters.tsx) | Index toolbar with search, filter, sort, views and edit modes. | `src/overlays/IndexFilters.tsx` |
| [`ColorPicker`](../../src/overlays/ColorPicker.tsx) | Swatch button opening a hex, alpha and preset colour picker. | `src/overlays/ColorPicker.tsx` |

## Shared machinery

- **Portals.** Every floating element renders through `Portal` into `document.body`.
- **Layer stack.** `useLayer` keeps a module-level stack; Escape and primary-button outside pointerdowns are handled only by the topmost active layer. `dismissOnEscape: false` / `dismissOnOutside: false` opt out; `useEscapeKey` and `useClickOutside` wrap it.
- **Focus trap.** `useFocusTrap` focuses on activation (`"container"` or `"first"`), wraps Tab and Shift+Tab, and on deactivation restores focus to the previously focused element if it is still connected and focus is inside the container or lost to `body`.
- **Scroll lock.** `useScrollLock` is reference-counted, sets `body` overflow hidden, compensates the scrollbar width with `padding-right`, and restores the previous inline styles when the last lock releases.
- **Presence.** `usePresence(open, duration)` keeps an element mounted for `duration` ms after `open` turns false and exposes `data-state="open" | "closed"`. Durations: Modal 180ms, Sheet 200ms, Popover 150ms, Tooltip 120ms (MenuBar uses 180ms in the navigation category).
- **Z-index and motion.** Modal and Sheet use `--z-overlay` (600); Popover panes and Tooltips use `--z-popover` (610); toasts sit above at `--z-toast` (620). Exit animations are CSS rules keyed on `[data-state="closed"]`, suppressed under `prefers-reduced-motion`.

## Modal

Portalled dialog with title, close button, scrollable body and optional footer; locks page scroll, traps focus and closes via the close button, Escape or an outside click. **Demos:** `#/overlays/modal`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibility; stays mounted 180ms while closing. |
| `onClose` | `() => void` | — | Called by the close button, Escape and outside clicks. |
| `title` | `ReactNode` | — | Rendered as `<h2>` and referenced by `aria-labelledby`. |
| `primaryAction` | `ReactNode` | — | Footer primary action. |
| `secondaryActions` | `ReactNode` | — | Footer actions placed before the primary; the footer renders only when either action is set. |
| `sectioned` | `boolean` | `false` | Removes content padding so `ModalSection` supplies it. |
| `size` | `"small" \| "medium" \| "large" \| "max" \| "full-screen"` | `"medium"` | Width 24rem, 40rem, 60rem, viewport minus 2rem at full height, or full viewport. |
| `children` | `ReactNode` | — | Scrollable body content. |
| `accessibilityLabel` | `string` | `"Dialog"` | `aria-label` when no `title` or `aria-labelledby` is given. |
| `closeLabel` | `string` | `"Close dialog"` | Accessible label of the close button. |
| `role` | `"dialog" \| "alertdialog"` | `"dialog"` | Role of the dialog panel. |
| `initialFocus` | `"first" \| "container"` | `"container"` | Focus the panel or its first focusable element. |
| `className` | `string` | — | Added to the dialog panel, not the backdrop. |
| `...rest` | `ComponentProps<"div">` | — | Native attributes and `ref` forwarded to the dialog panel; `ref` is merged with the internal trap ref. |
### Notes

- Below 640px every size becomes a full-height sheet with no radius and stacked footer actions; `"full-screen"` fills the viewport at every width.
- Labelling order: `title` → `aria-labelledby` prop → `accessibilityLabel` → `aria-label` prop → `"Dialog"`. The panel always has `aria-modal="true"` and `tabIndex={-1}`; only the panel ref is given to `useLayer`, so backdrop clicks count as outside.

## ModalSection

Padded section for `Modal` bodies; adjacent sections get a top border. **Demos:** `#/overlays/modal`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Section content. |
| `className` | `string` | — | Added to the section wrapper. |
| `...rest` | `ComponentProps<"div">` | — | Native attributes forwarded to the section wrapper. |

## Sheet

Portalled edge panel with backdrop, scroll lock, focus trap and 200ms slide transition; closes via close button, Escape, backdrop or outside click. **Demos:** `#/overlays/sheet`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibility; stays mounted 200ms while closing. |
| `onClose` | `() => void` | — | Called by the close button, Escape, backdrop and outside clicks. |
| `accessibilityLabel` | `string` | `"Sheet"` | `aria-label` when no `title` is given. |
| `title` | `ReactNode` | — | Rendered as `<h2>` and referenced by `aria-labelledby`. |
| `children` | `ReactNode` | — | Scrollable body content. |
| `primaryAction` | `ReactNode` | — | Footer primary action. |
| `secondaryActions` | `ReactNode` | — | Footer actions placed before the primary; the footer renders only when either action is set. |
| `className` | `string` | — | Added to the sheet panel. |
### Notes

- Below 920px the panel is a bottom sheet limited to 90dvh; at 920px and wider it docks right with full height and a 40rem max width.
- The close button's `aria-label` is the fixed string `"Close sheet"`. Focus starts on the container (`initialFocus="container"`); the panel is `role="dialog"`, `aria-modal="true"`, `tabIndex={-1}`. No native attribute forwarding, no `size`.

## Popover

Portalled `PopoverPane` positioned against one activator; it never closes itself and instead reports a close reason for the caller to set `active` to false. **Demos:** `#/overlays/popover`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | — | Visibility; stays mounted 150ms while closing. |
| `onClose` | `(reason: PopoverCloseReason) => void` | — | Called with `"escape"`, `"outside"`, `"scroll"` or `"blur"`. |
| `activator` | `ReactNode` | — | Trigger, cloned to receive `aria-expanded`, `aria-haspopup` and `aria-controls`, wrapped in an inline-flex anchor span. |
| `preferredPosition` | `"above" \| "below" \| "mostSpace"` | `"below"` | Preferred side; flips when the pane does not fit; `mostSpace` picks the side with more room. |
| `preferredAlignment` | `"start" \| "center" \| "end"` | `"start"` | Horizontal alignment, mirrored for RTL anchors and clamped to the viewport. |
| `sectioned` | `boolean` | `false` | Removes pane padding so `PopoverSection` supplies it. |
| `fluidContent` | `boolean` | `false` | Fixed pane width of 28rem, capped at the viewport. |
| `autoFocus` | `boolean` | `false` | On open, focuses the first focusable element in the pane, or the pane itself. |
| `closeOnBlur` | `boolean` | `true` | Calls `onClose("blur")` when focus leaves pane and activator; a `null` `relatedTarget` is ignored. |
| `hasPopup` | `"dialog" \| "menu" \| "listbox" \| "true"` | `"dialog"` | `aria-haspopup` value on the cloned activator (note the string `"true"`). |
| `children` | `ReactNode` | — | Pane content. |
### Notes

- `PopoverCloseReason = "escape" | "outside" | "scroll" | "blur"`; `PreferredPosition = "above" | "below" | "mostSpace"`; `PopoverAlignment = "start" | "center" | "end"`.
- **Placement.** Fixed positioning with an 8px offset and 8px viewport padding; the pane stays `visibility: hidden` until measured, then updates from a `ResizeObserver` on pane and activator plus `resize` and capture-phase `scroll` listeners. Only vertical placement flips (`above` ↔ `below`); alignment never flips. The side is exposed as `data-placement`.
- **Close reasons.** `escape` and `outside` come from `useLayer` with the activator and pane refs; `scroll` fires on any capture-phase scroll outside pane and activator; `blur` fires when focus leaves both and `relatedTarget` is not `null`.
- **Focus.** While open, the activator carries `aria-expanded`, `aria-haspopup` and `aria-controls` (cleared when closed). On close, if focus was in the pane, lost to `body`, or the pane had held focus, focus returns to the first `a[href], button, [tabindex]` in the activator. No native attribute forwarding.

## PopoverPane

The styled popover surface (surface colour, border, shadow, scrollable max-height, `--z-popover`), usable standalone. **Demos:** `#/overlays/popover`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sectioned` | `boolean` | `false` | Removes padding and sets `overflow-x: hidden` for `PopoverSection` children. |
| `fluidContent` | `boolean` | `false` | Applies the 28rem fixed width. |
| `children` | `ReactNode` | — | Pane content. |
| `className` | `string` | — | Added to the pane element. |
| `...rest` | `ComponentProps<"div">` | — | Native attributes and `ref` forwarded to the pane; `Popover` supplies the positioning style, `id` and `tabIndex`. |

## PopoverSection

Padded section for `PopoverPane`; adjacent sections get a top border. **Demos:** `#/overlays/popover`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Section content. |
| `className` | `string` | — | Added to the section wrapper. |
| `...rest` | `ComponentProps<"div">` | — | Native attributes forwarded to the section wrapper. |

## Tooltip

Portalled `role="tooltip"` bubble shown on hover, focus and touch, flipped to the opposite side when it would leave the viewport, hidden on Escape or outside pointerdown. **Demos:** `#/overlays/tooltip`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | — | Bubble content. |
| `children` | `ReactNode` | — | Trigger; a disabled element, string or Fragment gets a focusable wrapper span. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Requested side; flips when it would overflow the viewport. |
| `hasUnderline` | `boolean` | `false` | Dotted underline on the trigger span, for inline terms. |
| `delay` | `number` | `300` | Hover delay in ms; `0` shows immediately. |
| `focusDelay` | `number` | `delay` | Focus delay in ms; falls back to `delay`. |
| `accessibilityLabel` | `string` | — | `aria-label` of the focusable wrapper created for disabled or plain-text triggers. |
| `triggerClassName` | `string` | — | Extra class on the trigger span. |
### Notes

- **Timing.** Non-touch `pointerenter` waits `delay`; `focus` waits `focusDelay ?? delay`; touch `pointerdown` toggles visibility immediately (focus still runs its own show path). `pointerleave` hides unless focused; `blur` hides unless hovered; Escape or an outside pointerdown hides. Only the latest timer wins.
- **Wrapper.** A child with `disabled === true`, or a non-element child (string, Fragment), is wrapped in a `tabIndex={0}` span carrying `aria-label={accessibilityLabel}` and, while visible, `aria-describedby`. Any other valid element is cloned to append the tooltip id to `aria-describedby` while visible.
- Positioned fixed with an 8px gap, centred on the trigger, clamped to 8px viewport padding and tracked with `ResizeObserver`, `scroll` and `resize`; side exposed as `data-side`. Presence is 120ms.

## InfoTooltip

A plain `micro` `Button` with a leading `InfoIcon`, wrapped in `Tooltip`. **Demos:** `#/overlays/info-tooltip`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | — | Tooltip content. |
| `accessibilityLabel` | `string` | `"More information"` | Label of the icon button (also forwarded to `Tooltip`). |
| `side` | `TooltipSide` | `"top"` | Requested side, passed to `Tooltip`. |
| `delay` | `number` | — | Hover delay in ms, passed to `Tooltip`. |
| `focusDelay` | `number` | — | Focus delay in ms, passed to `Tooltip`. |
| `size` | `"small" \| "medium"` | `"small"` | Icon size: 16px or 20px. |
| `className` | `string` | — | Added to the icon button. |

## AlertPopup

Confirmation `alertdialog` built on `Modal` (`initialFocus="container"`) whose actions accept an `AlertPopupAction` descriptor or any node rendered as-is. **Demos:** `#/overlays/alert-popup`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibility. |
| `onClose` | `() => void` | — | Called by the Modal close mechanisms and after a descriptor action when `closeOnAction` is true. |
| `title` | `ReactNode` | — | Dialog title, also used for `aria-labelledby`. |
| `children` | `ReactNode` | — | Message body. |
| `primaryAction` | `AlertPopupAction \| ReactNode` | — | Descriptor rendered as a primary `Button`, or any node as-is. |
| `secondaryAction` | `AlertPopupAction \| ReactNode` | — | Descriptor rendered as a secondary `Button` in the footer, or any node as-is. |
| `accessibilityLabel` | `string` | `"Alert"` | `aria-label` fallback when there is no title. |
| `closeOnAction` | `boolean` | `true` | Calls `onClose` after a descriptor's `onAction`. |
| `size` | `ModalSize` | `"small"` | Passed to `Modal`. |
| `className` | `string` | — | Added to the dialog panel. |
### Action descriptor

`AlertPopupAction` is recognised at runtime when it is a non-null object, not a React element, with a function `onAction`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | `"Continue"` / `"Cancel"` | Button label; falls back per kind. |
| `onAction` | `() => void` | — | Required; runs before `onClose`. |
| `disabled` | `boolean` | — | Disables the button. |
| `loading` | `boolean` | — | Shows the loading state. |
| `tone` | `"default" \| "critical" \| "success"` | `"default"` | Button tone. |

## ActionList

Caller-owned action list: flat items render `role="menu"` / `menuitem`, sections render `role="listbox"` / `option` inside `role="group"` sections. **Demos:** `#/overlays/action-list`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ActionListItem[]` | — | Flat items, empty when omitted; ignored when `sections` is set. |
| `sections` | `ActionListSection[]` | — | Grouped items; passing the prop (even `[]`) switches to listbox roles. |
| `onAction` | `(id?: string) => void` | — | Called with the activated item's `id` after its own `onAction`; disabled items never fire. |
| `accessibilityLabel` | `string` | `"Actions"` | `aria-label` of the container; an `aria-label` in `...rest` is the fallback. |
| `className` | `string` | — | Added to the list container. |
| `...rest` | `ComponentProps<"div">` | — | Native attributes and `ref` forwarded to the container; `onKeyDown` runs before the built-in handler and can cancel it with `event.defaultPrevented`. |
### Notes

- `ActionListItem`: `content` (required `ReactNode`), `id`, `icon`, `badge`, `helpText`, `destructive`, `disabled`, `selected`, `url`, `external`, `onAction`. `ActionListSection`: `{ title?: ReactNode; items: ActionListItem[] }`; a string title becomes the group's `aria-label`.
- `url` renders an `<a href>`; `external` adds `target="_blank"` and `rel="noopener noreferrer"`. `selected` maps to `aria-selected` in sections mode and `aria-current="true"` in flat mode. Icons are `aria-hidden`; disabled rows set `aria-disabled` (and `disabled` on buttons).
- **Keyboard.** Roving `tabIndex` (focused enabled item `0`, rest `-1`, starting at the first enabled item). `ArrowDown`/`ArrowUp` wrap and skip disabled items, `Home`/`End` jump to the ends, `Enter`/`Space` activate the focused item and ignore repeats; `url` items defer to native link behaviour (Space is prevented).

## ActionMenu

Horizontal row of tertiary slim `Button` actions with overflow rollup into a `Popover` menu; `groups` add sections to that menu. **Demos:** `#/overlays/action-menu`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `ActionMenuAction[]` | `[]` | Inline actions; with `rollup` those that do not fit move into the overflow menu. |
| `groups` | `ActionMenuGroup[]` | `[]` | Extra menu sections; when non-empty the trigger opens a grouped listbox even if every action fits. |
| `rollup` | `boolean` | `true` | Measures actions against the root width and rolls overflow into the popover. |
| `rollupActionsLabel` | `string` | `"More actions"` | Overflow trigger label and, with `groups`, title of the rolled-up section. |
| `onActionRollup` | `(hasRolledUp: boolean) => void` | — | Called when actions start or stop being rolled up. |
| `onAction` | `(id?: string) => void` | — | Called with the action id for visible buttons and menu items; the menu closes before the menu callback runs. |
| `accessibilityLabel` | `string` | `"Actions"` | `aria-label` of the root `role="group"` and of the overflow `ActionList`. |
| `className` | `string` | — | Added to the root element. |
| `open` | `boolean` | — | Controlled overflow-menu state. |
| `defaultOpen` | `boolean` | `false` | Initial overflow-menu state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | — | Called when the overflow menu opens or closes. |
### Notes

- `ActionMenuAction`: `content` (required), `id`, `icon`, `destructive`, `disabled`, `badge`, `helpText`, `onAction`. `ActionMenuGroup`: `{ title?: ReactNode; actions: ActionMenuAction[] }`. Inline buttons use `variant="tertiary"`, `size="slim"` and `tone="critical"` when `destructive`; `badge` and `helpText` appear only in menu items.
- **Measuring.** A hidden fixed measurer (`aria-hidden`) renders every action and the overflow trigger; `measure()` sums widths plus the container's `columnGap` (fallback 8px) against the root's `clientWidth`, reserving the trigger while more actions remain or groups exist. It reruns from a `ResizeObserver` on the root, actions container, measurer and trigger span, plus window `resize`. With `rollup={false}` all actions stay visible.
- **IDs.** An action without `id` gets `action-<n>` by position: inline actions start at `action-1`, and group actions continue after the inline count (with two inline actions, group ids start at `action-3`).
- **Menu.** The trigger is a disclosure `Button` in a `Popover` (`preferredPosition="below"`, `preferredAlignment="end"`, `autoFocus`, `hasPopup` `"listbox"` with groups else `"menu"`). With groups the menu is an `ActionList` of `sections` (group sections, then a rolled-up section titled `rollupActionsLabel`); without groups it receives rolled-up `items`. The menu closes when its source disappears and on any item choice. `open`/`defaultOpen`/`onOpenChange` use `useControllableState`.

## IndexFilters

Index toolbar with search, Filter, Sort, Edit columns, Cancel/Apply and mode-controlled panels; mode is fully controlled by the caller. **Demos:** `#/overlays/index-filters`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"DEFAULT" \| "FILTERING" \| "EDITING_COLUMNS"` | — | Current mode; `FILTERING` and `EDITING_COLUMNS` both show the edit actions. |
| `setMode` | `(mode: IndexFiltersMode) => void` | — | Changes mode; called only by Cancel and Edit columns. |
| `sortOptions` | `IndexFiltersSortOption[]` | `[]` | Sort popover entries; Sort renders only when non-empty. |
| `sortSelected` | `string[]` | `[]` | Values marked `selected` in the sort list. |
| `onSort` | `(value: string[]) => void` | — | Called with a single-item array on choice; Sort is disabled without it. |
| `primaryAction` | `IndexFiltersAction` | — | Primary edit button (label fallback `"Apply"`); never changes mode. |
| `cancelAction` | `IndexFiltersAction` | — | Secondary edit button (label fallback `"Cancel"`); `onAction` runs, then `setMode("DEFAULT")`. Without it a plain Cancel button calls `setMode("DEFAULT")`. |
| `onAddFilterClick` | `() => void` | — | Shows the Filter button and handles its click; does not change mode. |
| `queryValue` | `string` | — | Controlled search value; omit for internal state seeded from `queryValue ?? ""`. |
| `onQueryChange` | `(value: string, event?: ChangeEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | — | Called on every search change. |
| `children` | `ReactNode` | — | Filter panel, rendered only in `FILTERING` mode. |
| `editingColumns` | `ReactNode` | — | Column panel; providing it shows Edit columns, and renders the panel in `EDITING_COLUMNS` mode. |
| `views` | `IndexFiltersView[]` | — | Saved views for the `Tabs` above the toolbar. |
| `selectedView` | `string` | — | Selected view id; tabs render only when `views`, `selectedView` and `onSelectView` are all set. |
| `onSelectView` | `(id: string) => void` | — | Called when a view tab is selected. |
| `queryPlaceholder` | `string` | `"Search"` | Search field placeholder. |
| `disabled` | `boolean` | `false` | Disables all toolbar controls and the search field. |
| `queryDisabled` | `boolean` | `false` | Disables only the search field. |
| `accessibilityLabel` | `string` | `"Index filters"` | `aria-label` of the root `role="region"`. |
| `className` | `string` | — | Added to the region container. |
### Types

| Type | Shape | Notes |
| --- | --- | --- |
| `IndexFiltersMode` | `"DEFAULT" \| "FILTERING" \| "EDITING_COLUMNS"` | Exposed as `data-mode` on the root. |
| `IndexFiltersSortOption` | `{ label: ReactNode; value: string; directionLabel?: string; disabled?: boolean }` | `value` goes to `onSort`; `directionLabel` becomes `helpText`. |
| `IndexFiltersAction` | `{ content?: ReactNode; onAction: () => void; disabled?: boolean; loading?: boolean }` | Disabled when `disabled` or the action's `disabled`. |
| `IndexFiltersView` | `{ id: string; content: ReactNode; accessibilityLabel?: string }` | Tab descriptor passed to `Tabs`. |
### Notes

- **Fixed labels.** Search field label `"Search"` (`labelHidden`, `type="search"`, `size="slim"`, `clearButton="while-editing"`), buttons `"Filter"`, `"Sort"`, `"Edit columns"`, `"Cancel"`, Tabs label `"Saved views"`, panel group labels `"Filters"` and `"Edit columns"`, sort list label `"Sort by"`, region `"Index filters"`. None are configurable.
- **`setMode` callers.** Only Cancel (`onAction` first, then `setMode("DEFAULT")`; or the fallback button) and Edit columns (toggles `"EDITING_COLUMNS"` ↔ `"DEFAULT"`, with `pressed` in editing-columns mode). Filter, Apply, Sort and view selection never change mode.
- **Sort popover.** A `Popover` (`preferredPosition="below"`, `preferredAlignment="end"`, `hasPopup="menu"`, `autoFocus`) holding an `ActionList` of options that closes and calls `onSort([value])` on selection. When `queryValue` returns to undefined, internal query state restores the last controlled value.

## ColorPicker

Swatch button opening a `Popover` with a native colour input, hex field, optional alpha slider and preset grid; controlled via `value`/`onChange`. **Demos:** `#/overlays/color-picker`.
### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Controlled hex colour (`#rgb`, `#rrggbb`, `#rrggbbaa`); fills the swatch. |
| `onChange` | `(hex: string) => void` | — | Called with a lower-case hex value from the native input, hex field, alpha slider or a preset. |
| `presets` | `ColorPickerPreset[]` | 8 token names | Token names or `{ token, label? }`; `[]` hides the grid. |
| `allowAlpha` | `boolean` | `false` | Shows the 0–100 alpha slider and emits 8-digit hex. |
| `label` | `string` | `"Colour"` | Visible label and prefix for generated `aria-label`s; hidden only when `null` at runtime. |
| `accessibilityLabel` | `string` | `` `${label} picker` `` | `aria-label` of the swatch button. |
| `disabled` | `boolean` | `false` | Disables swatch and popover controls and closes the popover. |
| `className` | `string` | — | Added to the root element. |
| `...rest` | `ComponentProps<"div">` minus `color` and `onChange` | — | Native attributes forwarded to the root element. |
### Notes

- `ColorPickerPreset = string | { token: string; label?: string }`: a string is a token name, never a literal colour. Labels are the token with `-` replaced by spaces, or `preset.label`. Presets are filled with `var(--color-<token>)` and labelled `Use <label>`. Default presets: `primary`, `primary-strong`, `success`, `warning`, `critical`, `info`, `new`, `surface-inverse`.
- **Token resolution.** On each preset click `--color-<token>` is read from `getComputedStyle(document.documentElement)` and converted to lower-case hex (hex normalised; `rgb()`/`rgba()` with numeric or percentage alpha converted per channel). An unset or unparseable token makes the click a no-op; with `allowAlpha` presets emit full opacity (`…ff`).
- **Hex and alpha.** `#rgb`, `#rrggbb`, `#rrggbbaa` (optional `#`, any case) are valid; other drafts set `aria-invalid`. Typing emits the normalised lower-case value as typed (3-digit stays 3-digit) unless `allowAlpha`, which fills missing alpha from the current alpha as `#rrggbbaa`. On blur an invalid draft reverts to `value`, a valid one is expanded to 8 digits when `allowAlpha`, and it emits only if changed. The draft ignores external `value` changes while the field has focus. The slider runs 0–100 step 1, labelled `Alpha` with `aria-valuetext="<n>%"`; a value without an alpha byte reads as 100%. Native input and preset changes preserve the existing alpha when `allowAlpha` is set.
- Opens a `Popover` with `preferredAlignment="start"`, default `preferredPosition="below"` and no `autoFocus`, driven by internal `open` state that closes when `disabled` becomes true.
