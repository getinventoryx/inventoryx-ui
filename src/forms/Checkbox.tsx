"use client";

import * as React from "react";
import { cn } from "../cn";
import { useControllableState, useMergedRef } from "../hooks";
import { CheckIcon, MinusIcon } from "../foundations/Icons";
import { describedBy, hasContent } from "./internal/field";

export interface CheckboxProps
  extends Omit<
    React.ComponentProps<"input">,
    "type" | "size" | "checked" | "defaultChecked" | "onChange" | "value"
  > {
  label: React.ReactNode;

  labelHidden?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;

  onChange?: (checked: boolean, id: string) => void;
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;

  indeterminate?: boolean;
  id?: string;
  name?: string;
  value?: string;
}

export function Checkbox({
  label,
  labelHidden = false,
  checked,
  defaultChecked = false,
  onChange,
  helpText,
  error,
  disabled = false,
  indeterminate = false,
  id,
  name,
  value,
  className,
  ref,
  ...rest
}: CheckboxProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const mergedRef = useMergedRef(ref, inputRef);

  const showError = hasContent(error);
  const showHelp = !showError && hasContent(helpText);

  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
  });

  React.useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [showHelp, helpId],
  ]);

  return (
    <label
      className={cn(
        "ui-checkbox",
        disabled && "ui-checkbox--disabled",
        showError && "ui-checkbox--invalid",
        className,
      )}
      htmlFor={inputId}
    >
      <input
        {...rest}
        ref={mergedRef}
        id={inputId}
        name={name}
        value={value}
        type="checkbox"
        className="ui-checkbox__input"
        checked={isChecked}
        disabled={disabled}
        aria-invalid={showError ? true : undefined}
        aria-describedby={ariaDescribedBy}
        onChange={(event) => {
          const next = event.currentTarget.checked;
          setChecked(next);
          onChange?.(next, inputId);
        }}
      />
      <span
        className={cn(
          "ui-checkbox__box",
          isChecked && "ui-checkbox__box--checked",
          indeterminate && "ui-checkbox__box--indeterminate",
        )}
        aria-hidden="true"
      >
        {indeterminate ? (
          <MinusIcon size={16} />
        ) : isChecked ? (
          <CheckIcon size={16} />
        ) : null}
      </span>
      <span className="ui-checkbox__content">
        <span
          className={cn(
            "ui-checkbox__label",
            labelHidden && "ui-visually-hidden",
          )}
        >
          {label}
        </span>
        {showError ? (
          <span id={errorId} className="ui-checkbox__error" role="alert">
            {error}
          </span>
        ) : showHelp ? (
          <span id={helpId} className="ui-checkbox__help">
            {helpText}
          </span>
        ) : null}
      </span>
    </label>
  );
}
