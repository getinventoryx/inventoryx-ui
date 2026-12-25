"use client";

import * as React from "react";
import { cn } from "../cn";
import { EmptyState } from "../feedback/EmptyState";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  SortAscendingIcon,
} from "../foundations/Icons";

export type DataTableAlign = "start" | "center" | "end";
export type DataTableDensity = "compact" | "comfortable" | "spacious";
export type DataTableHideBelow = "compact" | "sidebar";

export type DataTableColumn<T> = {
  key: string;
  header: React.ReactNode;
  align?: DataTableAlign;
  className?: string;
  cellClassName?: string;
  hideBelow?: DataTableHideBelow;
  sortable?: boolean;
  width?: string;
  minWidth?: string;
  render?: (row: T) => React.ReactNode;
};

export type DataTableSort = {
  column: string;
  direction: "ascending" | "descending";
};

export type DataTableProps<T> = Omit<React.ComponentProps<"div">, "children"> & {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  caption?: string;
  emptyState?: React.ReactNode;
  loading?: boolean;
  sort?: DataTableSort;
  onSortChange?: (sort: DataTableSort) => void;
  renderSubRow?: (row: T, index: number) => React.ReactNode;
  canExpand?: (row: T) => boolean;
  expandedRows?: string[];
  onExpandedChange?: (ids: string[]) => void;
  footer?: React.ReactNode;
  density?: DataTableDensity;
  embedded?: boolean;
  bordered?: boolean;
  pagination?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
};

const DEFAULT_COLUMN_MIN_WIDTH = "8rem";

function columnMinWidth(column: {
  width?: string;
  minWidth?: string;
}): string {
  if (column.minWidth) return column.minWidth;
  if (column.width && !column.width.trim().endsWith("%")) return column.width;
  return DEFAULT_COLUMN_MIN_WIDTH;
}

function headerText(node: React.ReactNode): string | undefined {
  return typeof node === "string" || typeof node === "number"
    ? String(node)
    : undefined;
}

function hideBelowClass(
  hideBelow: DataTableHideBelow | undefined,
): string | undefined {
  if (hideBelow === "compact") {
    return "ui-data-table__cell--hide-compact";
  }
  if (hideBelow === "sidebar") {
    return "ui-data-table__cell--hide-sidebar";
  }
  return undefined;
}

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  caption,
  emptyState,
  loading = false,
  sort,
  onSortChange,
  renderSubRow,
  canExpand,
  expandedRows,
  onExpandedChange,
  footer,
  density = "comfortable",
  embedded = false,
  bordered = false,
  pagination,
  ref,
  className,
  ...rest
}: DataTableProps<T>) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => expandedRows ?? [],
  );
  const currentExpanded = expandedRows ?? internalExpanded;
  const expandedSet = React.useMemo(
    () => new Set(currentExpanded),
    [currentExpanded],
  );
  const accessibleName = caption ?? "Data table";
  const expandable = typeof renderSubRow === "function";
  const toggleExpanded = (id: string) => {
    const next = expandedSet.has(id)
      ? currentExpanded.filter((value) => value !== id)
      : [...currentExpanded, id];
    if (expandedRows === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };
  const columnCount = Math.max(1, columns.length);

  const seenIds = new Map<string, number>();
  const rowEntries = rows.map((row, index) => {
    const id = getRowId(row);
    const occurrence = (seenIds.get(id) ?? 0) + 1;
    seenIds.set(id, occurrence);
    return {
      row,
      id,
      index,
      key: occurrence === 1 ? id : `${id}::${occurrence}`,
    };
  });

  return (
    <div
      {...rest}
      className={cn(
        "ui-data-table",
        `ui-data-table--density-${density}`,
        embedded && "ui-data-table--embedded",
        bordered && "ui-data-table--bordered",
        rowEntries.length === 0 && "ui-data-table--empty",
        className,
      )}
    >
      <div
        ref={ref}
        role="region"
        tabIndex={0}
        aria-label={accessibleName}
        aria-busy={loading || undefined}
        className="ui-data-table__scroll"
      >
        <table className="ui-data-table__table">
          <caption className="ui-visually-hidden">{accessibleName}</caption>
          <thead
            className={cn(
              "ui-data-table__head",
              embedded && "ui-visually-hidden",
            )}
          >
            <tr>
              {columns.map((column, columnIndex) => {
                const isSorted = sort?.column === column.key;
                const sortable = Boolean(column.sortable && onSortChange);
                const nextDirection: DataTableSort["direction"] =
                  isSorted && sort?.direction === "ascending" ? "descending" : "ascending";
                const label = headerText(column.header);
                const sortLabel = `Sort${label ? ` by ${label}` : ""} ${
                  nextDirection === "ascending" ? "ascending" : "descending"
                }`;

                return (
                  <th
                    key={`${column.key}:${columnIndex}`}
                    scope="col"
                    aria-sort={
                      isSorted
                        ? sort?.direction === "ascending"
                          ? "ascending"
                          : "descending"
                        : sortable
                          ? "none"
                          : undefined
                    }
                    style={{
                      width: column.width,
                      minWidth: columnMinWidth(column),
                    }}
                    className={cn(
                      "ui-data-table__th",
                      column.align &&
                        `ui-data-table__cell--${column.align}`,
                      isSorted && "ui-data-table__th--sorted",
                      sortable && "ui-data-table__th--sortable",
                      hideBelowClass(
                        expandable && columnIndex === 0
                          ? undefined
                          : column.hideBelow,
                      ),
                      column.className,
                    )}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className="ui-data-table__sort"
                        aria-label={sortLabel}
                        onClick={() =>
                          onSortChange?.({
                            column: column.key,
                            direction: nextDirection,
                          })
                        }
                      >
                        <span className="ui-data-table__sort-label">
                          {column.header}
                        </span>
                        <span
                          className="ui-data-table__sort-icon"
                          aria-hidden="true"
                        >
                          {isSorted ? (
                            sort?.direction === "descending" ? (
                              <ChevronDownIcon size={16} />
                            ) : (
                              <ChevronUpIcon size={16} />
                            )
                          ) : (
                            <SortAscendingIcon size={16} />
                          )}
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="ui-data-table__body">
            {rowEntries.length === 0 ? (
              <tr>
                <td
                  colSpan={columnCount}
                  className="ui-data-table__status"
                >
                  {emptyState ?? <EmptyState headingAs="h3" title="No results" />}
                </td>
              </tr>
            ) : (
              rowEntries.map(({ row, id, index, key }) => {
                const expandableRow = canExpand ? canExpand(row) : true;
                const isExpanded =
                  expandable && expandableRow && expandedSet.has(id);
                const expandedPanelId = `${baseId}-${key.replace(
                  /[^a-zA-Z0-9_-]/g,
                  "-",
                )}-expanded`;

                return (
                  <React.Fragment key={key}>
                    <tr
                      className={cn(
                        "ui-data-table__row",
                        isExpanded && "ui-data-table__row--expanded",
                      )}
                    >
                      {columns.map((column, columnIndex) => {
                        const content = column.render
                          ? column.render(row)
                          : ((row as Record<string, unknown>)[
                              column.key
                            ] as React.ReactNode);

                        return (
                          <td
                            key={`${column.key}:${columnIndex}`}
                            style={{
                              width: column.width,
                              minWidth: columnMinWidth(column),
                            }}
                            className={cn(
                              "ui-data-table__cell",
                              column.align &&
                                `ui-data-table__cell--${column.align}`,
                              hideBelowClass(
                                expandable && columnIndex === 0
                                  ? undefined
                                  : column.hideBelow,
                              ),
                              column.cellClassName,
                            )}
                          >
                            {expandable && columnIndex === 0 ? (
                              <div className="ui-data-table__cell-with-disclosure">
                                {expandableRow ? (
                                  <button
                                    type="button"
                                    className="ui-data-table__disclosure"
                                    aria-expanded={isExpanded}
                                    aria-controls={
                                      isExpanded ? expandedPanelId : undefined
                                    }
                                    aria-label={`${
                                      isExpanded ? "Collapse" : "Expand"
                                    } row ${index + 1}`}
                                    onClick={() => toggleExpanded(id)}
                                  >
                                    <ChevronRightIcon size={16} />
                                  </button>
                                ) : (
                                  <span
                                    className="ui-data-table__disclosure-spacer"
                                    aria-hidden="true"
                                  />
                                )}
                                <div className="ui-data-table__cell-content">
                                  {content}
                                </div>
                              </div>
                            ) : (
                              content
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    {isExpanded && renderSubRow && (
                      <tr className="ui-data-table__row ui-data-table__row--detail">
                        <td
                          id={expandedPanelId}
                          colSpan={columnCount}
                          className="ui-data-table__expanded-cell"
                        >
                          {renderSubRow(row, index)}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
          {footer != null && (
            <tfoot className="ui-data-table__foot">
              <tr>
                <td
                  colSpan={columnCount}
                  className="ui-data-table__footer-cell"
                >
                  {footer}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {pagination != null && (
        <div className="ui-data-table__pagination">{pagination}</div>
      )}
    </div>
  );
}
