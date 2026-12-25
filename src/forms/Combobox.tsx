"use client";

import * as React from "react";
import { cn } from "../cn";
import { Portal } from "../foundations/Portal";
import { Tag } from "./Tag";
import {
  FieldFooter,
  FieldLabel,
  FieldShell,
  describedBy,
  hasContent,
  useFieldIds,
} from "./internal/field";
import {
  ListboxPanel,
  useAnchoredPanel,
  useListbox,
  type ListboxOption,
  type ListboxRenderState,
} from "./internal/listbox";

export interface ComboboxOption extends ListboxOption {
  label: string;
}

export interface ComboboxProps {
  label: React.ReactNode;
  labelHidden?: boolean;
  labelAction?: React.ReactNode;
  options: ComboboxOption[];
  selected: string[];
  onSelect: (selected: string[]) => void;
  inputValue?: string;
  onInputChange?: (value: string) => void;
  allowMultiple?: boolean;
  loading?: boolean;
  error?: React.ReactNode;
  helpText?: React.ReactNode;
  placeholder?: string;
  emptyState?: React.ReactNode;

  renderOption?: (
    option: ComboboxOption,
    state: ListboxRenderState,
  ) => React.ReactNode;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function Combobox({
  label,
  labelHidden = false,
  labelAction,
  options,
  selected,
  onSelect,
  inputValue,
  onInputChange,
  allowMultiple = false,
  loading = false,
  error,
  helpText,
  placeholder,
  emptyState,
  renderOption,
  disabled = false,
  id,
  className,
}: ComboboxProps) {
  const { fieldId, helpId, errorId } = useFieldIds(id);
  const listId = `${fieldId}-listbox`;

  const containerRef = React.useRef<HTMLDivElement>(null);
  const shellRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const listbox = useListbox({
    idPrefix: fieldId,
    options,
    selected,
    onSelect,
    allowMultiple,
    query: inputValue,
    onQueryChange: onInputChange,
    singleSelectQuery: "label",
    inputRef,
    containerRefs: [containerRef, panelRef],
  });

  const panelStyle = useAnchoredPanel(listbox.open, shellRef);

  React.useEffect(() => {
    if (disabled) listbox.setOpen(false);
  }, [disabled, listbox.setOpen]);

  const selectedOptions = selected.map((value) => {
    const match = options.find((option) => option.value === value);
    return { value, label: match?.label ?? value };
  });

  const remove = (value: string) => {
    onSelect(selected.filter((item) => item !== value));
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      loading &&
      (event.key === "Enter" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Home" ||
        event.key === "End")
    ) {
      event.preventDefault();
      return;
    }

    if (
      allowMultiple &&
      event.key === "Backspace" &&
      listbox.query === "" &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      selected.length > 0
    ) {
      event.preventDefault();
      remove(selected[selected.length - 1]!);
      return;
    }
    listbox.handleKeyDown(event);
  };

  const showError = hasContent(error);
  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [!showError && hasContent(helpText), helpId],
  ]);

  return (
    <div
      ref={containerRef}
      className={cn("ui-field", "ui-combobox", className)}
    >
      <FieldLabel
        fieldId={fieldId}
        label={label}
        labelHidden={labelHidden}
        labelAction={labelAction}
      />

      {allowMultiple && selectedOptions.length > 0 ? (
        <div className="ui-combobox__chips">
          {selectedOptions.map((option) => (
            <Tag
              key={option.value}
              size="slim"
              onRemove={disabled ? undefined : () => remove(option.value)}
              disabled={disabled}
            >
              {option.label}
            </Tag>
          ))}
        </div>
      ) : null}

      <FieldShell
        ref={shellRef}
        disabled={disabled}
        invalid={showError}
        focused={listbox.open}
      >
        <input
          ref={inputRef}
          id={fieldId}
          type="text"
          role="combobox"
          className="ui-field__input"
          value={listbox.query}
          placeholder={placeholder}
          disabled={disabled}
          aria-expanded={listbox.open}
          aria-controls={listbox.open ? listId : undefined}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-activedescendant={
            loading ? undefined : listbox.activeDescendant
          }
          aria-invalid={showError ? true : undefined}
          aria-describedby={ariaDescribedBy}
          onChange={(event) => {
            listbox.setQuery(event.currentTarget.value);
            listbox.setOpen(true);
          }}
          onFocus={() => listbox.setOpen(true)}
          onKeyDown={handleKeyDown}
        />
      </FieldShell>

      <Portal>
        {listbox.open ? (
          <ListboxPanel
            panelRef={panelRef}
            id={listId}
            labelledBy={hasContent(label) ? `${fieldId}-label` : undefined}
            style={panelStyle}
            options={listbox.visibleOptions}
            selected={selected}
            activeIndex={listbox.safeIndex}
            getOptionId={listbox.getOptionId}
            onSelect={listbox.selectOption}
            onActive={listbox.setActiveIndex}
            loading={loading}
            emptyState={emptyState ?? "No results"}
            allowMultiple={allowMultiple}
            renderOption={
              renderOption
                ? (option, state) =>
                    renderOption(option as ComboboxOption, state)
                : undefined
            }
          />
        ) : null}
      </Portal>

      <FieldFooter
        error={error}
        helpText={helpText}
        helpId={helpId}
        errorId={errorId}
      />
    </div>
  );
}
