import * as React from "react";
import { cn } from "../cn";
import { ChartFrame } from "./internal/ChartFrame";
import {
  chartColor,
  clamp,
  finiteNumber,
  formatChartText,
  formatChartValue,
  resolveChartColor,
  resolveMax,
  safeValue,
} from "./chart-utils";
import type { ChartTone } from "./chart-utils";

const VIEWBOX_WIDTH = 640;
const MIN_HEIGHT = 140;
const MAX_HEIGHT = 480;
const PADDING = { left: 72, right: 20, top: 16, bottom: 30 };

export interface LineChartSeries {
  key: string;
  label: string;
  color?: string;
  tone?: ChartTone;
}

export interface LineChartPoint {
  label: string;
  values: Record<string, number | null | undefined>;
}

export type LineChartProps = Omit<
  React.ComponentProps<"div">,
  "color" | "children"
> & {
  data: LineChartPoint[];
  series: LineChartSeries[];
  formatValue?: (value: number) => React.ReactNode;
  formatAxisValue?: (value: number) => string | number;
  accessibilityLabel?: string;
  emptyLabel?: React.ReactNode;
  max?: number;
  height?: number;
  maxXLabels?: number;
  showLegend?: boolean;
};

function xLabelIndexes(count: number, maxLabels: number): number[] {
  if (count <= 0) return [];
  if (count <= maxLabels) {
    return Array.from({ length: count }, (_, index) => index);
  }
  const indexes = new Set<number>([0, count - 1]);
  const step = (count - 1) / (maxLabels - 1);
  for (let index = 1; index < maxLabels - 1; index += 1) {
    indexes.add(Math.round(index * step));
  }
  return [...indexes].sort((a, b) => a - b);
}

export function LineChart({
  data,
  series,
  formatValue,
  formatAxisValue,
  accessibilityLabel,
  emptyLabel,
  max,
  height = 260,
  maxXLabels = 6,
  showLegend = true,
  className,
  ...rest
}: LineChartProps) {
  const plotHeight = clamp(finiteNumber(height, 260), MIN_HEIGHT, MAX_HEIGHT);
  const innerWidth = VIEWBOX_WIDTH - PADDING.left - PADDING.right;
  const innerHeight = plotHeight - PADDING.top - PADDING.bottom;
  const finiteValues: number[] = [];
  for (const point of data) {
    for (const item of series) {
      const raw = point.values[item.key];
      if (typeof raw === "number" && Number.isFinite(raw)) {
        finiteValues.push(raw);
      }
    }
  }
  const maxValue = resolveMax(max, finiteValues);
  const hasData = data.length > 0 && series.length > 0 && finiteValues.length > 0;
  const xAt = (index: number) =>
    data.length === 1
      ? PADDING.left + innerWidth / 2
      : PADDING.left + (index / (data.length - 1)) * innerWidth;
  const yAt = (value: number) =>
    PADDING.top + innerHeight - (safeValue(value) / maxValue) * innerHeight;
  const ticks = Array.from({ length: 5 }, (_, index) => (maxValue * index) / 4);
  const axisFormat =
    formatAxisValue ?? ((value: number) => formatChartText(formatValue, value));
  const labelCount = Math.max(2, Math.floor(finiteNumber(maxXLabels, 6)));
  const labels = xLabelIndexes(data.length, labelCount);
  const showPoints = data.length <= 90;
  const lineSeries = series.map((item, seriesIndex) => {
    const runs: Array<
      Array<{
        index: number;
        label: string;
        value: number;
        x: number;
        y: number;
      }>
    > = [];
    let currentRun: (typeof runs)[number] = [];
    data.forEach((point, pointIndex) => {
      const raw = point.values[item.key];
      if (typeof raw !== "number" || !Number.isFinite(raw)) {
        if (currentRun.length > 0) {
          runs.push(currentRun);
          currentRun = [];
        }
        return;
      }
      currentRun.push({
        index: pointIndex,
        label: point.label,
        value: raw,
        x: xAt(pointIndex),
        y: yAt(raw),
      });
    });
    if (currentRun.length > 0) runs.push(currentRun);
    const points = runs.flat();
    const path = runs
      .flatMap((run) =>
        run.map(
          (point, pointIndex) =>
            `${pointIndex === 0 ? "M" : "L"} ${point.x} ${point.y}`,
        ),
      )
      .join(" ");
    const isolatedPoints = runs
      .filter((run) => run.length === 1)
      .map((run) => run[0]);
    return {
      item,
      seriesIndex,
      points,
      isolatedPoints,
      path,
      color: resolveChartColor(
        item.color,
        item.tone,
        chartColor(seriesIndex),
      ),
    };
  });
  const description =
    accessibilityLabel ??
    `${series.map((item) => item.label).join(", ")} across ${data.length} points`;
  const table = {
    columns: ["Date", ...series.map((item) => item.label)],
    rows: data.map((point) => ({
      header: point.label,
      cells: series.map((item) => {
        const raw = point.values[item.key];
        return typeof raw === "number" && Number.isFinite(raw)
          ? formatChartValue(formatValue, raw)
          : "—";
      }),
    })),
  };

  return (
    <ChartFrame
      hasData={hasData}
      description={description}
      table={table}
      exposeTable
      formatValue={formatValue}
      emptyLabel={emptyLabel}
      className={cn("ui-chart--line", className)}
      {...rest}
    >
      <div className="ui-chart__line-plot">
        <svg
          className="ui-chart__line-svg"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${plotHeight}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          {ticks.map((tick, index) => (
            <g key={index}>
              <line
                className="ui-chart__line-grid"
                x1={PADDING.left}
                x2={VIEWBOX_WIDTH - PADDING.right}
                y1={yAt(tick)}
                y2={yAt(tick)}
              />
              <text
                className="ui-chart__line-axis-label"
                x={PADDING.left - 8}
                y={yAt(tick)}
                textAnchor="end"
                dominantBaseline="middle"
              >
                {axisFormat(tick)}
              </text>
            </g>
          ))}
          {labels.map((index) => (
            <text
              key={index}
              className="ui-chart__line-axis-label"
              x={xAt(index)}
              y={plotHeight - 8}
              textAnchor="middle"
            >
              {data[index]?.label}
            </text>
          ))}
          {lineSeries.map(
            ({ item, points, isolatedPoints, path, color, seriesIndex }) => (
            <g
              key={item.key}
              style={
                {
                  "--ui-chart-color": color,
                  "--ui-chart-index": seriesIndex,
                } as React.CSSProperties
              }
            >
              {path ? (
                <path
                  className="ui-chart__line-path"
                  d={path}
                  fill="none"
                  stroke="var(--ui-chart-color)"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              ) : null}
              {(showPoints ? points : isolatedPoints).map((point) => (
                <circle
                  key={`${item.key}-${point.index}`}
                  className="ui-chart__line-dot"
                  cx={point.x}
                  cy={point.y}
                  r={2.25}
                  fill="var(--ui-chart-color)"
                >
                  <title>
                    {`${point.label} · ${item.label}: ${formatChartText(
                      formatValue,
                      point.value,
                    )}`}
                  </title>
                </circle>
              ))}
            </g>
            ),
          )}
        </svg>
      </div>
      {showLegend ? (
        <ul className="ui-chart__legend">
          {lineSeries.map(({ item, color }) => (
            <li className="ui-chart__legend-item" key={item.key}>
              <span
                className="ui-chart__swatch"
                aria-hidden="true"
                style={{ background: color }}
              />
              <span className="ui-chart__legend-label" title={item.label}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </ChartFrame>
  );
}
