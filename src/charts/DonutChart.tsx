import * as React from "react";
import { cn } from "../cn";
import { ChartFrame } from "./internal/ChartFrame";
import {
  chartColor,
  chartEntries,
  chartPercentages,
  clamp,
  finiteNumber,
  formatChartValue,
  resolveChartColor,
  safeTotalLabel,
} from "./chart-utils";
import type { ChartProps } from "./chart-utils";

const VIEWBOX = 100;
const MIN_SIZE = 64;
const MAX_SIZE = 480;

export type DonutChartProps = ChartProps & {
  centerValue?: React.ReactNode;
  centerLabel?: React.ReactNode;
  size?: number;
  thickness?: number;
};

export function DonutChart({
  data,
  formatValue,
  centerValue,
  centerLabel,
  size = 168,
  thickness = 12,
  accessibilityLabel,
  emptyLabel,
  className,
  ...rest
}: DonutChartProps) {
  const entries = chartEntries(data);
  const values = entries.map((entry) => entry.value);

  const largest = values.reduce((acc, value) => Math.max(acc, value), 0);
  const weights = largest > 0 ? values.map((value) => value / largest) : values;
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const rawTotal = values.reduce((sum, value) => sum + value, 0);
  const hasData = totalWeight > 0;

  const stroke = clamp(finiteNumber(thickness, 12), 1, 49);
  const diameter = clamp(finiteNumber(size, 168), MIN_SIZE, MAX_SIZE);
  const radius = (VIEWBOX - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentages = chartPercentages(weights, totalWeight);

  let start = 0;
  const arcs = entries.map((_entry, index) => {
    const weight = weights[index];
    const length = hasData ? (weight / totalWeight) * circumference : 0;
    const dash = Math.max(0, Math.min(length, circumference - start));
    const arc = { start, dash };
    start = Math.min(circumference, start + length);
    return arc;
  });

  return (
    <ChartFrame
      data={entries}
      accessibilityLabel={accessibilityLabel}
      emptyLabel={emptyLabel}
      formatValue={formatValue}
      className={cn("ui-chart--donut", className)}
      {...rest}
    >
      <div className="ui-chart__visual" style={{ maxWidth: `${diameter}px` }}>
        <div className="ui-chart__ring">
          <svg
            className="ui-chart__ring-svg"
            viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
            aria-hidden="true"
            focusable="false"
          >
            <circle
              className="ui-chart__donut-track"
              cx={VIEWBOX / 2}
              cy={VIEWBOX / 2}
              r={radius}
              fill="none"
              strokeWidth={stroke}
            />
            {hasData
              ? entries.map((entry, index) => (
                  <circle
                    key={entry.key}
                    className="ui-chart__donut-segment"
                    cx={VIEWBOX / 2}
                    cy={VIEWBOX / 2}
                    r={radius}
                    fill="none"
                    stroke={resolveChartColor(
                      entry.color,
                      entry.tone,
                      chartColor(index),
                    )}
                    strokeWidth={stroke}
                    strokeLinecap="butt"
                    strokeDasharray={`${arcs[index].dash} ${circumference}`}
                    strokeDashoffset={-arcs[index].start}
                    style={
                      {
                        "--ui-chart-index": index,
                      } as React.CSSProperties
                    }
                  />
                ))
              : null}
          </svg>
        </div>
        <div className="ui-chart__center" aria-hidden="true">
          <span className="ui-chart__center-value">
            {centerValue ?? safeTotalLabel(values, rawTotal)}
          </span>
          {centerLabel != null ? (
            <span className="ui-chart__center-label">{centerLabel}</span>
          ) : null}
        </div>
      </div>

      <ul className="ui-chart__legend">
        {entries.map((entry, index) => (
          <li className="ui-chart__legend-item" key={entry.key}>
            <span
              className="ui-chart__swatch"
              aria-hidden="true"
              style={{
                background: resolveChartColor(
                  entry.color,
                  entry.tone,
                  chartColor(index),
                ),
              }}
            />
            <span className="ui-chart__legend-label" title={entry.label}>
              {entry.label}
            </span>
            <span className="ui-chart__legend-value">
              {formatChartValue(formatValue, entry.value)}
            </span>
            <span className="ui-chart__legend-percent">
              {percentages[index]}%
            </span>
          </li>
        ))}
      </ul>
    </ChartFrame>
  );
}
