"use client";

import * as React from "react";
import { cn } from "../cn";
import { useClickOutside, useEscapeKey } from "../hooks";
import { ChevronDownIcon, FilterIcon, SearchIcon } from "../foundations/Icons";
import { TextField } from "./TextField";
import { Tag } from "./Tag";
import { FieldSpinner } from "./internal/field";

export interface FiltersFilter {
  key: string;
  label: React.ReactNode;

  filter: React.ReactNode;
  shortcut?: React.ReactNode;

  pinned?: boolean;
}

export interface FiltersAppliedFilter {
  key: string;
  label: React.ReactNode;
  onRemove: () => void;
}

export interface FiltersProps {
  queryValue?: string;
  onQueryChange?: (value: string) => void;
  filters: FiltersFilter[];
  appliedFilters: FiltersAppliedFilter[];
  onAddFilterClick?: (key: string) => void;
  onClearAll?: () => void;
  disabled?: boolean;
  queryFieldHidden?: boolean;

  filtersHidden?: boolean;

  pinnedFilters?: string[];
  queryPlaceholder?: string;
  loading?: boolean;
  additionalAction?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Filters({
  queryValue,
  onQueryChange,
  filters,
  appliedFilters,
  onAddFilterClick,
  onClearAll,
  disabled = false,
  queryFieldHidden = false,
  filtersHidden = false,
  pinnedFilters,
  queryPlaceholder = "Search",
  loading = false,
  additionalAction,
  children,
  className,
}: FiltersProps) {
  const [open, setOpen] = React.useState(false);
  const [activeKey, setActiveKey] = React.useState<string | null>(null);
  const panelId = React.useId();
  const addWrapRef = React.useRef<HTMLDivElement>(null);
  const addButtonRef = React.useRef<HTMLButtonElement>(null);
  const queryRef = React.useRef<HTMLInputElement>(null);

  const focusDefault = React.useCallback(() => {
    if (!queryFieldHidden) queryRef.current?.focus();
    else addButtonRef.current?.focus();
  }, [queryFieldHidden]);

  const close = React.useCallback(() => {
    setOpen(false);
    setActiveKey(null);
    focusDefault();
  }, [focusDefault]);

  useClickOutside(
    [addWrapRef],
    () => {
      setOpen(false);
      setActiveKey(null);
    },
    open,
  );
  useEscapeKey(() => close(), open);

  const activeFilter = filters.find((filter) => filter.key === activeKey);

  const pinnedKeys = React.useMemo(() => {
    const keys = new Set(pinnedFilters ?? []);
    filters.forEach((filter) => {
      if (filter.pinned) keys.add(filter.key);
    });
    return keys;
  }, [filters, pinnedFilters]);

  const pinned = filters.filter((filter) => pinnedKeys.has(filter.key));

  return (
    <div
      className={cn(
        "ui-filters",
        loading && "ui-filters--loading",
        className,
      )}
      aria-busy={loading || undefined}
    >
      {!queryFieldHidden ? (
        <div className="ui-filters__query">
          <TextField
            ref={queryRef}
            label="Search"
            labelHidden
            type="search"
            size="slim"
            placeholder={queryPlaceholder}
            prefix={<SearchIcon size={16} />}
            value={queryValue}
            onChange={(value) => onQueryChange?.(value)}
            disabled={disabled}
            clearButton="while-editing"
            onClearButtonClick={focusDefault}
            onKeyDown={(event) => {
              if (event.key === "Escape" && !event.defaultPrevented) {
                if (open) close();
                else focusDefault();
              }
            }}
          />
        </div>
      ) : null}

      <div className="ui-filters__bar">
        {loading ? (
          <FieldSpinner label="Loading filters" />
        ) : null}

        {!filtersHidden ? (
          <div className="ui-filters__add-wrap" ref={addWrapRef}>
            <button
              ref={addButtonRef}
              type="button"
              className="ui-filters__add"
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls={open ? panelId : undefined}
              disabled={disabled}
              onClick={() => {
                setOpen((next) => !next);
                setActiveKey(null);
              }}
            >
              <FilterIcon size={16} />
              <span>Add filter</span>
              <ChevronDownIcon size={16} />
            </button>

            {open ? (
              <div
                className="ui-filters__panel"
                id={panelId}
                role="dialog"
                aria-label="Add filter"
              >
                <ul className="ui-filters__filter-list">
                  {filters.map((filter) => (
                    <li key={filter.key}>
                      <button
                        type="button"
                        className={cn(
                          "ui-filters__filter-item",
                          activeKey === filter.key &&
                            "ui-filters__filter-item--active",
                        )}
                        aria-pressed={activeKey === filter.key}
                        disabled={disabled}
                        onClick={() => {
                          setActiveKey(filter.key);
                          onAddFilterClick?.(filter.key);
                        }}
                      >
                        <span>{filter.label}</span>
                        {filter.shortcut ? (
                          <kbd className="ui-filters__shortcut">
                            {filter.shortcut}
                          </kbd>
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
                {activeFilter ? (
                  <div className="ui-filters__filter-body">
                    <p className="ui-filters__filter-heading">
                      {activeFilter.label}
                    </p>
                    {activeFilter.filter}
                  </div>
                ) : null}
                <div className="ui-filters__panel-footer">
                  <button
                    type="button"
                    className="ui-filters__done"
                    disabled={disabled}
                    onClick={close}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {pinned.length > 0 ? (
          <div className="ui-filters__pinned">
            {pinned.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className="ui-filters__pinned-filter"
                disabled={disabled}
                onClick={() => onAddFilterClick?.(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        ) : null}

        {additionalAction ? (
          <div className="ui-filters__additional">{additionalAction}</div>
        ) : null}

        <div className="ui-filters__applied">
          {appliedFilters.map((filter) => (
            <Tag
              key={filter.key}
              size="slim"
              onRemove={disabled ? undefined : filter.onRemove}
              disabled={disabled}
            >
              {filter.label}
            </Tag>
          ))}
        </div>

        {onClearAll && appliedFilters.length > 0 ? (
          <button
            type="button"
            className="ui-filters__clear"
            onClick={() => {
              onClearAll();
              focusDefault();
            }}
            disabled={disabled}
          >
            Clear all
          </button>
        ) : null}
      </div>

      {children ? <div className="ui-filters__children">{children}</div> : null}
    </div>
  );
}
