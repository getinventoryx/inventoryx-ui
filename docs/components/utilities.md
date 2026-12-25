# Primitives & utilities

Low-level primitives and helpers the other components are assembled from: `Collapsible` for controlled show/hide regions, `Scrollable` for overflow-aware scroll containers, the `cn` class-name joiner and the exported hooks behind overlays, focus management and animations. `Link`, `UnstyledLink` and `Portal` live in `src/foundations/` and are documented in [typography.md](./typography.md). The ten helpers in `src/hooks.ts` are eight hooks plus two plain functions (`getFocusableElements`, `acquireScrollLock`); together with `useAppFrame` (navigation) the package exports 11 hooks and focus helpers. Live, interactive demos with code snippets are on the showcase (`pnpm showcase`), hash route `#/utilities`.

## Components

| Component | Summary | Source |
| --- | --- | --- |
| [`Collapsible`](../../src/utilities/Collapsible.tsx) | Controlled disclosure panel that hides and removes its content from the accessibility tree and tab order when closed. | `src/utilities/Collapsible.tsx` |
| [`Scrollable`](../../src/utilities/Scrollable.tsx) | Vertically scrollable container that measures overflow and scroll position to drive shadow classes and a bottom callback. | `src/utilities/Scrollable.tsx` |

## Collapsible

Controlled disclosure region. Renders an outer `ui-collapsible` `<div>` (with `ui-collapsible--open` when open) around a `ui-collapsible__content` inner `<div>`. The component holds no open state of its own: when closed it sets `aria-hidden="true"` and `inert` on the outer element, removing the content from assistive technology and tab order.

**Demos:** `#/utilities/collapsible`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — (required) | `id` of the outer element; `Omit<React.ComponentProps<"div">, "id">` removes `id` from `...rest`. Point a trigger's `aria-controls` at it. |
| `open` | `boolean` | — (required) | Whether the panel is open. Fully controlled. |
| `onOpenChange` | `(open: boolean) => void` | — | Called after mount whenever `open` changes from its previous value, with the new value. Not called for the initial render. |
| `children` | `React.ReactNode` | — | Content rendered inside `ui-collapsible__content`. |
| `className` | `string` | — | Merged after `ui-collapsible` (and `ui-collapsible--open` when open) with `cn`, applied to the outer element. |
| `...rest` | `Omit<React.ComponentProps<"div">, "id">` | — | Other `<div>` attributes and `ref`, spread onto the outer element after the built-in `aria-hidden` and `inert`, so values passed here take precedence. |

### Notes

- `onOpenChange` is a change notification, not a request: the panel opens and closes only when the parent updates `open`. The callback fires from an effect, so it also runs if `open` changes without a user interaction.
- Because `...rest` is spread last, passing `aria-hidden` or `inert` through it overrides the closed-state attributes set by the component.

## Scrollable

Scroll container with an outer `ui-scrollable` wrapper and an inner `ui-scrollable__inner` element that actually scrolls. It measures vertical overflow (`scrollHeight` vs `clientHeight`), re-measures on `ResizeObserver`, `MutationObserver`, content/`maxHeight` changes and scroll events, and toggles modifier classes on the outer wrapper.

**Demos:** `#/utilities/scrollable`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shadow` | `boolean` | `false` | Adds `ui-scrollable--shadow` to the wrapper to enable edge shadows. |
| `maxHeight` | `string` | — | Applied as `maxHeight` on the inner element's inline style, before `style`. |
| `onScrolledToBottom` | `() => void` | — | Called when a scroll event reaches within 2px of the bottom from a position that was not already at the bottom, while the content overflows. |
| `className` | `string` | — | Merged after `ui-scrollable__inner` with `cn`; applied to the inner scrolling element, not the wrapper. |
| `style` | `React.CSSProperties` | — | Applied to the inner element after `maxHeight` (`{ maxHeight, ...style }`). |
| `ref` | `React.Ref<HTMLDivElement>` | — | Points at the inner scrolling element; merged with the internal ref via `useMergedRef`. |
| `tabIndex` | `number` | `0` while overflowing, otherwise unset | Forwarded to the inner element; when omitted it is `0` only while the content overflows vertically. |
| `onScroll` | `React.UIEventHandler<HTMLDivElement>` | — | Called on the inner element after `Scrollable`'s own scroll handling has run. |
| `...rest` | `React.ComponentProps<"div">` (also typing `children`, `className`, `style`, `ref`, `onScroll`, `tabIndex`) | — | Remaining `<div>` attributes, spread onto the inner scrolling element after the internal `tabIndex`, `style`, `onScroll` and `ref` props. |

### Notes

- Wrapper modifier classes: `ui-scrollable--overflowing` while the content overflows and is not at the end, and `ui-scrollable--scrolled` while it overflows and is not at the start. Both are removed when the content fits or reaches the relevant edge.
- `onScrolledToBottom` fires only on scroll events (not during measurement or when content fits), and only on the transition from "not at end" to "at end" (`within 2px`), so it will not repeat while the user stays at the bottom.
- `className`, `style`, `ref`, `onScroll`, `tabIndex` override or receive the inner element; use them, not a wrapper ref, when you need the scroll node. Only vertical overflow is detected.

## cn

Joins truthy class names into one string. Exported from `src/cn.ts` with the type `ClassValue = string | false | null | undefined | readonly ClassValue[]`.

| Signature | Behaviour |
| --- | --- |
| `cn(...values: ClassValue[]): string` | Skips falsy values (`false`, `null`, `undefined`, `""`), flattens (readonly) arrays recursively, joins with a single space, collapses whitespace runs and trims. |

### Notes

- No deduplication or conflict resolution: `cn` is not a Tailwind merge, and later classes win only through CSS cascade order as usual. It accepts any level of nested arrays; non-string, non-array values are ignored by the `ClassValue` type at compile time and at runtime (`false`/`null`/`undefined` are skipped).

## Hooks

Exported from `src/hooks.ts`. `useAppFrame` is exported from the navigation category and documented in [navigation.md](./navigation.md).

| Hook | Signature | Purpose |
| --- | --- | --- |
| `useControllableState` | `useControllableState<T>({ value?, defaultValue, onChange? }): [T, (next: T) => void]` | Controlled state when `value !== undefined`, otherwise internal state seeded from `defaultValue`. The setter updates internal state only when uncontrolled and always calls `onChange`; an effect keeps internal state in sync with a defined `value`. |
| `useMergedRef` | `useMergedRef<T>(...refs: Array<React.Ref<T> \| undefined>): React.RefCallback<T>` | Stable callback ref that fans a node out to callback and object refs. Cleanup functions returned by callback refs are invoked (on node change, `null` or unmount), and object refs are set to `null` when the node unmounts. |
| `getFocusableElements` | `getFocusableElements(container: HTMLElement): HTMLElement[]` | Returns enabled, visible, non-inert focusable descendants in DOM order. Filters out disabled/`aria-hidden`/inert items, `tabIndex < 0`, elements failing `checkVisibility({ visibilityProperty: true })` and zero-size elements. |
| `acquireScrollLock` | `acquireScrollLock(): () => void` | Ref-counted body scroll lock. The first holder saves and hides `document.body` overflow and compensates `paddingRight` for the scrollbar width; the returned release function is idempotent and the last release restores both inline values. |
| `useScrollLock` | `useScrollLock(active: boolean): void` | Acquires the shared scroll lock while `active` and releases it on cleanup. Reference-counted, so nested overlays do not unlock each other. |
| `useLayer` | `useLayer(options: LayerOptions): void` | Registers a dismissible layer on a shared stack while `active`; document capture listeners exist only while the stack is non-empty. Escape and primary-button `pointerdown` go to the first eligible active layer from the top (`dismissOnEscape`/`dismissOnOutside` can opt out; refs define "inside" via `contains` or `composedPath`). |
| `useEscapeKey` | `useEscapeKey(handler: (event: KeyboardEvent) => void, active = true): void` | Calls `handler` on Escape while `active`, built on `useLayer` with `dismissOnOutside: false`, so only the topmost eligible layer responds. |
| `useClickOutside` | `useClickOutside(refs: Array<React.RefObject<HTMLElement \| null>>, handler: () => void, active = true): void` | Calls `handler` on a primary-button `pointerdown` outside all `refs` while `active`, built on `useLayer` with `dismissOnEscape: false`. |
| `useFocusTrap` | `useFocusTrap({ active, ref, restoreFocus = true, initialFocus = "first" }: FocusTrapOptions): void` | While `active`, moves focus into the container (first focusable, or the container when `initialFocus === "container"` or nothing is focusable) and wraps `Tab`/`Shift+Tab` within it. On cleanup, restores focus to the previously focused element if `restoreFocus` is true, it is still connected, and focus is still inside the container or has dropped to `<body>`. |
| `usePresence` | `usePresence(open: boolean, duration = 180): { present: boolean; state: "open" \| "closed" }` | Keeps content mounted for exit animations. `present` starts as `open`, becomes true as soon as `open` is true (cancelling any pending timer), and becomes false `duration` ms (clamped at 0) after `open` turns false; `state` follows `open` immediately. |

### Types

| Type | Definition |
| --- | --- |
| `LayerDismissReason` | `"escape" \| "outside" \| "programmatic"` — passed to `LayerOptions.onDismiss`; the library itself emits `"escape"` and `"outside"`, `"programmatic"` is available for consumers. |
| `LayerOptions` | `{ active: boolean; onDismiss?: (reason: LayerDismissReason, event?: Event) => void; refs?: Array<React.RefObject<HTMLElement \| null>>; dismissOnEscape?: boolean; dismissOnOutside?: boolean }` |
| `FocusTrapOptions` | `{ active: boolean; ref: React.RefObject<HTMLElement \| null>; restoreFocus?: boolean; initialFocus?: "first" \| "container" }` |

### Shared layer-stack behaviour

- Layers are pushed when `active` is true and removed on cleanup; the most recently activated active layer is checked first. A layer whose `dismissOnEscape` or `dismissOnOutside` is `false` is skipped for that event, so a lower layer can still handle it.
- Escape handling ignores events with `defaultPrevented` or `isComposing`, calls `preventDefault()` on the matched layer, then `onDismiss("escape", event)`. Outside handling responds only to primary-button (`button === 0`) non-prevented `pointerdown` events outside every `ref`.
- `useFocusTrap` is independent of the layer stack: it listens for `keydown` on `document` in the capture phase, ignores `defaultPrevented` and `isComposing` Tab events, and does not set `inert`, `aria-modal` or manage scroll lock.
- `usePresence`'s timer is cleared on unmount and when `open` becomes true again; changing `duration` while closed does not restart an already scheduled timer (the latest duration is read when the timer is scheduled).

### Usage

```tsx
import * as React from "react";
import { Portal, useEscapeKey, useFocusTrap, useScrollLock } from "inventoryx-ui";

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  useFocusTrap({ active: open, ref: panelRef });
  useEscapeKey(onClose, open);
  useScrollLock(open);
  if (!open) return null;
  return (
    <Portal>
      <div ref={panelRef} role="dialog" aria-modal="true" tabIndex={-1}>
        <button type="button" onClick={onClose}>Close</button>
      </div>
    </Portal>
  );
}
```
