import * as React from "react";
import { cn } from "../cn";
import { ChartFrame } from "./internal/ChartFrame";
import {
  chartEntries,
  formatChartValue,
  resolveChartColor,
  resolveMax,
  visiblePercentOf,
} from "./chart-utils";
import type { ChartProps } from "./chart-utils";

export type BarChartProps = ChartProps & {
  max?: number;
};

export function BarChart({
  data,
  max,
  formatValue,
  accessibilityLabel,
  emptyLabel,
  className,
  ...rest
}: BarChartProps) {
  const entries = chartEntries(data);
  const maxValue = resolveMax(
    max,
    entries.map((entry) => entry.value),
  );

  return (
    <ChartFrame
      data={entries}
      accessibilityLabel={accessibilityLabel}
      emptyLabel={emptyLabel}
      formatValue={formatValue}
      className={cn("ui-chart--bars", className)}
      {...rest}
    >
      {entries.map((entry, index) => {
        const width = visiblePercentOf(entry.value, maxValue);
        return (
          <div className="ui-chart__row" key={entry.key}>
            <div className="ui-chart__row-head">
              <span className="ui-chart__row-label" title={entry.label}>
                {entry.label}
              </span>
              <span className="ui-chart__row-value">
                {formatChartValue(formatValue, entry.value)}
              </span>
            </div>
            <div className="ui-chart__track">
              <span
                className="ui-chart__fill"
                style={
                  {
                    "--ui-chart-value": `${width}%`,
                    "--ui-chart-color": resolveChartColor(
                      entry.color,
                      entry.tone,
                      "var(--color-primary)",
                    ),
                    "--ui-chart-index": index,
                  } as React.CSSProperties
                }
              />
            </div>
            {entry.hint != null ? (
              <span className="ui-chart__hint">{entry.hint}</span>
            ) : null}
          </div>
        );
      })}
    </ChartFrame>
  );
}
