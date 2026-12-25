"use client";

import * as React from "react";
import { cn } from "../cn";
import { useLayer, usePresence } from "../hooks";
import { Portal } from "../foundations/Portal";

export type PreferredPosition = "above" | "below" | "mostSpace";

export type PopoverAlignment = "start" | "center" | "end";

type PositionOptions = {
  active: boolean;
  getAnchor: () => HTMLElement | null;
  getFloating: () => HTMLElement | null;
  preferredPosition?: PreferredPosition;
  align?: PopoverAlignment;
  offset?: number;
};

type PositionResult = {
  style: React.CSSProperties;
  placement: "above" | "below";
};

const VIEWPORT_PADDING = 8;

function usePosition({
  active,
  getAnchor,
  getFloating,
  preferredPosition = "mostSpace",
  align = "start",
  offset = 8,
}: PositionOptions): PositionResult {
  const getAnchorRef = React.useRef(getAnchor);
  const getFloatingRef = React.useRef(getFloating);
  getAnchorRef.current = getAnchor;
  getFloatingRef.current = getFloating;

  const [box, setBox] = React.useState<{
    top: number;
    left: number;
    placement: "above" | "below";
    ready: boolean;
  }>({ top: 0, left: 0, placement: "below", ready: false });

  const update = React.useCallback(() => {
    const anchor = getAnchorRef.current();
    const floating = getFloatingRef.current();
    if (!anchor || !floating) return;

    const rect = anchor.getBoundingClientRect();
    const width = floating.offsetWidth;
    const height = floating.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const spaceBelow = viewportHeight - rect.bottom - offset;
    const spaceAbove = rect.top - offset;

    let placement: "above" | "below";
    if (preferredPosition === "above") {

      placement =
        spaceAbove >= height
          ? "above"
          : spaceBelow >= height
            ? "below"
            : spaceAbove >= spaceBelow
              ? "above"
              : "below";
    } else if (preferredPosition === "below") {
      placement =
        spaceBelow >= height
          ? "below"
          : spaceAbove >= height
            ? "above"
            : spaceBelow >= spaceAbove
              ? "below"
              : "above";
    } else {
      placement = spaceBelow >= spaceAbove ? "below" : "above";
    }

    const rawTop =
      placement === "below" ? rect.bottom + offset : rect.top - height - offset;
    const top = Math.min(
      Math.max(rawTop, VIEWPORT_PADDING),
      Math.max(VIEWPORT_PADDING, viewportHeight - height - VIEWPORT_PADDING),
    );

    let rawLeft: number;
    const isRtl =
      typeof window !== "undefined" &&
      window.getComputedStyle(anchor).direction === "rtl";
    if (align === "center") rawLeft = rect.left + rect.width / 2 - width / 2;
    else if (align === "end") {

      rawLeft = isRtl ? rect.left : rect.right - width;
    } else {
      rawLeft = isRtl ? rect.right - width : rect.left;
    }

    const left = Math.min(
      Math.max(rawLeft, VIEWPORT_PADDING),
      Math.max(VIEWPORT_PADDING, viewportWidth - width - VIEWPORT_PADDING),
    );

    setBox({ top, left, placement, ready: true });
  }, [align, offset, preferredPosition]);

  React.useLayoutEffect(() => {
    if (!active) return;

    let observer: ResizeObserver | null = null;
    let frame: number | null = null;
    let cancelled = false;
    let attempts = 0;

    const schedule = (callback: () => void) => {
      if (
        typeof window !== "undefined" &&
        typeof window.requestAnimationFrame === "function"
      ) {
        frame = window.requestAnimationFrame(callback);
      } else {
        frame = window.setTimeout(callback, 16) as unknown as number;
      }
    };
    const unschedule = () => {
      if (frame == null) return;
      if (
        typeof window !== "undefined" &&
        typeof window.cancelAnimationFrame === "function"
      ) {
        window.cancelAnimationFrame(frame);
      } else {
        window.clearTimeout(frame);
      }
      frame = null;
    };

    const attach = () => {
      if (cancelled) return;
      const floating = getFloatingRef.current();
      if (!floating) {

        attempts += 1;
        if (attempts <= 120) schedule(attach);
        return;
      }
      update();
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(update);
        observer.observe(floating);
        const anchor = getAnchorRef.current();
        if (anchor) observer.observe(anchor);
      }
    };

    attach();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      cancelled = true;
      unschedule();
      observer?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [active, update]);

  return {
    placement: box.placement,
    style: {
      position: "fixed",
      top: box.top,
      left: box.left,
      visibility: box.ready ? undefined : "hidden",
    },
  };
}

export type PopoverCloseReason = "escape" | "outside" | "scroll" | "blur";

export type PopoverProps = {

  active: boolean;

  onClose?: (reason: PopoverCloseReason) => void;
  activator: React.ReactNode;
  preferredPosition?: PreferredPosition;

  preferredAlignment?: PopoverAlignment;

  sectioned?: boolean;

  fluidContent?: boolean;

  autoFocus?: boolean;

  closeOnBlur?: boolean;

  hasPopup?: "dialog" | "menu" | "listbox" | "true";
  children?: React.ReactNode;
};

export type PopoverPaneProps = React.ComponentProps<"div"> & {
  sectioned?: boolean;
  fluidContent?: boolean;
  children?: React.ReactNode;
};

export function PopoverPane({
  sectioned = false,
  fluidContent = false,
  className,
  children,
  ...rest
}: PopoverPaneProps) {
  return (
    <div
      {...rest}
      className={cn(
        "ui-popover__pane",
        sectioned && "ui-popover--sectioned",
        fluidContent && "ui-popover--fluid",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type PopoverSectionProps = React.ComponentProps<"div"> & {
  children?: React.ReactNode;
};

export function PopoverSection({ className, children, ...rest }: PopoverSectionProps) {
  return (
    <div {...rest} className={cn("ui-popover__section", className)}>
      {children}
    </div>
  );
}

const PANE_FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Popover({
  active,
  onClose,
  activator,
  preferredPosition = "below",
  preferredAlignment = "start",
  sectioned = false,
  fluidContent = false,
  autoFocus = false,
  closeOnBlur = true,
  hasPopup = "dialog",
  children,
}: PopoverProps) {
  const anchorRef = React.useRef<HTMLSpanElement>(null);
  const paneRef = React.useRef<HTMLDivElement>(null);
  const paneHadFocus = React.useRef(false);
  const wasActive = React.useRef(false);
  const presence = usePresence(active, 150);
  const [portalMounted, setPortalMounted] = React.useState(false);
  const paneId = React.useId();

  const close = React.useCallback(
    (reason: PopoverCloseReason) => {
      onClose?.(reason);
    },
    [onClose],
  );

  useLayer({
    active,
    refs: [anchorRef, paneRef],
    onDismiss: (reason) => close(reason === "outside" ? "outside" : "escape"),
  });

  React.useEffect(() => {
    if (!presence.present) setPortalMounted(false);
  }, [presence.present]);

  const handlePortalMountChange = React.useCallback((isMounted: boolean) => {
    if (isMounted) setPortalMounted(true);
  }, []);

  React.useEffect(() => {
    if (!active) return;
    const handleScroll = (event: Event) => {
      const target = event.target;
      if (
        target instanceof Node &&
        (paneRef.current?.contains(target) || anchorRef.current?.contains(target))
      ) {
        return;
      }
      close("scroll");
    };
    window.addEventListener("scroll", handleScroll, true);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, [active, close]);

  React.useEffect(() => {
    if (active) {
      wasActive.current = true;
      paneHadFocus.current = false;
      return;
    }
    if (!wasActive.current) return;
    wasActive.current = false;

    const activeElement = document.activeElement;
    const focusWasLost = !activeElement || activeElement === document.body;
    const focusInsidePane =
      paneRef.current?.contains(activeElement as Node | null) ?? false;
    if (!focusInsidePane && !paneHadFocus.current && !focusWasLost) return;
    paneHadFocus.current = false;
    anchorRef.current
      ?.querySelector<HTMLElement>(
        'a[href], button, [tabindex]:not([tabindex="-1"])',
      )
      ?.focus();
  }, [active]);

  React.useEffect(() => {
    if (!active || !autoFocus || !portalMounted) return;
    const pane = paneRef.current;
    if (!pane) return;
    const target =
      pane.querySelector<HTMLElement>(PANE_FOCUSABLE) ?? pane;
    target.focus();
  }, [active, autoFocus, portalMounted]);

  const { style, placement } = usePosition({
    active: presence.present,
    getAnchor: () => anchorRef.current,
    getFloating: () => paneRef.current,
    preferredPosition,
    align: preferredAlignment,
  });

  const clonedActivator = React.isValidElement(activator)
    ? React.cloneElement(
        activator as React.ReactElement<Record<string, unknown>>,
        {
          "aria-expanded": active,
          "aria-haspopup": hasPopup,
          "aria-controls": active ? paneId : undefined,
        },
      )
    : activator;

  return (
    <>
      <span ref={anchorRef} className="ui-popover__activator">
        {clonedActivator}
      </span>
      {presence.present && (
        <Portal onMountChange={handlePortalMountChange}>
          <PopoverPane
            ref={paneRef}
            id={paneId}
            tabIndex={-1}
            data-state={presence.state}
            style={style}
            data-placement={placement}
            sectioned={sectioned}
            fluidContent={fluidContent}
            onFocus={() => {
              paneHadFocus.current = true;
            }}
            onBlur={(event) => {
              const next = event.relatedTarget as Node | null;
              const pane = paneRef.current;
              const anchor = anchorRef.current;
              if (next && (pane?.contains(next) || anchor?.contains(next))) return;
              paneHadFocus.current = false;
              if (closeOnBlur && next) close("blur");
            }}
          >
            {children}
          </PopoverPane>
        </Portal>
      )}
    </>
  );
}
