"use client";

import * as React from "react";
import { cn } from "../cn";
import { Label } from "./Label";
import {
  FieldFooter,
  describedBy,
  hasContent,
  useFieldIds,
} from "./internal/field";

export type RangeSliderTone = "default" | "success" | "critical";

export type RangeSliderValue = number | [number, number];

export interface RangeSliderBaseProps
  extends Omit<
    React.ComponentProps<"input">,
    | "type"
    | "size"
    | "value"
    | "defaultValue"
    | "onChange"
    | "min"
    | "max"
    | "step"
    | "prefix"
  > {
  label: React.ReactNode;
  labelHidden?: boolean;
  min?: number;
  max?: number;
  step?: number;

  minDistance?: number;

  output?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  tone?: RangeSliderTone;
  id?: string;
}

export type RangeSliderProps<
  V extends RangeSliderValue = RangeSliderValue,
> = RangeSliderBaseProps & {
  value: V;
  onChange: (value: V) => void;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function RangeSlider<
  V extends RangeSliderValue = RangeSliderValue,
>({
  label,
  labelHidden = false,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  minDistance = 0,
  output,
  prefix,
  suffix,
  helpText,
  error,
  disabled = false,
  tone = "default",
  id,
  className,
  ...rest
}: RangeSliderProps<V>) {
  const { fieldId, helpId, errorId } = useFieldIds(id);
  const emit = onChange as (value: RangeSliderValue) => void;
  const numericValue = value as RangeSliderValue;
  const isDual = Array.isArray(numericValue);

  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Number.isFinite(max) ? max : 100;
  const lowerBound = Math.min(safeMin, safeMax);
  const upperBound = Math.max(safeMin, safeMax);
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
  const finite = (input: number, fallback: number) =>
    Number.isFinite(input) ? input : fallback;

  const rawStart = isDual ? numericValue[0] : numericValue;
  const rawEnd = isDual ? numericValue[1] : numericValue;
  const start = clamp(
    Math.min(finite(rawStart, lowerBound), finite(rawEnd, lowerBound)),
    lowerBound,
    upperBound,
  );
  const end = clamp(
    Math.max(finite(rawStart, lowerBound), finite(rawEnd, lowerBound)),
    lowerBound,
    upperBound,
  );
  const gap = Math.min(
    Math.max(0, finite(minDistance, 0)),
    upperBound - lowerBound,
  );

  const fieldIds = isDual
    ? { start: `${fieldId}-start`, end: `${fieldId}-end` }
    : { start: fieldId, end: fieldId };

  const showError = hasContent(error);
  const ariaDescribedBy = describedBy([
    [showError, errorId],
    [!showError && hasContent(helpText), helpId],
  ]);

  const percent = (current: number) =>
    upperBound - lowerBound <= 0
      ? 0
      : ((current - lowerBound) / (upperBound - lowerBound)) * 100;

  const emitStart = (next: number) => {
    const nextValue = finite(next, lowerBound);
    if (!isDual) {
      emit(clamp(nextValue, lowerBound, upperBound));
      return;
    }
    const upper = Math.max(lowerBound, end - gap);
    emit([clamp(nextValue, lowerBound, upper), end]);
  };

  const emitEnd = (next: number) => {
    const nextValue = finite(next, upperBound);
    if (!isDual) {
      emit(clamp(nextValue, lowerBound, upperBound));
      return;
    }
    const lower = Math.min(upperBound, start + gap);
    emit([start, clamp(nextValue, lower, upperBound)]);
  };

  const readOut = isDual ? output ?? `${start} – ${end}` : output ?? start;

  const trackStyle = isDual
    ? ({
        "--ui-range-start": `${percent(start)}%`,
        "--ui-range-end": `${percent(end)}%`,
      } as React.CSSProperties)
    : ({
        "--ui-range-progress": `${percent(start)}%`,
      } as React.CSSProperties);

  return (
    <div
      className={cn(
        "ui-range",
        `ui-range--${tone}`,
        isDual && "ui-range--dual",
        disabled && "ui-range--disabled",
        showError && "ui-range--invalid",
        className,
      )}
    >
      <div className="ui-range__header">
        <Label
          id={`${fieldId}-label`}
          htmlFor={fieldIds.start}
          hidden={labelHidden}
          className="ui-range__label"
        >
          {label}
        </Label>
        <span className="ui-range__output" aria-hidden="true">
          {prefix ? (
            <span className="ui-range__affix">{prefix}</span>
          ) : null}
          <span>{readOut}</span>
          {suffix ? (
            <span className="ui-range__affix">{suffix}</span>
          ) : null}
        </span>
      </div>
      {isDual ? (
        <div className="ui-range__slider" style={trackStyle}>
          <span className="ui-range__track" aria-hidden="true" />
          <input
            {...rest}
            id={fieldIds.start}
            type="range"
            className="ui-range__input ui-range__input--dual ui-range__input--start"
            value={start}
            min={lowerBound}
            max={upperBound}
            step={safeStep}
            disabled={disabled}
            aria-label="Minimum"
            aria-valuetext={`${start}`}
            aria-invalid={showError ? true : undefined}
            aria-describedby={ariaDescribedBy}
            onChange={(event) => emitStart(Number(event.currentTarget.value))}
          />
          <input
            {...rest}
            id={fieldIds.end}
            type="range"
            className="ui-range__input ui-range__input--dual ui-range__input--end"
            value={end}
            min={lowerBound}
            max={upperBound}
            step={safeStep}
            disabled={disabled}
            aria-label="Maximum"
            aria-valuetext={`${end}`}
            aria-invalid={showError ? true : undefined}
            aria-describedby={ariaDescribedBy}
            onChange={(event) => emitEnd(Number(event.currentTarget.value))}
          />
        </div>
      ) : (
        <input
          {...rest}
          id={fieldId}
          type="range"
          className="ui-range__input"
          value={start}
          min={lowerBound}
          max={upperBound}
          step={safeStep}
          disabled={disabled}
          aria-valuetext={`${start}`}
          aria-invalid={showError ? true : undefined}
          aria-describedby={ariaDescribedBy}
          style={trackStyle}
          onChange={(event) => emitStart(Number(event.currentTarget.value))}
        />
      )}
      <FieldFooter
        error={error}
        helpText={helpText}
        helpId={helpId}
        errorId={errorId}
      />
    </div>
  );
}
