"use client";

import * as React from "react";
import { cn } from "../cn";

export type StickyProps = Omit<React.ComponentProps<"div">, "color"> & {
  offset?: boolean | number;
  root?: Element | Document | null;
  onStickyChange?: (isSticky: boolean) => void;
  children?: React.ReactNode;
};

function parseTopbarOffset(element: Element): number {
  const raw = window
    .getComputedStyle(element)
    .getPropertyValue("--topbar-height")
    .trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

function resolveOffset(offset: boolean | number, element: Element): number {
  if (typeof offset === "number") {
    return Number.isFinite(offset) ? Math.max(0, offset) : 0;
  }
  return offset ? parseTopbarOffset(element) : 0;
}

function findScrollParent(element: Element): Element | null {
  let node = element.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowX, overflowY } = window.getComputedStyle(node);
    if (
      /(auto|scroll|overlay)/.test(overflowY) ||
      /(auto|scroll|overlay)/.test(overflowX)
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

export function Sticky({
  offset = false,
  root,
  onStickyChange,
  className,
  style,
  children,
  ...rest
}: StickyProps) {
  const sentinelRef = React.useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = React.useState(false);
  const stickyRef = React.useRef(false);
  const onStickyChangeRef = React.useRef(onStickyChange);
  onStickyChangeRef.current = onStickyChange;

  React.useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const offsetPx = resolveOffset(offset, sentinel);
    const scrollRoot = root ?? findScrollParent(sentinel);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const rootTop = entry.rootBounds?.top ?? 0;
        const next = entry.boundingClientRect.bottom <= rootTop;
        setIsSticky(next);
        if (stickyRef.current !== next) {
          stickyRef.current = next;
          onStickyChangeRef.current?.(next);
        }
      },
      {
        root: scrollRoot,
        rootMargin: `-${offsetPx}px 0px 0px 0px`,
        threshold: 0,
      },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [offset, root]);

  const top =
    typeof offset === "number"
      ? `${Number.isFinite(offset) ? Math.max(0, offset) : 0}px`
      : offset
        ? "var(--topbar-height, 0px)"
        : 0;

  return (
    <>
      <div
        ref={sentinelRef}
        className="ui-sticky__sentinel"
        aria-hidden="true"
      />
      <div
        className={cn("ui-sticky", isSticky && "ui-sticky--stuck", className)}
        style={{ top, ...style }}
        {...rest}
      >
        {children}
      </div>
    </>
  );
}
