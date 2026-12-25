"use client";

import * as React from "react";
import { cn } from "../cn";
import { SearchIcon, XIcon } from "../foundations/Icons";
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

export type TextFieldSize = FieldSize;
export type TextFieldAppearance = FieldAppearance;
export type TextFieldType =
  | "text"
  | "email"
  | "number"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "date";
export type TextFieldClearButtonMode = "never" | "always" | "while-editing";

export interface TextFieldProps
  extends Omit<
    React.ComponentProps<"input">,
    "size" | "type" | "value" | "defaultValue" | "onChange" | "prefix"
  > {
  label: React.ReactNode;
  labelHidden?: boolean;

  labelAction?: React.ReactNode;
  helpText?: React.ReactNode;
  error?: React.ReactNode;

  invalid?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?(
    value: string,
    event?: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void;
  type?: TextFieldType;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;

  requiredIndicator?: boolean;
  size?: TextFieldSize;

  appearance?: TextFieldAppearance;
  autoComplete?: string;
  id?: string;
  name?: string;
  maxLength?: number;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  clearButton?: TextFieldClearButtonMode;
  onClearButtonClick?: () => void;

  focused?: boolean;
  monospaced?: boolean;

  loading?: boolean;

  showCharacterCount?: boolean;

  multiline?: boolean | number;

  autoSize?: boolean;

  verticalContent?: React.ReactNode;

  connectedLeft?: React.ReactNode;

  connectedRight?: React.ReactNode;
}

export function TextField({
  label,
  labelHidden = false,
  labelAction,
  helpText,
  error,
  invalid = false,
  value: valueProp,
  defaultValue,
  onChange,
  type = "text",
  prefix,
  suffix,
  placeholder,
  disabled = false,
  readOnly = false,
  required = false,
  requiredIndicator,
  size = "medium",
  appearance = "default",
  autoComplete = "off",
  id,
  name,
  maxLength,
  min,
  max,
  step,
  clearButton = "never",
  onClearButtonClick,
  focused = false,
  monospaced = false,
  loading = false,
  showCharacterCount = false,
  multiline = false,
  autoSize = false,
  verticalContent,
  connectedLeft,
  connectedRight,
  className,
  ref,
  ...rest
}: TextFieldProps) {
  const { fieldId, helpId, errorId } = useFieldIds(id);
  const resolvedSize = normalizeFieldSize(size);
  const isMultiline = multiline !== false && multiline !== undefined;
  const rows = typeof multiline === "number" ? multiline : undefined;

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

  const [isFocused, setIsFocused] = React.useState(false);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const commit = (
    next: string,
    event?: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next, event);
  };

  React.useEffect(() => {
    if (!autoSize || !isMultiline) return;
    const node = textareaRef.current;
    if (!node) return;
    const resize = () => {
      node.style.height = "auto";
      node.style.height = `${node.scrollHeight}px`;
    };
    resize();

    let observer: ResizeObserver | undefined;
    const target = node.parentElement;
    if (typeof ResizeObserver !== "undefined" && target) {
      let lastWidth = target.getBoundingClientRect().width;
      observer = new ResizeObserver(() => {
        const width = target.getBoundingClientRect().width;
        if (width === lastWidth) return;
        lastWidth = width;
        resize();
      });
      observer.observe(target);
    }
    window.addEventListener("resize", resize);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [autoSize, isMultiline, value, resolvedSize, rows]);

  const showSearchIcon = type === "search" && !isMultiline;
  const showClear =
    !disabled &&
    !readOnly &&
    value !== "" &&
    (clearButton === "always" ||
      (clearButton === "while-editing" && (focused || isFocused)));

  const showError = hasContent(error);
  const isInvalid = invalid || showError;

  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [!showError && hasContent(helpText), helpId],
  ]);

  const handleClear = () => {
    commit("");
    onClearButtonClick?.();
  };

  const handleFocus = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setIsFocused(true);
    (
      rest.onFocus as
        | React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
        | undefined
    )?.(event);
  };
  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setIsFocused(false);
    (
      rest.onBlur as
        | React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
        | undefined
    )?.(event);
  };

  const inputRest = rest;

  const mergedTextareaRef = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      textareaRef.current = node;
      if (typeof ref === "function") ref(node as unknown as HTMLInputElement);
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current =
        node as unknown as HTMLInputElement;
    },
    [ref],
  );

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
      <div className="ui-field__connected">
        {connectedLeft ? (
          <span className="ui-field__connected-slot ui-field__connected-slot--left">
            {connectedLeft}
          </span>
        ) : null}
        <FieldShell
          size={resolvedSize}
          appearance={appearance}
          disabled={disabled}
          readOnly={readOnly}
          invalid={isInvalid}
          focused={focused || isFocused}
          multiline={isMultiline}
          vertical={hasContent(verticalContent)}
        >
          {hasContent(verticalContent) ? (
            <span className="ui-field__vertical-content">
              {verticalContent}
            </span>
          ) : null}
          {showSearchIcon && !prefix ? (
            <span className="ui-field__icon" aria-hidden="true">
              <SearchIcon size={resolvedSize === "micro" ? 16 : 20} />
            </span>
          ) : null}
          {prefix ? (
            <span className="ui-field__addon ui-field__addon--prefix">
              {prefix}
            </span>
          ) : null}
          {isMultiline ? (
            <textarea
              {...(inputRest as unknown as React.ComponentProps<"textarea">)}
              id={fieldId}
              name={name}
              value={value}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              required={required}
              autoComplete={autoComplete}
              maxLength={maxLength}
              rows={rows}
              ref={mergedTextareaRef}
              className={cn(
                "ui-field__input",
                "ui-field__input--textarea",
                monospaced && "ui-field__input--mono",
                autoSize && "ui-field__input--auto-size",
              )}
              aria-invalid={isInvalid ? true : undefined}
              aria-describedby={ariaDescribedBy}
              onChange={(event) => commit(event.currentTarget.value, event)}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          ) : (
            <input
              {...inputRest}
              ref={ref}
              id={fieldId}
              name={name}
              type={type}
              value={value}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              required={required}
              autoComplete={autoComplete}
              maxLength={maxLength}
              min={min}
              max={max}
              step={step}
              className={cn(
                "ui-field__input",
                monospaced && "ui-field__input--mono",
              )}
              aria-invalid={isInvalid ? true : undefined}
              aria-describedby={ariaDescribedBy}
              onChange={(event) => commit(event.currentTarget.value, event)}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          )}
          {loading ? <FieldSpinner /> : null}
          {showClear ? (
            <button
              type="button"
              className="ui-field__clear"
              aria-label={
                typeof label === "string" && label.trim()
                  ? `Clear ${label}`
                  : "Clear"
              }
              disabled={disabled}
              onClick={handleClear}
            >
              <XIcon size={16} />
            </button>
          ) : null}
          {suffix ? (
            <span className="ui-field__addon ui-field__addon--suffix">
              {suffix}
            </span>
          ) : null}
        </FieldShell>
        {connectedRight ? (
          <span className="ui-field__connected-slot ui-field__connected-slot--right">
            {connectedRight}
          </span>
        ) : null}
      </div>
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
