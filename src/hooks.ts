import * as React from "react";

export function useControllableState<T>(options: {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}): [T, (next: T) => void] {
  const { value, defaultValue, onChange } = options;
  const [internal, setInternal] = React.useState<T>(() => defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? (value as T) : internal;
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;

  React.useEffect(() => {
    if (value !== undefined) setInternal(value);
  }, [value]);

  const set = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [isControlled],
  );

  return [current, set];
}

export function useMergedRef<T>(
  ...refs: Array<React.Ref<T> | undefined>
): React.RefCallback<T> {
  const refsRef = React.useRef(refs);
  refsRef.current = refs;
  const cleanupRef = React.useRef<(() => void) | null>(null);

  return React.useCallback((node: T | null) => {
    cleanupRef.current?.();
    cleanupRef.current = null;

    if (node === null) return;

    const cleanups: Array<() => void> = [];
    const objectRefs: Array<React.RefObject<T | null>> = [];
    const functionRefs: Array<{
      ref: React.RefCallback<T>;
      hasCleanup: boolean;
    }> = [];

    for (const ref of refsRef.current) {
      if (!ref) continue;
      if (typeof ref === "function") {
        const result = ref(node) as unknown;
        const hasCleanup = typeof result === "function";
        functionRefs.push({ ref, hasCleanup });
        if (hasCleanup) cleanups.push(result as () => void);
      } else {
        const objectRef = ref as React.RefObject<T | null>;
        objectRef.current = node;
        objectRefs.push(objectRef);
      }
    }

    const cleanup = () => {
      cleanupRef.current = null;
      for (const runCleanup of cleanups) runCleanup();
      for (const ref of objectRefs) {
        if (ref.current === node) ref.current = null;
      }
      for (const { ref, hasCleanup } of functionRefs) {
        if (!hasCleanup) ref(null);
      }
    };
    cleanupRef.current = cleanup;
    return cleanup;
  }, []);
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "object",
  "embed",
  "audio[controls]",
  "video[controls]",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => {
    if (element.matches(":disabled")) return false;
    if (element.getAttribute("aria-hidden") === "true") return false;
    if (element.closest("[inert], [aria-hidden='true']")) return false;
    if (element.tabIndex < 0) return false;
    if (typeof element.checkVisibility === "function") {
      if (!element.checkVisibility({ visibilityProperty: true })) return false;
    }
    return element.offsetWidth > 0 || element.offsetHeight > 0;
  });
}

let scrollLockCount = 0;
let scrollLockApplied = false;
let previousBodyOverflow: string | null = null;
let previousBodyPaddingRight: string | null = null;

function applyScrollLock(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const body = document.body;
  if (!body) return;

  previousBodyOverflow = body.style.overflow;
  previousBodyPaddingRight = body.style.paddingRight;
  scrollLockApplied = true;

  const scrollbarWidth = Math.max(
    0,
    window.innerWidth - document.documentElement.clientWidth,
  );
  body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    const current =
      Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${current + scrollbarWidth}px`;
  }
}

function releaseScrollLock(): void {
  if (!scrollLockApplied) return;
  scrollLockApplied = false;
  const body = typeof document === "undefined" ? null : document.body;
  if (body) {
    body.style.overflow = previousBodyOverflow ?? "";
    body.style.paddingRight = previousBodyPaddingRight ?? "";
  }
  previousBodyOverflow = null;
  previousBodyPaddingRight = null;
}

export function acquireScrollLock(): () => void {
  if (!scrollLockApplied) applyScrollLock();
  scrollLockCount += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) releaseScrollLock();
  };
}

export function useScrollLock(active: boolean): void {
  React.useEffect(() => {
    if (!active) return;
    return acquireScrollLock();
  }, [active]);
}

export type LayerDismissReason = "escape" | "outside" | "programmatic";

export type LayerOptions = {
  active: boolean;
  onDismiss?: (reason: LayerDismissReason, event?: Event) => void;
  refs?: Array<React.RefObject<HTMLElement | null>>;
  dismissOnEscape?: boolean;
  dismissOnOutside?: boolean;
};

type LayerEntry = {
  options: React.RefObject<LayerOptions>;
};

const layerStack: LayerEntry[] = [];
let layerListenersAttached = false;

function handleLayerKeyDown(event: KeyboardEvent): void {
  if (event.key !== "Escape" || event.defaultPrevented || event.isComposing) {
    return;
  }
  for (let index = layerStack.length - 1; index >= 0; index -= 1) {
    const options = layerStack[index].options.current;
    if (!options.active) continue;
    if (options.dismissOnEscape === false) continue;
    event.preventDefault();
    options.onDismiss?.("escape", event);
    return;
  }
}

function isEventInside(
  refs: Array<React.RefObject<HTMLElement | null>>,
  target: Node | null,
  path: EventTarget[],
): boolean {
  return refs.some((ref) => {
    const element = ref.current;
    if (!element) return false;
    if (target && element.contains(target)) return true;
    return path.includes(element);
  });
}

function handleLayerPointerDown(event: PointerEvent): void {
  if (event.defaultPrevented || event.button !== 0) return;
  const target = event.target as Node | null;
  const path =
    typeof event.composedPath === "function" ? event.composedPath() : [];
  for (let index = layerStack.length - 1; index >= 0; index -= 1) {
    const options = layerStack[index].options.current;
    if (!options.active) continue;
    if (options.dismissOnOutside === false) continue;
    if (isEventInside(options.refs ?? [], target, path)) return;
    options.onDismiss?.("outside", event);
    return;
  }
}

function syncLayerListeners(): void {
  if (typeof document === "undefined") return;
  if (layerStack.length > 0 && !layerListenersAttached) {
    document.addEventListener("keydown", handleLayerKeyDown, true);
    document.addEventListener("pointerdown", handleLayerPointerDown, true);
    layerListenersAttached = true;
  } else if (layerStack.length === 0 && layerListenersAttached) {
    document.removeEventListener("keydown", handleLayerKeyDown, true);
    document.removeEventListener("pointerdown", handleLayerPointerDown, true);
    layerListenersAttached = false;
  }
}

export function useLayer(options: LayerOptions): void {
  const optionsRef = React.useRef<LayerOptions>(options);
  optionsRef.current = options;
  const active = options.active;

  React.useEffect(() => {
    if (!active) return;
    const entry: LayerEntry = { options: optionsRef };
    layerStack.push(entry);
    syncLayerListeners();
    return () => {
      const index = layerStack.indexOf(entry);
      if (index !== -1) layerStack.splice(index, 1);
      syncLayerListeners();
    };
  }, [active]);
}

export function useEscapeKey(
  handler: (event: KeyboardEvent) => void,
  active = true,
): void {
  const handlerRef = React.useRef(handler);
  handlerRef.current = handler;
  useLayer({
    active,
    dismissOnOutside: false,
    onDismiss: (_reason, event) => {
      handlerRef.current(event as KeyboardEvent);
    },
  });
}

export function useClickOutside(
  refs: Array<React.RefObject<HTMLElement | null>>,
  handler: () => void,
  active = true,
): void {
  const handlerRef = React.useRef(handler);
  handlerRef.current = handler;
  useLayer({
    active,
    refs,
    dismissOnEscape: false,
    onDismiss: () => handlerRef.current(),
  });
}

export type FocusTrapOptions = {
  active: boolean;
  ref: React.RefObject<HTMLElement | null>;
  restoreFocus?: boolean;
  initialFocus?: "first" | "container";
};

export function useFocusTrap({
  active,
  ref,
  restoreFocus = true,
  initialFocus = "first",
}: FocusTrapOptions): void {
  React.useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusContainer = () => {
      container.focus({ preventScroll: true });
      if (document.activeElement === container) return;
      getFocusableElements(container)[0]?.focus({ preventScroll: true });
    };

    const initialFocusables = getFocusableElements(container);
    if (initialFocus === "container" || initialFocusables.length === 0) {
      focusContainer();
    } else {
      initialFocusables[0]?.focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || event.defaultPrevented || event.isComposing) {
        return;
      }
      const nodes = getFocusableElements(container);
      if (nodes.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const activeElement =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const inside = activeElement ? container.contains(activeElement) : false;

      if (!inside) {
        if (!activeElement || activeElement === document.body) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
        return;
      }

      if (
        event.shiftKey &&
        (activeElement === first || activeElement === container)
      ) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      if (!restoreFocus || !previouslyFocused?.isConnected) return;
      const activeElement =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      if (
        !activeElement ||
        activeElement === document.body ||
        container.contains(activeElement)
      ) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [active, ref, restoreFocus, initialFocus]);
}

export function usePresence(
  open: boolean,
  duration = 180,
): { present: boolean; state: "open" | "closed" } {
  const [present, setPresent] = React.useState(open);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const durationRef = React.useRef(duration);
  durationRef.current = duration;

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    if (open) {
      clearTimer();
      setPresent(true);
      return clearTimer;
    }
    if (!present) return clearTimer;
    timerRef.current = setTimeout(
      () => {
        timerRef.current = null;
        setPresent(false);
      },
      Math.max(0, durationRef.current),
    );
    return clearTimer;
  }, [open, present, clearTimer]);

  return { present, state: open ? "open" : "closed" };
}
