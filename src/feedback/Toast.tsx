"use client";

import * as React from "react";
import { cn } from "../cn";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  InfoIcon,
  WarningIcon,
  XIcon,
} from "../foundations/Icons";

export type ToastTone = "success" | "critical" | "info" | "warning";

export type ToastProps = Omit<React.ComponentProps<"div">, "content" | "title" | "color"> & {
  tone?: ToastTone;
  content: React.ReactNode;
  action?: React.ReactNode;
  onDismiss?: () => void;
  duration?: number;
  className?: string;
};

export type ToastPlacement =
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"
  | "top-center";

const TONES = new Set<ToastTone>(["success", "critical", "info", "warning"]);
const PLACEMENTS = new Set<ToastPlacement>([
  "bottom-left",
  "bottom-center",
  "bottom-right",
  "top-center",
]);

const EXIT_DURATION = 180;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Toast({
  tone = "info",
  content,
  action,
  onDismiss,
  duration,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  role,
  "aria-live": ariaLive,
  "aria-atomic": ariaAtomic,
  ...rest
}: ToastProps) {
  const resolvedTone = TONES.has(tone) ? tone : "info";
  const isUrgent = resolvedTone === "critical";
  const timeout =
    duration == null ? 5000 : Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const canDismiss = onDismiss != null;

  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const paused = hovered || focused;

  const onDismissRef = React.useRef(onDismiss);
  const remainingRef = React.useRef(timeout);
  const timerRef = React.useRef<number | null>(null);
  const exitTimerRef = React.useRef<number | null>(null);
  const leavingRef = React.useRef(false);

  React.useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  React.useEffect(() => {
    remainingRef.current = timeout;
  }, [timeout, canDismiss]);

  const beginExit = React.useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    const delay = prefersReducedMotion() ? 0 : EXIT_DURATION;
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      onDismissRef.current?.();
    }, delay);
  }, []);

  React.useEffect(() => {
    if (!canDismiss || timeout <= 0 || paused || leaving) return;
    const startedAt = Date.now();
    const remaining = Math.max(0, remainingRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      beginExit();
    }, remaining);

    return () => {
      window.clearTimeout(timerRef.current ?? undefined);
      timerRef.current = null;
      remainingRef.current = Math.max(0, remaining - (Date.now() - startedAt));
    };
  }, [beginExit, canDismiss, timeout, paused, leaving]);

  React.useEffect(
    () => () => {
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      if (exitTimerRef.current != null) window.clearTimeout(exitTimerRef.current);
    },
    [],
  );

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event);
    if (!leavingRef.current) setHovered(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    setHovered(false);
  };

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    onFocus?.(event);
    if (!leavingRef.current) setFocused(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    onBlur?.(event);
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocused(false);
    }
  };

  const defaultIcon =
    resolvedTone === "success" ? (
      <CheckCircleIcon size={20} />
    ) : resolvedTone === "critical" ? (
      <AlertCircleIcon size={20} />
    ) : resolvedTone === "warning" ? (
      <WarningIcon size={20} />
    ) : (
      <InfoIcon size={20} />
    );

  return (
    <div
      {...rest}
      role={role ?? (isUrgent ? "alert" : "status")}
      aria-live={ariaLive ?? (isUrgent ? "assertive" : "polite")}
      aria-atomic={ariaAtomic ?? true}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        "ui-toast",
        `ui-toast--${resolvedTone}`,
        leaving && "ui-toast--leaving",
        className,
      )}
    >
      <span className="ui-toast__icon" aria-hidden="true">
        {defaultIcon}
      </span>
      <div className="ui-toast__content">{content}</div>
      {(action != null || onDismiss) && (
        <div className="ui-toast__actions">
          {action}
          {onDismiss && (
            <button
              type="button"
              className="ui-toast__dismiss"
              aria-label="Dismiss notification"
              disabled={leaving}
              onClick={beginExit}
            >
              <XIcon size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export type ToastStackProps = React.ComponentProps<"div"> & {
  placement?: ToastPlacement;
  children?: React.ReactNode;
  className?: string;
};

export function ToastStack({
  placement = "bottom-left",
  children,
  className,
  ...rest
}: ToastStackProps) {
  const resolvedPlacement = PLACEMENTS.has(placement) ? placement : "bottom-left";

  return (
    <div
      {...rest}
      role="region"
      aria-label="Notifications"
      className={cn(
        "ui-toast-stack",
        `ui-toast-stack--${resolvedPlacement}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
