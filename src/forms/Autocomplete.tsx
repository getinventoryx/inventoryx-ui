"use client";

import * as React from "react";
import { cn } from "../cn";
import { Portal } from "../foundations/Portal";
import { Tag } from "./Tag";
import {
  ListboxPanel,
  useAnchoredPanel,
  useListbox,
  type ListboxOption,
  type ListboxRenderState,
} from "./internal/listbox";

export interface AutocompleteOption extends ListboxOption {
  label: string;
}

export interface AutocompleteProps {
  options: AutocompleteOption[];
  selected: string[];
  onSelect: (selected: string[]) => void;

  textField: React.ReactNode;
  allowMultiple?: boolean;
  loading?: boolean;
  emptyState?: React.ReactNode;

  renderOption?: (
    option: AutocompleteOption,
    state: ListboxRenderState,
  ) => React.ReactNode;
  className?: string;
}

export function Autocomplete({
  options,
  selected,
  onSelect,
  textField,
  allowMultiple = false,
  loading = false,
  emptyState = "No results",
  renderOption,
  className,
}: AutocompleteProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const idPrefix = React.useId();
  const listbox = useListbox({
    idPrefix,
    options,
    selected,
    onSelect,
    allowMultiple,
    singleSelectQuery: "clear",
    containerRefs: [containerRef, panelRef],
  });

  const panelStyle = useAnchoredPanel(listbox.open, containerRef);

  const selectedOptions = selected.map((value) => {
    const match = options.find((option) => option.value === value);
    return { value, label: match?.label ?? value };
  });

  const listId = `${idPrefix}-listbox`;

  const textFieldProps = React.isValidElement(textField)
    ? (textField.props as {
        id?: string;
        onClearButtonClick?: () => void;
      })
    : undefined;
  const fieldId = textFieldProps?.id ?? undefined;

  const enhancedField = React.isValidElement(textField)
    ? React.cloneElement(
        textField as React.ReactElement<Record<string, unknown>>,
        {
          role: "combobox",
          "aria-expanded": listbox.open,
          "aria-controls": listbox.open ? listId : undefined,
          "aria-haspopup": "listbox",
          "aria-autocomplete": "list",
          "aria-activedescendant": loading
            ? undefined
            : listbox.activeDescendant,

          ...(typeof textField.type === "string"
            ? {}
            : {
                onClearButtonClick: () => {
                  textFieldProps?.onClearButtonClick?.();
                  listbox.setQuery("");
                },
              }),
        },
      )
    : textField;

  const focusField = () => {
    const node = containerRef.current?.querySelector<HTMLElement>(
      "input, textarea",
    );
    node?.focus();
  };

  const remove = (value: string) => {
    onSelect(selected.filter((item) => item !== value));
    focusField();
  };

  return (
    <div
      ref={containerRef}
      className={cn("ui-autocomplete", className)}
      onFocus={(event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
          listbox.setQuery(target.value);
          listbox.setOpen(true);
        }
      }}
      onInput={(event) => {
        const target = event.target as HTMLInputElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
          listbox.setQuery(target.value);
          listbox.setOpen(true);
        }
      }}
      onKeyDown={(event) => {
        const target = event.target;
        if (
          !(target instanceof HTMLInputElement) &&
          !(target instanceof HTMLTextAreaElement)
        ) {
          return;
        }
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
        listbox.handleKeyDown(
          event as unknown as React.KeyboardEvent<HTMLInputElement>,
        );
      }}
    >
      {enhancedField}
      {allowMultiple && selectedOptions.length > 0 ? (
        <div className="ui-autocomplete__chips">
          {selectedOptions.map((option) => (
            <Tag
              key={option.value}
              size="micro"
              onRemove={() => remove(option.value)}
            >
              {option.label}
            </Tag>
          ))}
        </div>
      ) : null}
      <Portal>
        {listbox.open ? (
          <ListboxPanel
            panelRef={panelRef}
            id={listId}
            labelledBy={fieldId ? `${fieldId}-label` : undefined}
            style={panelStyle}
            options={listbox.visibleOptions}
            selected={selected}
            activeIndex={listbox.safeIndex}
            getOptionId={listbox.getOptionId}
            onSelect={listbox.selectOption}
            onActive={listbox.setActiveIndex}
            loading={loading}
            emptyState={emptyState}
            allowMultiple={allowMultiple}
            renderOption={
              renderOption
                ? (option, state) =>
                    renderOption(option as AutocompleteOption, state)
                : undefined
            }
          />
        ) : null}
      </Portal>
    </div>
  );
}
