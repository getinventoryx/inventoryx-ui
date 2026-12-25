"use client";

import * as React from "react";
import { cn } from "../cn";
import { ProgressBar } from "../feedback/ProgressBar";

export type UsageMeterTone =
  | "default"
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "critical"
  | "attention"
  | "new";

export type UsageMeterProps = Omit<
  React.ComponentProps<"div">,
  "color" | "children"
> & {
  percent: number;
  label: React.ReactNode;
  valueLabel?: React.ReactNode;
  hint?: React.ReactNode;
  tone?: UsageMeterTone | "auto";
};

function autoTone(percent: number): UsageMeterTone {
  if (percent >= 100) return "critical";
  if (percent >= 80) return "warning";
  return "primary";
}

function clampPercent(percent: number): number {
  if (!Number.isFinite(percent)) return 0;
  return Math.max(0, Math.min(100, percent));
}

export function UsageMeter({
  percent,
  label,
  valueLabel,
  hint,
  tone = "auto",
  className,
  ...rest
}: UsageMeterProps) {
  const clamped = clampPercent(percent);
  const resolvedTone = tone === "auto" ? autoTone(clamped) : tone;
  const barTone =
    resolvedTone === "success"
      ? "success"
      : resolvedTone === "critical"
        ? "critical"
        : "primary";
  const labelId = React.useId();
  const valueId = React.useId();

  return (
    <div
      className={cn(
        "ui-usage-meter",
        `ui-usage-meter--tone-${resolvedTone}`,
        className,
      )}
      {...rest}
    >
      <div className="ui-usage-meter__header">
        <span id={labelId} className="ui-usage-meter__label">
          {label}
        </span>
        <span id={valueId} className="ui-usage-meter__value">
          {valueLabel ?? `${Math.round(clamped)}%`}
        </span>
      </div>
      <ProgressBar
        progress={clamped}
        size="small"
        tone={barTone}
        aria-labelledby={`${labelId} ${valueId}`}
      />
      {hint != null ? <p className="ui-usage-meter__hint">{hint}</p> : null}
    </div>
  );
}
