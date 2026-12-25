import * as React from "react";
import { cn } from "../cn";
import { ChartFrame } from "./internal/ChartFrame";
import {
  chartEntries,
  clamp,
  finiteNumber,
  formatChartValue,
  resolveChartColor,
  resolveMax,
  visiblePercentOf,
} from "./chart-utils";
import type { ChartProps } from "./chart-utils";

const MIN_HEIGHT = 48;
const MAX_HEIGHT = 480;
const GAP_RATIO = 0.3;
const GAP_MAX = 8;

export type ColumnChartProps = ChartProps & {
  max?: number;
  height?: number;
};

export function ColumnChart({
  data,
  max,
  formatValue,
  height = 160,
  accessibilityLabel,
  emptyLabel,
  className,
  style,
  ...rest
}: ColumnChartProps) {
  const entries = chartEntries(data);
  const maxValue = resolveMax(
    max,
    entries.map((entry) => entry.value),
  );
  const plotHeight = clamp(finiteNumber(height, 160), MIN_HEIGHT, MAX_HEIGHT);
  const cell = 100 / Math.max(1, entries.length);
  const gap = Math.min(cell * GAP_RATIO, GAP_MAX);
  const barWidth = ((cell - gap) / cell) * 100;

  return (
    <ChartFrame
      data={entries}
      accessibilityLabel={accessibilityLabel}
      emptyLabel={emptyLabel}
      formatValue={formatValue}
      className={cn("ui-chart--columns", className)}
      style={
        {
          "--ui-chart-count": entries.length,
          "--ui-chart-height": `${plotHeight}px`,
          "--ui-chart-bar-width": `${barWidth}%`,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      <div className="ui-chart__values">
        {entries.map((entry) => (
          <span className="ui-chart__value" key={entry.key}>
            {formatChartValue(formatValue, entry.value)}
          </span>
        ))}
      </div>
      <div className="ui-chart__plot">
        {entries.map((entry, index) => (
          <div className="ui-chart__cell" key={entry.key}>
            <div
              className="ui-chart__bar"
              style={
                {
                  "--ui-chart-value": `${visiblePercentOf(
                    entry.value,
                    maxValue,
                  )}%`,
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
        ))}
      </div>
      <div className="ui-chart__axis">
        {entries.map((entry) => (
          <span
            className="ui-chart__axis-label"
            key={entry.key}
            title={entry.label}
          >
            {entry.label}
          </span>
        ))}
      </div>
    </ChartFrame>
  );
}
