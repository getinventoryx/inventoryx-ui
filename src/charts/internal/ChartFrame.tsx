import * as React from "react";
import { cn } from "../../cn";
import { chartKey, describeChart, formatChartValue } from "../chart-utils";
import type { ChartDatum, ChartProps } from "../chart-utils";

export interface ChartTableData {
  columns: React.ReactNode[];
  rows: Array<{
    header: React.ReactNode;
    cells: React.ReactNode[];
  }>;
}

type ChartFrameProps = Omit<ChartProps, "data"> & {
  data?: ChartDatum[];
  hasData?: boolean;
  description?: string;
  table?: ChartTableData;
  exposeTable?: boolean;
  children: React.ReactNode;
};

export function ChartFrame({
  data,
  accessibilityLabel,
  emptyLabel = "No data",
  formatValue,
  className,
  children,
  hasData: hasDataProp,
  description,
  table,
  exposeTable = false,
  "aria-label": ariaLabel,
  ...rest
}: ChartFrameProps) {
  const label =
    accessibilityLabel ??
    ariaLabel ??
    description ??
    describeChart(undefined, data ?? [], formatValue);
  const hasData = hasDataProp ?? (data !== undefined && data.length > 0);

  return (
    <div
      {...rest}
      role={hasData && !exposeTable ? "img" : undefined}
      aria-label={hasData && !exposeTable ? label : undefined}
      className={cn("ui-chart", className)}
    >
      {hasData ? children : <div className="ui-chart__empty">{emptyLabel}</div>}
      {hasData ? (
        <div
          className="ui-visually-hidden"
          aria-hidden={exposeTable ? undefined : "true"}
        >
          <table>
            <caption>{label}</caption>
            {table ? (
              <>
                <thead>
                  <tr>
                    {table.columns.map((column, index) => (
                      <th scope="col" key={index}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      <th scope="row">{row.header}</th>
                      {row.cells.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </>
            ) : (
              <>
                <thead>
                  <tr>
                    <th scope="col">Label</th>
                    <th scope="col">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {(data ?? []).map((datum, index) => (
                    <tr key={chartKey(datum.label, index)}>
                      <th scope="row">{datum.label}</th>
                      <td>{formatChartValue(formatValue, datum.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}
          </table>
        </div>
      ) : null}
    </div>
  );
}
