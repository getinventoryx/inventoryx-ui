"use client";

import * as React from "react";
import { cn } from "../../cn";
import { Label } from "../Label";
import { InlineError } from "../InlineError";

export type FieldSize = "micro" | "slim" | "medium" | "large";

export type FieldAppearance = "default" | "filled" | "underlined";

export function normalizeFieldSize(size?: FieldSize): FieldSize {
  return size ?? "medium";
}

export function hasContent(value: React.ReactNode): boolean {
  return value !== null && value !== undefined && value !== false && value !== "";
}

interface FieldIds {
  fieldId: string;
  helpId: string;
  errorId: string;
}

export function useFieldIds(id?: string): FieldIds {
  const generatedId = React.useId();

  const fieldId = id || generatedId;
  return {
    fieldId,
    helpId: `${fieldId}-help`,
    errorId: `${fieldId}-error`,
  };
}

export function describedBy(
  entries: Array<[boolean, string | undefined]>,
): string | undefined {
  const ids = entries
    .filter(([rendered]) => rendered)
    .map(([, id]) => id)
    .filter((id): id is string => Boolean(id));
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function characterCount(value: string): number {
  return Array.from(value).length;
}

interface FieldLabelProps {
  fieldId: string;
  label: React.ReactNode;
  labelHidden?: boolean;
  labelAction?: React.ReactNode;
  required?: boolean;

  requiredIndicator?: boolean;
  className?: string;
}

export function FieldLabel({
  fieldId,
  label,
  labelHidden = false,
  labelAction,
  required = false,
  requiredIndicator,
  className,
}: FieldLabelProps) {
  const showLabel = hasContent(label);
  const showAction = hasContent(labelAction);
  if (!showLabel && !showAction) return null;

  return (
    <div className="ui-field__label-row">
      {showLabel ? (
        <Label
          id={`${fieldId}-label`}
          htmlFor={fieldId}
          hidden={labelHidden}
          requiredIndicator={requiredIndicator ?? required}
          className={cn("ui-field__label", className)}
        >
          {label}
        </Label>
      ) : null}
      {showAction ? (
        <span className="ui-field__label-action">{labelAction}</span>
      ) : null}
    </div>
  );
}

interface FieldShellProps extends React.ComponentProps<"div"> {
  size?: FieldSize;
  appearance?: FieldAppearance;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  focused?: boolean;
  multiline?: boolean;
  select?: boolean;
  vertical?: boolean;
}

export function FieldShell({
  size = "medium",
  appearance = "default",
  disabled = false,
  readOnly = false,
  invalid = false,
  focused = false,
  multiline = false,
  select = false,
  vertical = false,
  className,
  children,
  ...rest
}: FieldShellProps) {
  return (
    <div
      className={cn(
        "ui-field__shell",
        `ui-field__shell--${normalizeFieldSize(size)}`,
        `ui-field__shell--${appearance}`,
        disabled && "ui-field__shell--disabled",
        readOnly && "ui-field__shell--readonly",
        invalid && "ui-field__shell--invalid",
        focused && "ui-field__shell--focused",
        multiline && "ui-field__shell--textarea",
        select && "ui-field__shell--select",
        vertical && "ui-field__shell--vertical",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface FieldFooterProps {
  error?: React.ReactNode;
  helpText?: React.ReactNode;
  helpId?: string;
  errorId?: string;
  trailing?: React.ReactNode;
  className?: string;
}

export function FieldFooter({
  error,
  helpText,
  helpId,
  errorId,
  trailing,
  className,
}: FieldFooterProps) {
  const showError = hasContent(error);
  const showHelp = !showError && hasContent(helpText);
  const showTrailing = hasContent(trailing);
  if (!showError && !showHelp && !showTrailing) return null;

  return (
    <div className={cn("ui-field__footer", className)}>
      {showError ? (
        <InlineError message={error} fieldId={errorId} />
      ) : showHelp ? (
        <p id={helpId} className="ui-field__help">
          {helpText}
        </p>
      ) : null}
      {showTrailing ? (
        <span className="ui-field__count">{trailing}</span>
      ) : null}
    </div>
  );
}

interface FieldSpinnerProps {
  label?: string;
}

export function FieldSpinner({ label = "Loading" }: FieldSpinnerProps) {
  return (
    <span className="ui-field__status" role="status">
      <span className="ui-field__spinner" aria-hidden="true" />
      <span className="ui-visually-hidden">{label}</span>
    </span>
  );
}
