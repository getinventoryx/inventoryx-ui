"use client";

import * as React from "react";
import { cn } from "../cn";
import { EmptyState } from "../feedback/EmptyState";
import { Select } from "../forms/Select";
import type { IndexTableResourceName } from "./IndexTable";

export type ResourceItemData = {
  id: string;
  media?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  shortcutActions?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  accessibilityLabel?: string;
  className?: string;
};

export type ResourceItemProps = Omit<
  React.ComponentProps<"li">,
  "children" | "title" | "color"
> &
  ResourceItemData & {
    className?: string;
  };

export function ResourceItem({
  id,
  media,
  title,
  subtitle,
  shortcutActions,
  actions,
  children,
  accessibilityLabel,
  className,
  ...rest
}: ResourceItemProps) {
  return (
    <li
      {...rest}
      data-resource-id={id}
      aria-label={accessibilityLabel}
      className={cn("ui-resource-item", className)}
    >
      {media != null && (
        <div className="ui-resource-item__media">{media}</div>
      )}
      <div className="ui-resource-item__content">
        <div className="ui-resource-item__title-row">
          <div className="ui-resource-item__title">{title}</div>
          {actions != null && (
            <div className="ui-resource-item__actions">{actions}</div>
          )}
        </div>
        {subtitle != null && (
          <div className="ui-resource-item__subtitle">{subtitle}</div>
        )}
        {children != null && (
          <div className="ui-resource-item__children">{children}</div>
        )}
      </div>
      {shortcutActions != null && (
        <div className="ui-resource-item__shortcut-actions">
          {shortcutActions}
        </div>
      )}
    </li>
  );
}

export type ResourceListSortOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type ResourceListProps<T> = Omit<
  React.ComponentProps<"div">,
  "children"
> & {
  items: T[];
  renderItem: (item: T) => ResourceItemData;
  totalItemsCount?: number;
  resourceName?: IndexTableResourceName;
  loading?: boolean;
  emptyState?: React.ReactNode;
  emptySearchState?: React.ReactNode;
  filtered?: boolean;
  filterControl?: React.ReactNode;
  sortOptions?: ResourceListSortOption[];
  sortValue?: string;
  onSortChange?: (value: string) => void;
  sortAccessibilityLabel?: string;
  alternateTool?: React.ReactNode;
  headerContent?: React.ReactNode;
  pagination?: React.ReactNode;
};

const DEFAULT_RESOURCE_NAME: IndexTableResourceName = {
  singular: "item",
  plural: "items",
};

export function ResourceList<T>({
  items,
  renderItem,
  totalItemsCount,
  resourceName = DEFAULT_RESOURCE_NAME,
  loading = false,
  emptyState,
  emptySearchState,
  filtered = false,
  filterControl,
  sortOptions,
  sortValue,
  onSortChange,
  sortAccessibilityLabel = "Sort by",
  alternateTool,
  headerContent,
  pagination,
  className,
  ...rest
}: ResourceListProps<T>) {
  const renderedItems = React.useMemo(
    () => items.map((item) => renderItem(item)),
    [items, renderItem],
  );
  const itemKeys = React.useMemo(() => {
    const seen = new Map<string, number>();
    return renderedItems.map((item) => {
      const occurrence = (seen.get(item.id) ?? 0) + 1;
      seen.set(item.id, occurrence);
      return occurrence === 1 ? item.id : `${item.id}::${occurrence}`;
    });
  }, [renderedItems]);

  const showHeader =
    headerContent != null ||
    Boolean(sortOptions?.length) ||
    alternateTool != null ||
    totalItemsCount != null;
  const showSort = Boolean(sortOptions && sortOptions.length > 0);

  return (
    <div
      {...rest}
      className={cn(
        "ui-resource-list",
        !loading && renderedItems.length === 0 && "ui-resource-list--empty",
        className,
      )}
      aria-busy={loading || undefined}
    >
      {showHeader && (
        <div className="ui-resource-list__header">
          {headerContent != null && (
            <div className="ui-resource-list__header-content">
              {headerContent}
            </div>
          )}
          {totalItemsCount != null && (
            <span className="ui-resource-list__count" aria-live="polite">
              {totalItemsCount}{" "}
              {totalItemsCount === 1
                ? resourceName.singular
                : resourceName.plural}
            </span>
          )}
          {alternateTool != null && (
            <div className="ui-resource-list__alternate">{alternateTool}</div>
          )}
          {showSort && (
            <div className="ui-resource-list__sort">
              <Select
                label={sortAccessibilityLabel}
                labelHidden
                size="slim"
                options={sortOptions ?? []}
                value={sortValue ?? sortOptions?.[0]?.value ?? ""}
                disabled={!onSortChange}
                onChange={(value) => onSortChange?.(value)}
              />
            </div>
          )}
        </div>
      )}

      {filterControl != null && (
        <div className="ui-resource-list__filter">{filterControl}</div>
      )}

      {loading ? (
        <>
          <span className="ui-visually-hidden" role="status">
            Loading {resourceName.plural}
          </span>
          <ul className="ui-resource-list__items" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <li
                key={index}
                className="ui-resource-item ui-resource-item--skeleton"
              >
                <span className="ui-resource-list__skeleton ui-resource-list__skeleton--media" />
                <span className="ui-resource-item__content">
                  <span className="ui-resource-list__skeleton ui-resource-list__skeleton--title" />
                  <span className="ui-resource-list__skeleton ui-resource-list__skeleton--subtitle" />
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : renderedItems.length === 0 ? (
        <div className="ui-resource-list__empty">
          {filtered
            ? (emptySearchState ?? (
                <EmptyState
                  headingAs="h3"
                  title={`No ${resourceName.plural} match this view`}
                />
              ))
            : (emptyState ?? (
                <EmptyState
                  headingAs="h3"
                  title={`No ${resourceName.plural} yet`}
                />
              ))}
        </div>
      ) : (
        <ul className="ui-resource-list__items">
          {renderedItems.map((data, index) => (
            <ResourceItem key={itemKeys[index]} {...data} />
          ))}
        </ul>
      )}

      {pagination != null && (
        <div className="ui-resource-list__pagination">{pagination}</div>
      )}
    </div>
  );
}
