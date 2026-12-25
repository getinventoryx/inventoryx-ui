"use client";

import * as React from "react";
import { cn } from "../cn";
import { Button } from "../actions/Button";
import { Tag } from "../forms/Tag";
import { Select } from "../forms/Select";
import { TextField } from "../forms/TextField";

export type FilterBarSelect = {
  key: string;
  label: React.ReactNode;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
  labelHidden?: boolean;
};

export type FilterBarActiveFilter = {
  key: string;
  label: React.ReactNode;
  onRemove: () => void;
};

export type FilterBarSearch = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: React.ReactNode;
};

export type FilterBarProps = Omit<React.ComponentProps<"div">, "color"> & {
  search?: FilterBarSearch;
  filters?: FilterBarSelect[];
  activeFilters?: FilterBarActiveFilter[];
  onClearAll?: () => void;
  actions?: React.ReactNode;
  children?: React.ReactNode;
};

export function FilterBar({
  search,
  filters = [],
  activeFilters = [],
  onClearAll,
  actions,
  children,
  className,
  ...rest
}: FilterBarProps) {
  const activeLabelId = React.useId();

  return (
    <div className={cn("ui-filter-bar", className)} {...rest}>
      <div className="ui-filter-bar__row">
        {search ? (
          <div className="ui-filter-bar__search">
            <TextField
              label={search.label ?? "Search"}
              labelHidden={search.label == null}
              type="search"
              size="slim"
              placeholder={search.placeholder ?? "Search…"}
              value={search.value}
              onChange={search.onChange}
              clearButton="while-editing"
            />
          </div>
        ) : null}

        {filters.length > 0 ? (
          <div className="ui-filter-bar__filters">
            {filters.map((filter) => (
              <div key={filter.key} className="ui-filter-bar__filter">
                <Select
                  label={filter.label}
                  labelHidden={filter.labelHidden ?? false}
                  size="slim"
                  options={filter.options}
                  value={filter.value}
                  onChange={filter.onChange}
                />
              </div>
            ))}
          </div>
        ) : null}

        {actions != null ? (
          <div className="ui-filter-bar__actions">{actions}</div>
        ) : null}
      </div>

      {children != null ? (
        <div className="ui-filter-bar__children">{children}</div>
      ) : null}

      {activeFilters.length > 0 ? (
        <div className="ui-filter-bar__active">
          <span className="ui-filter-bar__active-label" id={activeLabelId}>
            Active
          </span>
          <div
            className="ui-filter-bar__active-list"
            role="group"
            aria-labelledby={activeLabelId}
          >
            {activeFilters.map((filter, index) => (
              <Tag
                key={`${filter.key}-${index}`}
                size="slim"
                onRemove={filter.onRemove}
              >
                {filter.label}
              </Tag>
            ))}
          </div>
          {onClearAll ? (
            <Button
              variant="plain"
              size="slim"
              onClick={onClearAll}
              aria-label="Clear all filters"
            >
              Clear all
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
