"use client";

import * as React from "react";
import { cn } from "../cn";
import { spaceVar } from "./Box";
import type { Gap } from "./Box";

export type GridSpanValue = {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
};

export type GridSpan = number | GridSpanValue;

export type GridColumns = number | GridSpanValue;

export type GridProps = Omit<React.ComponentProps<"div">, "color"> & {
  columns?: GridColumns;
  gap?: Gap;
};

export type GridCellProps = Omit<React.ComponentProps<"div">, "color"> & {
  columnSpan?: GridSpan;
  rowSpan?: GridSpan;
};

type GridStyle = React.CSSProperties & {
  "--ui-grid-columns"?: number;
  "--ui-grid-columns-sm"?: number;
  "--ui-grid-columns-md"?: number;
  "--ui-grid-columns-lg"?: number;
};

type GridCellStyle = React.CSSProperties & {
  "--ui-grid-cell-column-span"?: number;
  "--ui-grid-cell-column-span-sm"?: number;
  "--ui-grid-cell-column-span-md"?: number;
  "--ui-grid-cell-column-span-lg"?: number;
  "--ui-grid-cell-row-span"?: number;
  "--ui-grid-cell-row-span-sm"?: number;
  "--ui-grid-cell-row-span-md"?: number;
  "--ui-grid-cell-row-span-lg"?: number;
};

type ResolvedGrid = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
};

const GridColumnsContext = React.createContext<ResolvedGrid>({
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
});

function count(value: number | undefined, fallback: number) {
  if (value == null || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.floor(value));
}

function resolveColumns(columns: GridColumns): ResolvedGrid {
  if (typeof columns === "number") {
    const value = count(columns, 1);
    return { xs: value, sm: value, md: value, lg: value };
  }

  const xs = count(columns.xs, 1);
  const sm = count(columns.sm, xs);
  const md = count(columns.md, sm);
  const lg = count(columns.lg, md);
  return { xs, sm, md, lg };
}

function resolveSpan(span: GridSpan | undefined, columns: ResolvedGrid) {
  const fallback = 1;
  const valueFor = (value: number | undefined, fallbackValue: number) =>
    value == null || !Number.isFinite(value)
      ? fallbackValue
      : Math.max(1, Math.floor(value));

  if (span === undefined) {
    return {
      xs: Math.min(fallback, columns.xs),
      sm: Math.min(fallback, columns.sm),
      md: Math.min(fallback, columns.md),
      lg: Math.min(fallback, columns.lg),
    };
  }

  if (typeof span === "number") {
    const value = valueFor(span, fallback);
    return {
      xs: Math.min(value, columns.xs),
      sm: Math.min(value, columns.sm),
      md: Math.min(value, columns.md),
      lg: Math.min(value, columns.lg),
    };
  }

  const xs = valueFor(span.xs, fallback);
  const sm = valueFor(span.sm, xs);
  const md = valueFor(span.md, sm);
  const lg = valueFor(span.lg, md);
  return {
    xs: Math.min(xs, columns.xs),
    sm: Math.min(sm, columns.sm),
    md: Math.min(md, columns.md),
    lg: Math.min(lg, columns.lg),
  };
}

export function Grid({
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
  gap = "4",
  className,
  style,
  children,
  ...rest
}: GridProps) {
  const resolved = resolveColumns(columns);
  const gridStyle: GridStyle = {
    "--ui-grid-columns": resolved.xs,
    "--ui-grid-columns-sm": resolved.sm,
    "--ui-grid-columns-md": resolved.md,
    "--ui-grid-columns-lg": resolved.lg,
    gap: spaceVar(gap, "4"),
    ...style,
  };

  const contextValue = React.useMemo(
    () => resolved,
    [resolved.xs, resolved.sm, resolved.md, resolved.lg],
  );

  return (
    <GridColumnsContext.Provider value={contextValue}>
      <div className={cn("ui-grid", className)} style={gridStyle} {...rest}>
        {children}
      </div>
    </GridColumnsContext.Provider>
  );
}

export function GridCell({
  columnSpan,
  rowSpan,
  className,
  style,
  children,
  ...rest
}: GridCellProps) {
  const columns = React.useContext(GridColumnsContext);
  const column = resolveSpan(columnSpan, columns);
  const row = resolveSpan(rowSpan, {
    xs: Number.POSITIVE_INFINITY,
    sm: Number.POSITIVE_INFINITY,
    md: Number.POSITIVE_INFINITY,
    lg: Number.POSITIVE_INFINITY,
  });

  const cellStyle: GridCellStyle = {
    "--ui-grid-cell-column-span": column.xs,
    "--ui-grid-cell-column-span-sm": column.sm,
    "--ui-grid-cell-column-span-md": column.md,
    "--ui-grid-cell-column-span-lg": column.lg,
    "--ui-grid-cell-row-span": row.xs,
    "--ui-grid-cell-row-span-sm": row.sm,
    "--ui-grid-cell-row-span-md": row.md,
    "--ui-grid-cell-row-span-lg": row.lg,
    ...style,
  };

  return (
    <div className={cn("ui-grid-cell", className)} style={cellStyle} {...rest}>
      {children}
    </div>
  );
}
