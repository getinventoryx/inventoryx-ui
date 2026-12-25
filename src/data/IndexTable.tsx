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

export type IndexTableSortDirection = "ascending" | "descending";

export type IndexTableSort = {
  column: string;
  direction: IndexTableSortDirection;
};

export type IndexTableSortToggleLabels = {
  ascending?: string;
  descending?: string;
};

export type IndexTableHeading = {
  id: string;
  title: React.ReactNode;
  alignment?: "start" | "center" | "end";
  hidden?: boolean;
  sortable?: boolean;
  defaultSortDirection?: IndexTableSortDirection;
  sortToggleLabels?: IndexTableSortToggleLabels;
  minWidth?: string;
};

export type IndexTableRowItem = {
  id: string;
  cells: React.ReactNode[];
  disabled?: boolean;
  accessibilityLabel?: string;
  expanded?: boolean;
};

export type IndexTableRowData = React.ReactNode[] | IndexTableRowItem;

export type IndexTableResourceName = {
  singular: string;
  plural: string;
};

export type IndexTableProps = Omit<React.ComponentProps<"div">, "children"> & {
  headings: IndexTableHeading[];
  rows?: IndexTableRowData[];
  getRowId?: (row: IndexTableRowData, index: number) => string;
  sort?: IndexTableSort;
  defaultSortDirection?: IndexTableSortDirection;
  sortToggleLabels?: IndexTableSortToggleLabels;
  onSort?: (columnId: string, direction: IndexTableSortDirection) => void;
  loading?: boolean;
  emptyState?: React.ReactNode;
  resourceName?: IndexTableResourceName;
  condensed?: boolean;
  hasZebraStriping?: boolean;
  lastColumnSticky?: boolean;
  children?: React.ReactNode;
  pagination?: React.ReactNode;
  expandable?: boolean;
  renderSubRow?: (row: IndexTableRowData, index: number) => React.ReactNode;
  expandedRows?: string[];
  onExpandedChange?: (ids: string[]) => void;
};

type NormalizedRow = {
  id: string;
  key: string;
  cells: React.ReactNode[];
  disabled: boolean;
  accessibilityLabel?: string;
  expanded: boolean;
  source: IndexTableRowData;
};

const DEFAULT_RESOURCE_NAME: IndexTableResourceName = {
  singular: "item",
  plural: "items",
};

const DEFAULT_COLUMN_MIN_WIDTH = "8rem";

function headingLabelText(title: React.ReactNode): string | undefined {
  if (typeof title === "string" || typeof title === "number") {
    return String(title);
  }
  return undefined;
}

export function IndexTable({
  headings,
  rows,
  getRowId,
  sort,
  defaultSortDirection = "ascending",
  sortToggleLabels,
  onSort,
  loading = false,
  emptyState,
  resourceName = DEFAULT_RESOURCE_NAME,
  condensed = false,
  hasZebraStriping = false,
  lastColumnSticky = false,
  children,
  pagination,
  expandable = false,
  renderSubRow,
  expandedRows,
  onExpandedChange,
  className,
  ...rest
}: IndexTableProps) {
  const normalizedRows = React.useMemo<NormalizedRow[]>(() => {
    const seen = new Map<string, number>();
    return (rows ?? []).map((row, index) => {
      const id =
        getRowId?.(row, index) ??
        (Array.isArray(row) ? String(index) : row.id);

      const occurrence = (seen.get(id) ?? 0) + 1;
      seen.set(id, occurrence);
      const key = occurrence === 1 ? id : `${id}::${occurrence}`;
      if (Array.isArray(row)) {
        return {
          id,
          key,
          cells: row,
          disabled: false,
          expanded: false,
          source: row,
        };
      }
      return {
        id,
        key,
        cells: row.cells,
        disabled: row.disabled ?? false,
        accessibilityLabel: row.accessibilityLabel,
        expanded: row.expanded ?? false,
        source: row,
      };
    });
  }, [getRowId, rows]);

  const sortState = sort;

  const expandBaseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(() =>
    normalizedRows.filter((row) => row.expanded).map((row) => row.id),
  );
  const canExpand = expandable && typeof renderSubRow === "function";
  const expandedIds = expandedRows ?? internalExpanded;
  const expandedSet = React.useMemo(
    () => new Set(expandedIds),
    [expandedIds],
  );

  const toggleExpanded = (id: string) => {
    const next = expandedSet.has(id)
      ? expandedIds.filter((value) => value !== id)
      : [...expandedIds, id];
    if (expandedRows === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const subRowId = (fromId: string, index: number) =>
    `${expandBaseId}-${index}-${fromId.replace(
      /[^a-zA-Z0-9_-]/g,
      "-",
    )}-subrow`;

  const seededExpanded = React.useRef(internalExpanded.length > 0);
  React.useEffect(() => {
    if (expandedRows !== undefined || seededExpanded.current) return;
    const initial = normalizedRows
      .filter((row) => row.expanded)
      .map((row) => row.id);
    if (initial.length > 0) {
      seededExpanded.current = true;
      setInternalExpanded(initial);
    }
  }, [expandedRows, normalizedRows]);

  const columnCount = headings.length;
  const lastVisibleHeadingIndex = headings.reduce(
    (last, heading, index) => (heading.hidden ? last : index),
    -1,
  );
  const hasBody = Boolean(children) || normalizedRows.length > 0;
  const empty = !loading && !children && normalizedRows.length === 0;

  const handleSort = (heading: IndexTableHeading) => {
    if (!onSort) return;
    const nextDirection: IndexTableSortDirection =
      sortState?.column === heading.id
        ? sortState?.direction === "ascending"
          ? "descending"
          : "ascending"
        : (heading.defaultSortDirection ?? defaultSortDirection);
    onSort(heading.id, nextDirection);
  };

  const sortLabelFor = (heading: IndexTableHeading): string => {
    const isSorted = sortState?.column === heading.id;
    const nextDirection: IndexTableSortDirection = isSorted
      ? sortState?.direction === "ascending"
        ? "descending"
        : "ascending"
      : (heading.defaultSortDirection ?? defaultSortDirection);
    const labels = heading.sortToggleLabels ?? sortToggleLabels;
    const custom = labels?.[nextDirection];
    if (custom) return custom;
    const title = headingLabelText(heading.title);
    const target = title ? ` by ${title}` : "";
    return `Sort${target} ${nextDirection}`;
  };

  const isStickyLast = (
    cellIndex: number,
    cellCount: number,
    headingCount: number,
  ) => {
    if (!lastColumnSticky) return false;
    const target =
      headingCount > 0 ? lastVisibleHeadingIndex : cellCount - 1;
    return target >= 0 && cellIndex === target;
  };

  return (
    <div
      {...rest}
      className={cn(
        "ui-index-table",
        condensed && "ui-index-table--condensed",
        hasZebraStriping && "ui-index-table--zebra",
        lastColumnSticky && "ui-index-table--last-column-sticky",
        loading && "ui-index-table--loading",
        empty && "ui-index-table--empty",
        className,
      )}
    >
      <div
        className="ui-index-table__scroll"
        role="region"
        tabIndex={0}
        aria-label={resourceName.plural}
        aria-busy={loading || undefined}
      >
        <table className="ui-index-table__table">
          <caption className="ui-visually-hidden">{resourceName.plural}</caption>
          <thead className="ui-index-table__head">
            <tr>
              {headings.map((heading, headingIndex) => {
                const isSorted = sortState?.column === heading.id;
                const sortable = Boolean(
                  heading.sortable && onSort && !heading.hidden,
                );
                return (
                  <th
                    key={`${heading.id}:${headingIndex}`}
                    scope="col"
                    hidden={heading.hidden}
                    style={{
                      minWidth: heading.minWidth ?? DEFAULT_COLUMN_MIN_WIDTH,
                    }}
                    aria-sort={
                      heading.hidden
                        ? undefined
                        : isSorted && sortState
                          ? sortState.direction
                          : sortable
                            ? "none"
                            : undefined
                    }
                    className={cn(
                      "ui-index-table__th",
                      heading.alignment &&
                        `ui-index-table__cell--${heading.alignment}`,
                      isSorted && "ui-index-table__th--sorted",
                      sortable && "ui-index-table__th--sortable",
                      lastColumnSticky &&
                        !heading.hidden &&
                        headingIndex === lastVisibleHeadingIndex &&
                        "ui-index-table__th--sticky-last",
                    )}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className="ui-index-table__sort"
                        aria-label={sortLabelFor(heading)}
                        onClick={() => handleSort(heading)}
                      >
                        <span className="ui-index-table__sort-label">
                          {heading.title}
                        </span>
                        <span
                          className="ui-index-table__sort-icon"
                          aria-hidden="true"
                        >
                          {isSorted ? (
                            sortState?.direction === "descending" ? (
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
                      heading.title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="ui-index-table__body">
            {children ? (
              children
            ) : loading && normalizedRows.length === 0 ? (
              <tr>
                <td colSpan={columnCount} className="ui-index-table__status">
                  <span className="ui-index-table__spinner" aria-hidden="true" />
                  <span>Loading {resourceName.plural}…</span>
                </td>
              </tr>
            ) : empty ? (
              <tr>
                <td colSpan={columnCount} className="ui-index-table__status">
                  {emptyState ?? (
                    <EmptyState
                      headingAs="h3"
                      title={`No ${resourceName.plural} yet`}
                    />
                  )}
                </td>
              </tr>
            ) : (
              normalizedRows.map((row, rowIndex) => {
                const isExpanded = canExpand && expandedSet.has(row.id);
                const expandedSubRowId = subRowId(row.id, rowIndex);
                return (
                  <React.Fragment key={row.key}>
                    <tr
                      aria-disabled={row.disabled || undefined}
                      className={cn(
                        "ui-index-table__row",
                        row.disabled && "ui-index-table__row--disabled",
                        isExpanded && "ui-index-table__row--expanded",
                      )}
                    >
                      {row.cells.map((cell, cellIndex) => {
                        const heading = headings[cellIndex];
                        return (
                          <td
                            key={cellIndex}
                            hidden={heading?.hidden}
                            style={{
                              minWidth:
                                heading?.minWidth ?? DEFAULT_COLUMN_MIN_WIDTH,
                            }}
                            className={cn(
                              "ui-index-table__cell",
                              heading?.alignment &&
                                `ui-index-table__cell--${heading.alignment}`,
                              isStickyLast(
                                cellIndex,
                                row.cells.length,
                                headings.length,
                              ) && "ui-index-table__cell--sticky-last",
                            )}
                          >
                            {canExpand && cellIndex === 0 ? (
                              <div className="ui-index-table__cell-with-disclosure">
                                <button
                                  type="button"
                                  className="ui-index-table__disclosure"
                                  disabled={row.disabled}
                                  aria-expanded={isExpanded}
                                  aria-controls={
                                    isExpanded ? expandedSubRowId : undefined
                                  }
                                  aria-label={`${
                                    isExpanded ? "Collapse" : "Expand"
                                  } ${
                                    row.accessibilityLabel ??
                                    `${resourceName.singular} ${
                                      rowIndex + 1
                                    }`
                                  }`}
                                  onClick={() => toggleExpanded(row.id)}
                                >
                                  <ChevronRightIcon size={16} />
                                </button>
                                <div className="ui-index-table__cell-content">
                                  {cell}
                                </div>
                              </div>
                            ) : (
                              cell
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    {isExpanded && renderSubRow && (
                      <tr className="ui-index-table__subrow">
                        <td
                          id={expandedSubRowId}
                          colSpan={columnCount}
                          className="ui-index-table__subrow-cell"
                        >
                          {renderSubRow(row.source, rowIndex)}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>

        {loading && hasBody && (
          <div className="ui-index-table__loading-overlay">
            <span className="ui-index-table__spinner" aria-hidden="true" />
            <span className="ui-visually-hidden">
              Loading {resourceName.plural}
            </span>
          </div>
        )}
      </div>

      {pagination != null && (
        <div className="ui-index-table__pagination">{pagination}</div>
      )}
    </div>
  );
}

export type IndexTableRowProps = Omit<React.ComponentProps<"tr">, "id"> & {
  id?: string | number;
  disabled?: boolean;
  position?: number;
  children?: React.ReactNode;
};

export function IndexTableRow({
  id,
  disabled = false,
  position,
  className,
  children,
  ...rest
}: IndexTableRowProps) {
  return (
    <tr
      {...rest}
      id={id == null ? undefined : String(id)}
      aria-rowindex={position == null ? undefined : position + 2}
      aria-disabled={disabled || undefined}
      className={cn(
        "ui-index-table__row",
        disabled && "ui-index-table__row--disabled",
        className,
      )}
    >
      {children}
    </tr>
  );
}

export type IndexTableCellProps = React.ComponentProps<"td"> & {
  alignment?: "start" | "center" | "end";
  children?: React.ReactNode;
};

export function IndexTableCell({
  alignment,
  className,
  children,
  ...rest
}: IndexTableCellProps) {
  return (
    <td
      {...rest}
      className={cn(
        "ui-index-table__cell",
        alignment && `ui-index-table__cell--${alignment}`,
        className,
      )}
    >
      {children}
    </td>
  );
}
