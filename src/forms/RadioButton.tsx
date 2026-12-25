"use client";

import * as React from "react";
import { cn } from "../cn";
import { useControllableState, useMergedRef } from "../hooks";
import { describedBy, hasContent } from "./internal/field";

export interface RadioButtonProps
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
  id?: string;
  name?: string;
  value?: string;
  disabled?: boolean;
}

export function RadioButton({
  label,
  labelHidden = false,
  checked,
  defaultChecked = false,
  onChange,
  helpText,
  error,
  id,
  name,
  value,
  disabled = false,
  className,
  ref,
  ...rest
}: RadioButtonProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const mergedRef = useMergedRef(ref, inputRef);

  const showError = hasContent(error);
  const showHelp = !showError && hasContent(helpText);

  const isControlled = checked !== undefined;
  const [isChecked, setChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
  });

  React.useEffect(() => {
    if (isControlled) return;
    const input = inputRef.current;
    const groupName = input?.name;
    if (!input || !groupName) return;
    const sync = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target === input) return;
      if (target.type !== "radio" || target.name !== groupName) return;
      setChecked(input.checked);
    };
    document.addEventListener("change", sync);
    return () => document.removeEventListener("change", sync);
  }, [isControlled, name, setChecked]);

  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [showHelp, helpId],
  ]);

  return (
    <label
      className={cn(
        "ui-radio",
        disabled && "ui-radio--disabled",
        showError && "ui-radio--invalid",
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
        type="radio"
        className="ui-radio__input"
        checked={isControlled ? isChecked : undefined}
        defaultChecked={isControlled ? undefined : defaultChecked}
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
          "ui-radio__ring",
          isChecked && "ui-radio__ring--checked",
        )}
        aria-hidden="true"
      >
        <span className="ui-radio__dot" />
      </span>
      <span className="ui-radio__content">
        <span
          className={cn(
            "ui-radio__label",
            labelHidden && "ui-visually-hidden",
          )}
        >
          {label}
        </span>
        {showError ? (
          <span id={errorId} className="ui-radio__error" role="alert">
            {error}
          </span>
        ) : showHelp ? (
          <span id={helpId} className="ui-radio__help">
            {helpText}
          </span>
        ) : null}
      </span>
    </label>
  );
}
