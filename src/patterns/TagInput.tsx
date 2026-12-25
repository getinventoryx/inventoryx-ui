"use client";

import * as React from "react";
import { cn } from "../cn";
import { Label } from "../forms/Label";
import { InlineError } from "../forms/InlineError";
import { Tag } from "../forms/Tag";

export type TagInputProps = Omit<
  React.ComponentProps<"div">,
  "color" | "onChange"
> & {
  values: string[];
  onChange?: (values: string[]) => void;
  max?: number;
  placeholder?: string;
  suggestions?: string[];
  label?: React.ReactNode;
  labelHidden?: boolean;
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  inputProps?: Omit<
    React.ComponentProps<"input">,
    "value" | "onChange" | "onKeyDown" | "onBlur"
  >;
};

export function TagInput({
  values,
  onChange,
  max,
  placeholder = "Type and press Enter",
  suggestions = [],
  label,
  labelHidden = false,
  helpText,
  error,
  disabled = false,
  required = false,
  id,
  name,
  inputProps,
  className,
  ...rest
}: TagInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const labelId = `${inputId}-label`;
  const helpId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const listId = `${inputId}-suggestions`;
  const help = helpText;
  const hasError = error != null && error !== false && error !== "";
  const [draft, setDraft] = React.useState("");
  const limit =
    max == null || Number.isNaN(max) ? undefined : Math.max(0, Math.floor(max));

  const commit = (next: string[]) => {
    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const value = raw.trim();
    if (!value) return;
    if (values.some((tag) => tag.toLowerCase() === value.toLowerCase())) {
      setDraft("");
      return;
    }
    if (limit !== undefined && values.length >= limit) return;
    commit([...values, value]);
    setDraft("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Enter" || event.key === ",") {
      if (event.key === "Enter" && draft.trim() === "") return;
      event.preventDefault();
      addTag(draft);
      return;
    }
    if (event.key === "Backspace" && draft === "" && values.length > 0) {
      event.preventDefault();
      commit(values.slice(0, -1));
    }
  };

  const describedBy =
    [
      inputProps?.["aria-describedby"],
      hasError ? errorId : help != null ? helpId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const ariaLabel =
    inputProps?.["aria-label"] ??
    (label == null ? placeholder || "Add tag" : undefined);

  return (
    <div className={cn("ui-tag-input", className)} {...rest}>
      {name
        ? values.map((value, index) => (
            <input
              key={`${name}-${index}`}
              type="hidden"
              name={name}
              value={value}
            />
          ))
        : null}
      {label != null ? (
        <Label
          id={labelId}
          htmlFor={inputId}
          hidden={labelHidden}
          requiredIndicator={required}
          className="ui-tag-input__label"
        >
          {label}
        </Label>
      ) : null}
      <div
        className={cn(
          "ui-tag-input__field",
          hasError && "ui-tag-input__field--invalid",
          disabled && "ui-tag-input__field--disabled",
        )}
      >
        {values.map((tag, index) => (
          <Tag
            key={`${tag}-${index}`}
            size="slim"
            onRemove={
              disabled
                ? undefined
                : () => commit(values.filter((_, item) => item !== index))
            }
          >
            {tag}
          </Tag>
        ))}
        <input
          {...inputProps}
          id={inputId}
          className="ui-tag-input__input"
          value={draft}
          disabled={disabled}
          aria-required={required || undefined}
          list={suggestions.length > 0 ? listId : undefined}
          placeholder={values.length === 0 ? placeholder : ""}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={handleKeyDown}
          onBlur={(event) => {
            const next = event.relatedTarget;

            if (
              next instanceof Node &&
              event.currentTarget.parentElement?.contains(next)
            ) {
              return;
            }
            addTag(draft);
          }}
        />
        {suggestions.length > 0 ? (
          <datalist id={listId}>
            {suggestions.map((suggestion, index) => (
              <option key={`${suggestion}-${index}`} value={suggestion} />
            ))}
          </datalist>
        ) : null}
      </div>
      {hasError ? (
        <InlineError message={error} fieldId={errorId} />
      ) : help != null ? (
        <p id={helpId} className="ui-tag-input__hint">
          {help}
        </p>
      ) : null}
    </div>
  );
}
