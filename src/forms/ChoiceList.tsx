"use client";

import * as React from "react";
import { cn } from "../cn";
import { Checkbox } from "./Checkbox";
import { RadioButton } from "./RadioButton";
import { InlineError } from "./InlineError";
import { hasContent } from "./internal/field";

export type ChoiceListLayout = "stack" | "inline";
export type ChoiceListAppearance = "default" | "card";

export interface ChoiceListChoice {
  label: React.ReactNode;
  value: string;
  helpText?: React.ReactNode;
  disabled?: boolean;
}

export interface ChoiceListProps
  extends Omit<React.ComponentProps<"fieldset">, "onChange" | "title"> {
  title?: React.ReactNode;
  titleHidden?: boolean;
  name?: string;
  choices: ChoiceListChoice[];
  selected: string[];
  onChange: (selected: string[], name?: string) => void;
  allowMultiple?: boolean;
  error?: React.ReactNode;

  invalid?: boolean;
  tone?: "default" | "critical";
  disabled?: boolean;

  layout?: ChoiceListLayout;

  appearance?: ChoiceListAppearance;

  renderChildren?: (isSelected: boolean) => React.ReactNode;
}

export function ChoiceList({
  title,
  titleHidden = false,
  name,
  choices,
  selected,
  onChange,
  allowMultiple = false,
  error,
  invalid = false,
  tone = "default",
  disabled = false,
  layout = "stack",
  appearance = "default",
  renderChildren,
  className,
  ...rest
}: ChoiceListProps) {
  const generatedName = React.useId();
  const groupName = name ?? generatedName;

  const errorId = `${generatedName}-error`;
  const showError = hasContent(error);
  const isInvalid = invalid || showError;

  const toggle = (value: string, isChecked: boolean) => {
    if (allowMultiple) {
      onChange(
        isChecked
          ? [...selected, value]
          : selected.filter((item) => item !== value),
        name,
      );
    } else if (isChecked) {
      onChange([value], name);
    }
  };

  return (
    <fieldset
      {...rest}
      className={cn(
        "ui-choice-list",
        `ui-choice-list--${tone}`,
        `ui-choice-list--layout-${layout}`,
        appearance === "card" && "ui-choice-list--card",
        disabled && "ui-choice-list--disabled",
        isInvalid && "ui-choice-list--invalid",
        className,
      )}
      aria-invalid={isInvalid ? true : undefined}
      aria-describedby={showError ? errorId : undefined}
      disabled={disabled}
    >
      {hasContent(title) ? (
        <legend
          className={cn(
            "ui-choice-list__title",
            titleHidden && "ui-visually-hidden",
          )}
        >
          {title}
        </legend>
      ) : null}
      <div className="ui-choice-list__choices">
        {choices.map((choice) => {
          const isSelected = selected.includes(choice.value);
          const label = renderChildren
            ? renderChildren(isSelected)
            : choice.label;
          const choiceProps = {
            label,
            value: choice.value,
            name,
            helpText: choice.helpText,
            disabled: disabled || choice.disabled,
            checked: isSelected,
            onChange: (isChecked: boolean) => toggle(choice.value, isChecked),
          };
          return allowMultiple ? (
            <Checkbox key={choice.value} {...choiceProps} />
          ) : (
            <RadioButton
              key={choice.value}
              {...choiceProps}
              name={groupName}
            />
          );
        })}
      </div>
      {showError ? (
        <InlineError message={error} fieldId={errorId} />
      ) : null}
    </fieldset>
  );
}
