import * as React from "react";
import { cn } from "../cn";

export type BadgeTone =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "critical"
  | "attention"
  | "new"
  | "magic"
  | "primary"
  | "primary-strong"
  | "primary-solid"
  | "danger"
  | "danger-strong"
  | "new-strong"
  | "info-strong"
  | "success-strong"
  | "warning-strong"
  | "critical-strong"
  | "attention-strong"
  | "read-only"
  | "enabled"
  | "status-new"
  | "status-new-strong"
  | "status-dead"
  | "status-dead-strong"
  | "status-stuck"
  | "status-stuck-strong"
  | "status-slowing"
  | "status-slowing-strong"
  | "status-moving"
  | "status-moving-strong"
  | "status-fast-moving"
  | "status-fast-moving-strong"
  | "status-zero-stock"
  | "status-zero-stock-strong"
  | "status-oversold"
  | "status-oversold-strong";
export type BadgeSize = "small" | "medium" | "large";

const TONES = new Set<BadgeTone>([
  "default",
  "info",
  "success",
  "warning",
  "critical",
  "attention",
  "new",
  "magic",
  "primary",
  "primary-strong",
  "primary-solid",
  "danger",
  "danger-strong",
  "new-strong",
  "info-strong",
  "success-strong",
  "warning-strong",
  "critical-strong",
  "attention-strong",
  "read-only",
  "enabled",
  "status-new",
  "status-new-strong",
  "status-dead",
  "status-dead-strong",
  "status-stuck",
  "status-stuck-strong",
  "status-slowing",
  "status-slowing-strong",
  "status-moving",
  "status-moving-strong",
  "status-fast-moving",
  "status-fast-moving-strong",
  "status-zero-stock",
  "status-zero-stock-strong",
  "status-oversold",
  "status-oversold-strong",
]);

const SIZES = new Set<BadgeSize>(["small", "medium", "large"]);

export type BadgeProps = Omit<React.ComponentProps<"span">, "color"> & {
  tone?: BadgeTone;
  size?: BadgeSize;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function Badge({
  tone = "default",
  size = "medium",
  icon,
  children,
  className,
  ...rest
}: BadgeProps) {
  const resolvedTone = TONES.has(tone) ? tone : "default";
  const resolvedSize = SIZES.has(size) ? size : "medium";

  return (
    <span
      {...rest}
      data-tone={resolvedTone}
      className={cn(
        "ui-badge",
        `ui-badge--${resolvedTone}`,
        `ui-badge--size-${resolvedSize}`,
        className,
      )}
    >
      {icon != null && (
        <span className="ui-badge__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
