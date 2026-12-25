import * as React from "react";
import { cn } from "../cn";

export type SpinnerSize = "small" | "large";

export type SpinnerProps = Omit<React.ComponentProps<"span">, "color"> & {
  size?: SpinnerSize;
  accessibilityLabel?: string;
  announce?: boolean;
  className?: string;
};

const SIZES = new Set<SpinnerSize>(["small", "large"]);

export function Spinner({
  size = "small",
  accessibilityLabel,
  announce = true,
  className,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...rest
}: SpinnerProps) {
  const resolvedSize = SIZES.has(size) ? size : "small";
  const label = accessibilityLabel ?? ariaLabel;
  const isAnnounced = announce && ariaHidden !== true;

  return (
    <span
      {...rest}
      role={isAnnounced ? "status" : undefined}
      aria-label={isAnnounced ? label : undefined}
      aria-hidden={isAnnounced ? undefined : true}
      className={cn("ui-spinner", `ui-spinner--${resolvedSize}`, className)}
    >
      <span className="ui-spinner__circle" aria-hidden="true" />
      {isAnnounced && label == null && (
        <span className="ui-visually-hidden">Loading</span>
      )}
    </span>
  );
}
