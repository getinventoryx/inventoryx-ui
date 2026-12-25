"use client";

import * as React from "react";
import { cn } from "../cn";
import { ChevronDownIcon } from "../foundations/Icons";
import { Portal } from "../foundations/Portal";
import {
  FieldFooter,
  FieldLabel,
  FieldShell,
  FieldSpinner,
  describedBy,
  hasContent,
  normalizeFieldSize,
  useFieldIds,
  type FieldSize,
} from "./internal/field";
import {
  ListboxPanel,
  useAnchoredPanel,
  useListbox,
  type ListboxOption,
} from "./internal/listbox";

export type SelectSize = FieldSize;

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  title: string;
  options: SelectOption[];
}

export type SelectOptions = Array<SelectOption | SelectOptionGroup>;

function isOptionGroup(
  option: SelectOption | SelectOptionGroup,
): option is SelectOptionGroup {
  return "options" in option;
}

export interface SelectProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  label: React.ReactNode;
  labelHidden?: boolean;
  labelAction?: React.ReactNode;
  options: SelectOptions;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  requiredIndicator?: boolean;
  size?: SelectSize;
  labelInline?: boolean;
  loading?: boolean;
  name?: string;
  id?: string;
}

export function Select({
  label,
  labelHidden = false,
  labelAction,
  options,
  value: valueProp,
  onChange,
  placeholder,
  helpText,
  error,
  invalid = false,
  disabled = false,
  required = false,
  requiredIndicator,
  size = "medium",
  labelInline = false,
  loading = false,
  name,
  id,
  className,
  ...rest
}: SelectProps) {
  const { fieldId, helpId, errorId } = useFieldIds(id);
  const resolvedSize = normalizeFieldSize(size);
  const listId = `${fieldId}-listbox`;
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const listboxOptions = React.useMemo<ListboxOption[]>(() => {
    const flat: ListboxOption[] = [];
    for (const entry of options) {
      if (isOptionGroup(entry)) {
        for (const option of entry.options) {
          flat.push({ ...option, section: entry.title });
        }
      } else {
        flat.push(entry);
      }
    }
    return flat;
  }, [options]);

  const hasPlaceholder = Boolean(placeholder);
  const hasEmptyOption = listboxOptions.some((option) => option.value === "");
  const fallbackValue =
    hasPlaceholder || hasEmptyOption ? "" : listboxOptions[0]?.value ?? "";

  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = React.useState<string | undefined>(
    undefined,
  );
  const value = isControlled ? valueProp ?? "" : internalValue ?? fallbackValue;

  const lastControlledValue = React.useRef(valueProp);
  if (valueProp !== undefined) lastControlledValue.current = valueProp;
  const wasControlled = React.useRef(isControlled);
  React.useEffect(() => {
    if (wasControlled.current && !isControlled) {
      setInternalValue(lastControlledValue.current);
    }
    wasControlled.current = isControlled;
  }, [isControlled]);

  const selectedOption = listboxOptions.find((option) => option.value === value);
  const selectedValues = listboxOptions.some((option) => option.value === value)
    ? [value]
    : [];
  const displayLabel =
    selectedOption?.label ??
    (value === "" && hasPlaceholder && !hasEmptyOption ? placeholder : value);

  const listbox = useListbox({
    idPrefix: fieldId,
    options: listboxOptions,
    selected: selectedValues,
    onSelect: (selected) => {
      const next = selected[0] ?? "";
      if (next !== value) {
        if (!isControlled) setInternalValue(next);
        onChange?.(next);
      }
      triggerRef.current?.focus();
    },
    singleSelectQuery: "clear",
    closeOnSelect: true,
    containerRefs: [containerRef, panelRef],
  });

  const panelStyle = useAnchoredPanel(listbox.open, triggerRef);

  React.useEffect(() => {
    if (disabled) listbox.setOpen(false);
  }, [disabled, listbox.setOpen]);

  const firstEnabledIndex = (direction: 1 | -1) => {
    if (listboxOptions.length === 0) return -1;
    const start = direction === 1 ? 0 : listboxOptions.length - 1;
    for (let step = 0; step < listboxOptions.length; step += 1) {
      const index = start + step * direction;
      if (!listboxOptions[index]?.disabled) return index;
    }
    return -1;
  };

  const openPanel = () => {
    const selectedIndex = listboxOptions.findIndex(
      (option) => option.value === value && !option.disabled,
    );
    listbox.setActiveIndex(
      selectedIndex >= 0 ? selectedIndex : firstEnabledIndex(1),
    );
    listbox.setOpen(true);
  };

  const moveActive = (direction: 1 | -1) => {
    if (listboxOptions.length === 0) return;
    let candidate = listbox.safeIndex;
    if (candidate < 0) candidate = direction === 1 ? -1 : listboxOptions.length;
    for (let step = 0; step < listboxOptions.length; step += 1) {
      candidate =
        (candidate + direction + listboxOptions.length) %
        listboxOptions.length;
      if (!listboxOptions[candidate]?.disabled) {
        listbox.setActiveIndex(candidate);
        return;
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!listbox.open) openPanel();
        else moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!listbox.open) openPanel();
        else moveActive(-1);
        break;
      case "Home":
        if (!listbox.open) break;
        event.preventDefault();
        listbox.setActiveIndex(firstEnabledIndex(1));
        break;
      case "End":
        if (!listbox.open) break;
        event.preventDefault();
        listbox.setActiveIndex(firstEnabledIndex(-1));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (listbox.open) {
          const option = listbox.visibleOptions[listbox.safeIndex];
          if (option && !option.disabled) listbox.selectOption(option);
        } else {
          openPanel();
        }
        break;
      case "Tab":
        listbox.setOpen(false);
        listbox.resetActive();
        break;
      default:
        break;
    }
  };

  const showError = hasContent(error);
  const isInvalid = invalid || showError;
  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [!showError && hasContent(helpText), helpId],
  ]);

  return (
    <div
      ref={containerRef}
      {...rest}
      className={cn(
        "ui-field",
        "ui-select",
        labelInline && "ui-field--inline-label",
        className,
      )}
    >
      <FieldLabel
        fieldId={fieldId}
        label={label}
        labelHidden={labelHidden}
        labelAction={labelAction}
        required={required}
        requiredIndicator={requiredIndicator ?? required}
      />
      <FieldShell
        size={resolvedSize}
        select
        disabled={disabled}
        invalid={isInvalid}
        focused={listbox.open}
      >
        <button
          ref={triggerRef}
          id={fieldId}
          type="button"
          role="combobox"
          aria-expanded={listbox.open}
          aria-controls={listbox.open ? listId : undefined}
          aria-haspopup="listbox"
          aria-labelledby={`${fieldId}-label`}
          aria-describedby={ariaDescribedBy}
          aria-invalid={isInvalid ? true : undefined}
          aria-required={required || undefined}
          aria-activedescendant={
            listbox.open ? listbox.activeDescendant : undefined
          }
          className={cn(
            "ui-field__select-trigger",
            value === "" && "ui-field__select-trigger--placeholder",
          )}
          disabled={disabled}
          onClick={() => {
            if (listbox.open) {
              listbox.setOpen(false);
              listbox.resetActive();
            } else {
              openPanel();
            }
          }}
          onKeyDown={handleKeyDown}
        >
          {displayLabel}
        </button>
        {loading ? <FieldSpinner /> : null}
        <span className="ui-field__chevron" aria-hidden="true">
          <ChevronDownIcon size={resolvedSize === "micro" ? 16 : 20} />
        </span>
      </FieldShell>
      {name ? (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      ) : null}
      <Portal>
        {listbox.open ? (
          <ListboxPanel
            panelRef={panelRef}
            id={listId}
            labelledBy={`${fieldId}-label`}
            options={listbox.visibleOptions}
            selected={selectedValues}
            activeIndex={listbox.safeIndex}
            getOptionId={listbox.getOptionId}
            onSelect={listbox.selectOption}
            onActive={listbox.setActiveIndex}
            loading={loading}
            style={{ ...panelStyle, minWidth: "12rem" }}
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
