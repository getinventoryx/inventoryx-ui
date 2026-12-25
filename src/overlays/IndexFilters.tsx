"use client";

import * as React from "react";
import { cn } from "../cn";
import { Button } from "../actions/Button";
import { TextField } from "../forms/TextField";
import { Tabs } from "../navigation/Tabs";
import { ActionList } from "./ActionList";
import { Popover } from "./Popover";
import {
  FilterIcon,
  LayoutIcon,
  SortAscendingIcon,
} from "../foundations/Icons";

export type IndexFiltersMode = "DEFAULT" | "FILTERING" | "EDITING_COLUMNS";

export type IndexFiltersSortOption = {
  label: React.ReactNode;
  value: string;
  directionLabel?: string;
  disabled?: boolean;
};

export type IndexFiltersAction = {
  content?: React.ReactNode;
  onAction: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export type IndexFiltersView = {
  id: string;
  content: React.ReactNode;
  accessibilityLabel?: string;
};

export type IndexFiltersProps = {
  mode: IndexFiltersMode;
  setMode: (mode: IndexFiltersMode) => void;
  sortOptions?: IndexFiltersSortOption[];
  sortSelected?: string[];
  onSort?: (value: string[]) => void;
  primaryAction?: IndexFiltersAction;
  cancelAction?: IndexFiltersAction;
  onAddFilterClick?: () => void;
  queryValue?: string;
  onQueryChange?: (
    value: string,
    event?: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;

  children?: React.ReactNode;

  editingColumns?: React.ReactNode;

  views?: IndexFiltersView[];
  selectedView?: string;
  onSelectView?: (id: string) => void;
  queryPlaceholder?: string;
  disabled?: boolean;
  queryDisabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
};

function renderAction(
  action: IndexFiltersAction | undefined,
  fallback: string,
  variant: "primary" | "secondary",
  disabled = false,
  onRun?: () => void,
): React.ReactNode {
  if (!action) return null;
  return (
    <Button
      variant={variant}
      size="slim"
      disabled={disabled || action.disabled}
      loading={action.loading}
      onClick={() => {
        action.onAction();
        onRun?.();
      }}
    >
      {action.content ?? fallback}
    </Button>
  );
}

export function IndexFilters({
  mode,
  setMode,
  sortOptions = [],
  sortSelected = [],
  onSort,
  primaryAction,
  cancelAction,
  onAddFilterClick,
  queryValue,
  onQueryChange,
  children,
  editingColumns,
  views,
  selectedView,
  onSelectView,
  queryPlaceholder = "Search",
  disabled = false,
  queryDisabled = false,
  accessibilityLabel = "Index filters",
  className,
}: IndexFiltersProps) {
  const [sortOpen, setSortOpen] = React.useState(false);
  const isQueryControlled = queryValue !== undefined;
  const [internalQuery, setInternalQuery] = React.useState(queryValue ?? "");
  const lastControlledQuery = React.useRef(queryValue);
  if (queryValue !== undefined) lastControlledQuery.current = queryValue;
  const wasQueryControlled = React.useRef(isQueryControlled);

  React.useEffect(() => {
    if (wasQueryControlled.current && !isQueryControlled) {
      setInternalQuery(lastControlledQuery.current ?? "");
    }
    wasQueryControlled.current = isQueryControlled;
  }, [isQueryControlled]);

  const currentQuery = isQueryControlled ? queryValue : internalQuery;
  const updateQuery = (
    value: string,
    event?: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (!isQueryControlled) setInternalQuery(value);
    onQueryChange?.(value, event);
  };

  const editing = mode === "FILTERING" || mode === "EDITING_COLUMNS";

  const handleCancel = () => setMode("DEFAULT");

  return (
    <div
      className={cn("ui-index-filters", className)}
      role="region"
      aria-label={accessibilityLabel}
      data-mode={mode}
    >
      {views && views.length > 0 && selectedView && onSelectView && (
        <Tabs
          tabs={views}
          selected={selectedView}
          onSelect={onSelectView}
          accessibilityLabel="Saved views"
          className="ui-index-filters__views"
        />
      )}

      <div className="ui-index-filters__toolbar">
        <div className="ui-index-filters__query">
          <TextField
            label="Search"
            labelHidden
            type="search"
            size="slim"
            value={currentQuery}
            placeholder={queryPlaceholder}
            disabled={disabled || queryDisabled}
            clearButton="while-editing"
            onChange={(value, event) => updateQuery(value, event)}
          />
        </div>

        <div className="ui-index-filters__actions">
          {onAddFilterClick && (
            <Button
              variant="tertiary"
              size="slim"
              leadingIcon={<FilterIcon size={16} />}
              disabled={disabled}
              onClick={onAddFilterClick}
            >
              Filter
            </Button>
          )}

          {sortOptions.length > 0 && (
            <Popover
              active={sortOpen}
              onClose={() => setSortOpen(false)}
              preferredPosition="below"
              preferredAlignment="end"
              hasPopup="menu"
              autoFocus
              activator={
                <Button
                  variant="tertiary"
                  size="slim"
                  leadingIcon={<SortAscendingIcon size={16} />}
                  disclosure
                  disabled={disabled || !onSort}
                  onClick={() => setSortOpen((open) => !open)}
                >
                  Sort
                </Button>
              }
            >
              <ActionList
                items={sortOptions.map((option) => ({
                  id: option.value,
                  content: option.label,
                  helpText: option.directionLabel,
                  disabled: option.disabled,
                  selected: sortSelected.includes(option.value),
                  onAction: () => onSort?.([option.value]),
                }))}
                accessibilityLabel="Sort by"
                onAction={() => setSortOpen(false)}
              />
            </Popover>
          )}

          {editingColumns && (
            <Button
              variant="tertiary"
              size="slim"
              leadingIcon={<LayoutIcon size={16} />}
              pressed={mode === "EDITING_COLUMNS"}
              disabled={disabled}
              onClick={() =>
                setMode(
                  mode === "EDITING_COLUMNS" ? "DEFAULT" : "EDITING_COLUMNS",
                )
              }
            >
              Edit columns
            </Button>
          )}

          {editing && (
            <div className="ui-index-filters__edit-actions">
              {cancelAction ? (
                renderAction(cancelAction, "Cancel", "secondary", disabled, handleCancel)
              ) : (
                <Button
                  variant="secondary"
                  size="slim"
                  disabled={disabled}
                  onClick={() => setMode("DEFAULT")}
                >
                  Cancel
                </Button>
              )}
              {renderAction(primaryAction, "Apply", "primary", disabled)}
            </div>
          )}
        </div>
      </div>

      {mode === "FILTERING" && children && (
        <div className="ui-index-filters__panel" role="group" aria-label="Filters">
          {children}
        </div>
      )}

      {mode === "EDITING_COLUMNS" && editingColumns && (
        <div
          className="ui-index-filters__panel"
          role="group"
          aria-label="Edit columns"
        >
          {editingColumns}
        </div>
      )}
    </div>
  );
}
