import * as React from "react";
import { cn } from "../cn";
import { spaceVar } from "./Box";
import type { Gap } from "./Box";

export type InlineGridColumns =
  | number
  | { xs?: number; sm?: number; md?: number; lg?: number };

export type InlineGridProps = Omit<React.ComponentProps<"div">, "color"> & {
  columns?: InlineGridColumns;
  gap?: Gap;
};

type GridStyle = React.CSSProperties & {
  "--ui-grid-columns"?: number;
  "--ui-grid-columns-sm"?: number;
  "--ui-grid-columns-md"?: number;
  "--ui-grid-columns-lg"?: number;
};

function count(value: number | undefined, fallback: number) {
  if (value == null || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.floor(value));
}

function resolveColumns(columns: InlineGridColumns) {
  if (typeof columns === "number") {
    const lg = count(columns, 2);
    return {
      base: 1,
      sm: Math.min(2, lg),
      md: lg,
      lg,
    };
  }

  const base = count(columns.xs, 2);
  const sm = count(columns.sm, base);
  const md = count(columns.md, sm);
  const lg = count(columns.lg, md);
  return { base, sm, md, lg };
}

export function InlineGrid({
  columns = 2,
  gap = "4",
  className,
  style,
  children,
  ...rest
}: InlineGridProps) {
  const resolved = resolveColumns(columns);
  const gridStyle: GridStyle = {
    "--ui-grid-columns": resolved.base,
    "--ui-grid-columns-sm": resolved.sm,
    "--ui-grid-columns-md": resolved.md,
    "--ui-grid-columns-lg": resolved.lg,
    gap: spaceVar(gap, "4"),
    ...style,
  };

  return (
    <div
      className={cn("ui-inline-grid", className)}
      style={gridStyle}
      {...rest}
    >
      {children}
    </div>
  );
}
