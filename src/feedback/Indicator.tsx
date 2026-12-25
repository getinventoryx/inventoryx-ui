import * as React from "react";
import { cn } from "../cn";

export type IndicatorTone =
  | "default"
  | "success"
  | "warning"
  | "critical"
  | "danger"
  | "info";
export type IndicatorSize = "small" | "medium";

export type IndicatorProps = Omit<React.ComponentProps<"span">, "color"> & {
  tone?: IndicatorTone;
  size?: IndicatorSize;
  pulse?: boolean;
  accessibilityLabel?: string;
  className?: string;
};

const TONES = new Set<IndicatorTone>([
  "default",
  "success",
  "warning",
  "critical",
  "danger",
  "info",
]);
const SIZES = new Set<IndicatorSize>(["small", "medium"]);

export function Indicator({
  tone = "default",
  size = "small",
  pulse = false,
  accessibilityLabel,
  className,
  "aria-label": ariaLabel,
  ...rest
}: IndicatorProps) {
  const resolvedTone = TONES.has(tone) ? tone : "default";
  const resolvedSize = SIZES.has(size) ? size : "small";

  const label = accessibilityLabel ?? ariaLabel;

  return (
    <span
      {...rest}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "ui-indicator",
        `ui-indicator--${resolvedTone}`,
        `ui-indicator--${resolvedSize}`,
        pulse && "ui-indicator--pulse",
        className,
      )}
    />
  );
}
