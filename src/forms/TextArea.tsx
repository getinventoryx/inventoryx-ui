"use client";

import * as React from "react";
import { cn } from "../cn";
import {
  FieldFooter,
  FieldLabel,
  FieldShell,
  FieldSpinner,
  characterCount,
  describedBy,
  hasContent,
  normalizeFieldSize,
  useFieldIds,
  type FieldAppearance,
  type FieldSize,
} from "./internal/field";

export type TextAreaSize = FieldSize;
export type TextAreaAppearance = FieldAppearance;

export interface TextAreaProps
  extends Omit<
    React.ComponentProps<"textarea">,
    "value" | "defaultValue" | "onChange" | "size"
  > {
  label: React.ReactNode;
  labelHidden?: boolean;

  labelAction?: React.ReactNode;
  helpText?: React.ReactNode;
  error?: React.ReactNode;

  invalid?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (
    value: string,
    event?: React.ChangeEvent<HTMLTextAreaElement>,
  ) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;

  requiredIndicator?: boolean;
  rows?: number;
  maxLength?: number;
  showCharacterCount?: boolean;
  monospaced?: boolean;
  size?: TextAreaSize;
  appearance?: TextAreaAppearance;
  loading?: boolean;
}

export function TextArea({
  label,
  labelHidden = false,
  labelAction,
  helpText,
  error,
  invalid = false,
  value: valueProp,
  defaultValue,
  onChange,
  placeholder,
  disabled = false,
  readOnly = false,
  required = false,
  requiredIndicator,
  rows = 3,
  maxLength,
  showCharacterCount = false,
  monospaced = false,
  size = "medium",
  appearance = "default",
  autoComplete = "off",
  loading = false,
  id,
  className,
  ...rest
}: TextAreaProps) {
  const { fieldId, helpId, errorId } = useFieldIds(id);
  const resolvedSize = normalizeFieldSize(size);

  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
  const value = isControlled ? valueProp : internalValue;

  const lastControlledValue = React.useRef(valueProp);
  if (valueProp !== undefined) lastControlledValue.current = valueProp;
  const wasControlled = React.useRef(isControlled);
  React.useEffect(() => {
    if (wasControlled.current && !isControlled) {
      setInternalValue(lastControlledValue.current ?? "");
    }
    wasControlled.current = isControlled;
  }, [isControlled]);

  const commit = (
    next: string,
    event?: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next, event);
  };

  const showError = hasContent(error);
  const isInvalid = invalid || showError;
  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [!showError && hasContent(helpText), helpId],
  ]);

  return (
    <div className={cn("ui-field", className)}>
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
        appearance={appearance}
        disabled={disabled}
        readOnly={readOnly}
        invalid={isInvalid}
        multiline
      >
        <textarea
          {...rest}
          id={fieldId}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          rows={rows}
          maxLength={maxLength}
          className={cn(
            "ui-field__input",
            "ui-field__input--textarea",
            monospaced && "ui-field__input--mono",
          )}
          aria-invalid={isInvalid ? true : undefined}
          aria-describedby={ariaDescribedBy}
          onChange={(event) => commit(event.currentTarget.value, event)}
        />
        {loading ? <FieldSpinner /> : null}
      </FieldShell>
      <FieldFooter
        error={error}
        helpText={helpText}
        helpId={helpId}
        errorId={errorId}
        trailing={
          showCharacterCount
            ? `${characterCount(value)}${
                maxLength !== undefined ? `/${maxLength}` : ""
              }`
            : null
        }
      />
    </div>
  );
}
