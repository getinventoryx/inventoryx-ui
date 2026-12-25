import type * as React from "react";

export type ChartTone =
  | "primary"
  | "success"
  | "warning"
  | "critical"
  | "attention"
  | "new"
  | "info"
  | "neutral";

export interface ChartDatum {
  label: string;
  value: number;
  tone?: ChartTone | (string & {});
  color?: string;
  hint?: React.ReactNode;
}

export type ChartProps = Omit<
  React.ComponentProps<"div">,
  "color" | "children"
> & {
  data: ChartDatum[];
  accessibilityLabel?: string;
  emptyLabel?: React.ReactNode;
  formatValue?: (value: number) => React.ReactNode;
};

const CHART_TONES: Record<ChartTone, string> = {
  primary: "var(--color-primary)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  critical: "var(--color-critical)",
  attention: "var(--color-attention)",
  new: "var(--color-new)",
  info: "var(--color-info)",
  neutral: "var(--color-border-strong)",
};

const TONE_ALIASES: Record<string, ChartTone> = {
  brand: "primary",
  danger: "critical",
  error: "critical",
  muted: "neutral",
};

const CHART_PALETTE = [
  "var(--color-primary)",
  "var(--color-warning)",
  "var(--color-critical)",
  "var(--color-success)",
  "var(--color-info)",
  "var(--color-border-strong)",
];

export interface ChartEntry extends ChartDatum {
  key: string;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function finiteNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function safeValue(value: unknown): number {
  const numeric = finiteNumber(value, 0);
  return numeric > 0 ? numeric : 0;
}

export function resolveMax(max: number | undefined, values: unknown[]): number {
  const provided = finiteNumber(max, Number.NaN);
  if (Number.isFinite(provided) && provided > 0) return provided;
  const dataMax = values.reduce<number>(
    (acc, value) => Math.max(acc, safeValue(value)),
    0,
  );
  return dataMax > 0 ? dataMax : 1;
}

export function percentOf(value: number, max: number): number {
  if (!(max > 0)) return 0;
  return clamp((safeValue(value) / max) * 100, 0, 100);
}

export function visiblePercentOf(value: number, max: number): number {
  const percent = percentOf(value, max);
  return percent > 0 ? Math.max(1, percent) : 0;
}

export function chartColor(index: number): string {
  return CHART_PALETTE[index % CHART_PALETTE.length];
}

export function resolveChartColor(
  color: string | undefined,
  tone: string | undefined,
  fallback: string,
): string {
  const trimmed = typeof color === "string" ? color.trim() : "";
  const isHex = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(trimmed);
  if (trimmed && !isHex) return trimmed;

  if (typeof tone === "string" && tone.trim()) {
    const key = tone.trim().toLowerCase();
    const resolved = Object.hasOwn(TONE_ALIASES, key)
      ? TONE_ALIASES[key]
      : Object.hasOwn(CHART_TONES, key)
        ? (key as ChartTone)
        : undefined;
    if (resolved) return CHART_TONES[resolved];
  }

  return fallback;
}

export function chartKey(label: string, index: number): string {
  return `${index}:${label}`;
}

export function chartEntries(data: ChartDatum[]): ChartEntry[] {
  return data.map((datum, index) => ({
    ...datum,
    key: chartKey(datum.label, index),
    value: safeValue(datum.value),
  }));
}

export function describeChart(
  accessibilityLabel: string | undefined,
  entries: ReadonlyArray<{ label: string; value: number }>,
  formatValue?: (value: number) => React.ReactNode,
): string {
  if (accessibilityLabel) return accessibilityLabel;
  if (entries.length === 0) return "No data";
  return entries
    .map(
      (entry) => `${entry.label}: ${describeValue(entry.value, formatValue)}`,
    )
    .join(", ");
}

function describeValue(
  value: number,
  formatValue: ((value: number) => React.ReactNode) | undefined,
): string {
  return formatChartText(formatValue, value);
}

export function formatChartValue(
  formatValue: ((value: number) => React.ReactNode) | undefined,
  value: number,
): React.ReactNode {
  const safe = safeValue(value);
  return formatValue ? formatValue(safe) : safe;
}

export function safeTotalLabel(
  values: number[],
  total: number,
): number | string {
  if (Number.isFinite(total)) return total;
  const max = values.reduce((acc, value) => Math.max(acc, value), 0);
  return `≥ ${max.toExponential(0)}`;
}

export function chartPercentages(values: number[], total: number): number[] {
  if (!(total > 0) || values.length === 0) return values.map(() => 0);

  const raw = values.map((value) => (safeValue(value) / total) * 100);
  const whole = raw.map((value) => Math.floor(value));
  let remainder = 100 - whole.reduce((sum, value) => sum + value, 0);

  if (remainder > 0) {
    const order = raw
      .map((value, index) => ({ index, fraction: value - whole[index] }))
      .sort((a, b) => b.fraction - a.fraction || a.index - b.index);
    for (let step = 0; step < remainder; step += 1) {
      whole[order[step % order.length].index] += 1;
    }
  } else if (remainder < 0) {
    const order = raw
      .map((value, index) => ({ index, fraction: value - whole[index] }))
      .sort((a, b) => a.fraction - b.fraction || a.index - b.index);
    for (let step = 0; step < -remainder; step += 1) {
      const target = order[step % order.length].index;
      if (whole[target] > 0) whole[target] -= 1;
      else remainder += 1;
    }
  }

  return whole;
}

export function formatChartText(
  formatValue: ((value: number) => React.ReactNode) | undefined,
  value: number,
): string {
  const formatted = formatChartValue(formatValue, value);
  if (typeof formatted === "string" || typeof formatted === "number") {
    return `${formatted}`;
  }
  return `${safeValue(value)}`;
}
