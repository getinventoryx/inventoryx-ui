import * as React from "react";
import { cn } from "../cn";
import { Text } from "../typography/Text";

export type StatTone =
  | "default"
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "critical"
  | "attention"
  | "new";

export type StatAppearance = "rail" | "tinted" | "accent";

export type StatTrendDirection = "positive" | "negative" | "neutral";

export type StatProps = Omit<
  React.ComponentProps<"div">,
  "color" | "children"
> & {
  label: React.ReactNode;
  value: React.ReactNode;
  trend?: React.ReactNode;
  trendDirection?: StatTrendDirection;
  hint?: React.ReactNode;
  tone?: StatTone;
  appearance?: StatAppearance;
};

const TREND_SR_LABEL: Record<StatTrendDirection, string> = {
  positive: "Positive trend:",
  negative: "Negative trend:",
  neutral: "Neutral trend:",
};

export function Stat({
  label,
  value,
  trend,
  trendDirection,
  hint,
  tone = "default",
  appearance = "rail",
  className,
  ...rest
}: StatProps) {
  return (
    <div
      className={cn(
        "ui-stat",
        `ui-stat--appearance-${appearance}`,
        `ui-stat--tone-${tone}`,
        className,
      )}
      {...rest}
    >
      {appearance === "rail" || appearance === "accent" ? (
        <span className="ui-stat__rail" aria-hidden="true" />
      ) : null}
      <Text as="p" variant="bodySm" tone="subdued" className="ui-stat__label">
        {label}
      </Text>
      <div className="ui-stat__value-row">
        <Text
          as="p"
          variant="headingLg"
          tone="strong"
          className="ui-stat__value"
        >
          {value}
        </Text>
        {trend != null ? (
          <Text
            as="span"
            variant="bodySm"
            className={cn(
              "ui-stat__trend",
              trendDirection && `ui-stat__trend--${trendDirection}`,
            )}
          >
            {trendDirection ? (
              <span className="ui-visually-hidden">
                {TREND_SR_LABEL[trendDirection]}{" "}
              </span>
            ) : null}
            {trend}
          </Text>
        ) : null}
      </div>
      {hint != null ? (
        <Text as="p" variant="bodySm" tone="subdued" className="ui-stat__hint">
          {hint}
        </Text>
      ) : null}
    </div>
  );
}

export type StatGridProps = Omit<React.ComponentProps<"div">, "color"> & {
  children: React.ReactNode;
};

export function StatGrid({ className, children, ...rest }: StatGridProps) {
  return (
    <div className={cn("ui-stat-grid", className)} {...rest}>
      {children}
    </div>
  );
}
