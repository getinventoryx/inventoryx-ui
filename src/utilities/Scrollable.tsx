"use client";

import * as React from "react";
import { cn } from "../cn";
import { useMergedRef } from "../hooks";

export type ScrollableProps = React.ComponentProps<"div"> & {
  shadow?: boolean;
  maxHeight?: string;
  onScrolledToBottom?: () => void;
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

type OverflowState = {
  scrollable: boolean;
  atStart: boolean;
  atEnd: boolean;
};

export function Scrollable({
  shadow = false,
  maxHeight,
  className,
  style,
  children,
  ref,
  onScroll,
  onScrolledToBottom,
  tabIndex,
  ...rest
}: ScrollableProps) {
  const innerRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(ref, innerRef);
  const [overflow, setOverflow] = React.useState<OverflowState>({
    scrollable: false,
    atStart: true,
    atEnd: true,
  });
  const wasAtEnd = React.useRef(true);
  const bottomCallback = React.useRef(onScrolledToBottom);

  React.useEffect(() => {
    bottomCallback.current = onScrolledToBottom;
  }, [onScrolledToBottom]);

  const measure = React.useCallback(() => {
    const node = innerRef.current;
    if (!node) return;
    const scrollable = node.scrollHeight > node.clientHeight + 1;
    const atStart = node.scrollTop <= 1;
    const atEnd =
      !scrollable ||
      node.scrollTop + node.clientHeight >= node.scrollHeight - 2;

    wasAtEnd.current = atEnd;

    setOverflow((previous) =>
      previous.scrollable === scrollable &&
      previous.atStart === atStart &&
      previous.atEnd === atEnd
        ? previous
        : { scrollable, atStart, atEnd },
    );
  }, []);

  useIsomorphicLayoutEffect(() => {
    measure();
  }, [measure, children, maxHeight]);

  React.useEffect(() => {
    const node = innerRef.current;
    if (!node) return;

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    resizeObserver?.observe(node);
    const mutationObserver =
      typeof MutationObserver === "undefined"
        ? null
        : new MutationObserver(measure);
    mutationObserver?.observe(node, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [measure]);

  return (
    <div
      className={cn(
        "ui-scrollable",
        shadow && "ui-scrollable--shadow",
        overflow.scrollable && !overflow.atEnd && "ui-scrollable--overflowing",
        overflow.scrollable && !overflow.atStart && "ui-scrollable--scrolled",
      )}
    >
      <div
        ref={mergedRef}
        tabIndex={tabIndex ?? (overflow.scrollable ? 0 : undefined)}
        className={cn("ui-scrollable__inner", className)}
        style={{ maxHeight, ...style }}
        onScroll={(event) => {
          const node = event.currentTarget;
          const scrollable = node.scrollHeight > node.clientHeight + 1;
          const atEnd =
            !scrollable ||
            node.scrollTop + node.clientHeight >= node.scrollHeight - 2;
          if (scrollable && atEnd && !wasAtEnd.current) {
            bottomCallback.current?.();
          }
          wasAtEnd.current = atEnd;
          measure();
          onScroll?.(event);
        }}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
}
