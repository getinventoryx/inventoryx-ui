import * as React from "react";
import { cn } from "../cn";

export type ProgressBarSize = "micro" | "small" | "medium" | "large";
export type ProgressBarTone =
  | "primary"
  | "solid"
  | "success"
  | "critical"
  | "danger";
export type ProgressBarTrack = "default" | "primary";

export type ProgressBarProps = Omit<React.ComponentProps<"div">, "color" | "children"> & {
  progress?: number;
  size?: ProgressBarSize;
  tone?: ProgressBarTone;
  track?: ProgressBarTrack;
  animated?: boolean;
  accessibilityLabel?: string;
  className?: string;
};

const SIZES = new Set<ProgressBarSize>([
  "micro",
  "small",
  "medium",
  "large",
]);
const TRACKS = new Set<ProgressBarTrack>(["default", "primary"]);

const TONES = new Set<ProgressBarTone>([
  "primary",
  "solid",
  "success",
  "critical",
  "danger",
]);

function clampProgress(value: number | undefined): number | undefined {
  if (value == null || Number.isNaN(value)) return undefined;
  return Math.min(100, Math.max(0, value));
}

export function ProgressBar({
  progress,
  size = "medium",
  tone = "primary",
  track = "default",
  animated = false,
  accessibilityLabel,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: ProgressBarProps) {
  const clamped = clampProgress(progress);
  const resolvedSize = SIZES.has(size) ? size : "medium";
  const resolvedTone = TONES.has(tone) ? tone : "primary";
  const resolvedTrack = TRACKS.has(track) ? track : "default";
  const isDeterminate = clamped != null;
  const rounded = isDeterminate ? Math.round(clamped) : undefined;

  return (
    <div
      {...rest}
      role="progressbar"
      aria-label={accessibilityLabel ?? ariaLabel ?? (ariaLabelledBy ? undefined : "Progress")}
      aria-labelledby={ariaLabelledBy}
      aria-valuemin={isDeterminate ? 0 : undefined}
      aria-valuemax={isDeterminate ? 100 : undefined}
      aria-valuenow={isDeterminate ? rounded : undefined}
      aria-valuetext={isDeterminate ? `${rounded}%` : undefined}
      aria-busy={isDeterminate ? undefined : true}
      className={cn(
        "ui-progress-bar",
        `ui-progress-bar--${resolvedSize}`,
        `ui-progress-bar--${resolvedTone}`,
        `ui-progress-bar--track-${resolvedTrack}`,
        animated && "ui-progress-bar--animated",
        !isDeterminate && "ui-progress-bar--indeterminate",
        className,
      )}
    >
      <span
        className="ui-progress-bar__fill"
        style={isDeterminate ? { width: `${clamped}%` } : undefined}
      />
    </div>
  );
}
