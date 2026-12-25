"use client";

import * as React from "react";
import { cn } from "../cn";
import { useLayer, usePresence } from "../hooks";
import { Portal } from "../foundations/Portal";

export type TooltipSide = "top" | "right" | "bottom" | "left";

export type TooltipProps = {

  content: React.ReactNode;
  children: React.ReactNode;

  side?: TooltipSide;

  hasUnderline?: boolean;

  delay?: number;

  focusDelay?: number;

  accessibilityLabel?: string;

  triggerClassName?: string;
};

export function Tooltip({
  content,
  children,
  side,
  hasUnderline = false,
  delay = 300,
  focusDelay,
  accessibilityLabel,
  triggerClassName,
}: TooltipProps) {
  const anchorRef = React.useRef<HTMLSpanElement>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovered = React.useRef(false);
  const focused = React.useRef(false);

  const suppressFocus = React.useRef(false);
  const [visible, setVisible] = React.useState(false);
  const [floatingEl, setFloatingEl] = React.useState<HTMLDivElement | null>(null);
  const presence = usePresence(visible, 120);
  const setFloatingRef = React.useCallback((node: HTMLDivElement | null) => {
    tooltipRef.current = node;
    setFloatingEl(node);
  }, []);
  const tooltipId = React.useId();

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const show = (wait: number) => {
    if (timer.current) clearTimeout(timer.current);
    if (wait <= 0) {
      setVisible(true);
      return;
    }
    timer.current = setTimeout(() => setVisible(true), wait);
  };

  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    setVisible(false);
  };

  useLayer({
    active: visible,
    refs: [anchorRef],
    onDismiss: () => hide(),
  });

  const useMostSpace = false;
  const requestedSide: TooltipSide = side ?? "top";
  const [position, setPosition] = React.useState<{
    top: number;
    left: number;
    side: TooltipSide;
    ready: boolean;
  }>({ top: 0, left: 0, side: requestedSide, ready: false });

  React.useLayoutEffect(() => {
    if (!presence.present) return;
    const anchor = anchorRef.current;
    const floating = floatingEl;
    if (!anchor || !floating) return;
    const gap = 8;
    const viewport = 8;

    const update = () => {
      const a = anchor.getBoundingClientRect();
      const f = floating.getBoundingClientRect();
      const spaceAbove = a.top;
      const spaceBelow = window.innerHeight - a.bottom;
      let next: TooltipSide = useMostSpace
        ? spaceAbove >= spaceBelow
          ? "top"
          : "bottom"
        : requestedSide;
      if (next === "top" && a.top - f.height - gap < viewport) next = "bottom";
      else if (next === "bottom" && a.bottom + f.height + gap > window.innerHeight - viewport) next = "top";
      else if (next === "left" && a.left - f.width - gap < viewport) next = "right";
      else if (next === "right" && a.right + f.width + gap > window.innerWidth - viewport) next = "left";

      let top: number;
      let left: number;
      if (next === "top") {
        top = a.top - f.height - gap;
        left = a.left + a.width / 2 - f.width / 2;
      } else if (next === "bottom") {
        top = a.bottom + gap;
        left = a.left + a.width / 2 - f.width / 2;
      } else if (next === "left") {
        top = a.top + a.height / 2 - f.height / 2;
        left = a.left - f.width - gap;
      } else {
        top = a.top + a.height / 2 - f.height / 2;
        left = a.right + gap;
      }

      const maxLeft = Math.max(viewport, window.innerWidth - f.width - viewport);
      const maxTop = Math.max(viewport, window.innerHeight - f.height - viewport);
      left = Math.min(Math.max(left, viewport), maxLeft);
      top = Math.min(Math.max(top, viewport), maxTop);
      setPosition({ top, left, side: next, ready: true });
    };

    update();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(anchor);
    observer?.observe(floating);
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [presence.present, requestedSide, useMostSpace, content, floatingEl]);

  const childProps =
    React.isValidElement(children) &&
    (children as React.ReactElement<{ disabled?: boolean }>).props;
  const disabledActivator =
    Boolean(childProps) && (childProps as { disabled?: boolean }).disabled === true;
  const plainTextTrigger =
    !React.isValidElement(children) || children.type === React.Fragment;
  const focusableWrapper = disabledActivator || plainTextTrigger;

  const describedChild =
    visible && React.isValidElement(children) && !focusableWrapper
      ? React.cloneElement(
          children as React.ReactElement<{ "aria-describedby"?: string }>,
          {

            "aria-describedby": [
              (children.props as { "aria-describedby"?: string })[
                "aria-describedby"
              ],
              tooltipId,
            ]
              .filter(Boolean)
              .join(" "),
          },
        )
      : children;

  return (
    <>
      <span
        ref={anchorRef}
        className={cn(
          "ui-tooltip__trigger",
          hasUnderline && "ui-tooltip__trigger--underline",
          triggerClassName,
        )}
        tabIndex={focusableWrapper ? 0 : undefined}
        aria-label={focusableWrapper ? accessibilityLabel : undefined}
        aria-describedby={visible && focusableWrapper ? tooltipId : undefined}
        onPointerDownCapture={(event) => {
          if (event.pointerType === "touch") {
            suppressFocus.current = false;
            setVisible((current) => !current);
          } else {
            suppressFocus.current = false;
          }
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "touch") return;
          hovered.current = true;
          show(delay);
        }}
        onPointerLeave={() => {
          hovered.current = false;
          if (!focused.current) hide();
        }}
        onFocus={() => {
          focused.current = true;
          if (suppressFocus.current) return;
          show(focusDelay ?? delay);
        }}
        onBlur={() => {
          focused.current = false;
          suppressFocus.current = false;
          if (!hovered.current) hide();
        }}
      >
        {describedChild}
      </span>
      {presence.present && (
        <Portal>
          <div
            ref={setFloatingRef}
            id={tooltipId}
            role="tooltip"
            data-state={presence.state}
            data-side={position.side}
            className="ui-tooltip"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              visibility: position.ready ? "visible" : "hidden",
            }}
          >
            {content}
          </div>
        </Portal>
      )}
    </>
  );
}
