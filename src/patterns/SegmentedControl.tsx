"use client";

import * as React from "react";
import { cn } from "../cn";

export type SegmentedControlSize = "slim" | "medium" | "large";

export type SegmentedOption = {
  value: string;
  icon?: React.ReactNode;
  disabled?: boolean;
} & (
  | { label: React.ReactNode; accessibilityLabel?: string }
  | { label?: never; accessibilityLabel: string }
);

export type SegmentedControlProps = Omit<
  React.ComponentProps<"div">,
  "color" | "onChange"
> & {
  options: SegmentedOption[];
  value: string;
  onChange?: (value: string) => void;
  fitted?: boolean;
  size?: SegmentedControlSize;
  accessibilityLabel?: string;
};

export function SegmentedControl({
  options,
  value,
  onChange,
  fitted = false,
  size = "medium",
  accessibilityLabel,
  className,
  onKeyDown,
  ...rest
}: SegmentedControlProps) {
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const select = (next: string) => {
    onChange?.(next);
  };

  const enabledIndexes = options.reduce<number[]>((indexes, option, index) => {
    if (!option.disabled) indexes.push(index);
    return indexes;
  }, []);

  const currentIndex = options.findIndex((option) => option.value === value);
  const currentEnabled = currentIndex >= 0 && !options[currentIndex]?.disabled;
  const tabStopIndex = currentEnabled
    ? currentIndex
    : (enabledIndexes[0] ?? -1);

  const focusAndSelect = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    select(option.value);
    optionRefs.current[index]?.focus();
  };

  const step = (from: number, direction: 1 | -1): number => {
    if (enabledIndexes.length === 0) return -1;
    for (let offset = 1; offset <= options.length; offset += 1) {
      const index =
        (((from + direction * offset) % options.length) + options.length) %
        options.length;
      if (!options[index]?.disabled) return index;
    }
    return -1;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (enabledIndexes.length === 0) return;

    const direction =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const target =
        event.key === "Home"
          ? enabledIndexes[0]
          : enabledIndexes[enabledIndexes.length - 1];
      if (target !== undefined) focusAndSelect(target);
      return;
    }

    if (direction === 0) return;
    event.preventDefault();
    const focusedIndex = optionRefs.current.findIndex(
      (node) => node != null && node === document.activeElement,
    );
    const from =
      focusedIndex >= 0
        ? focusedIndex
        : currentEnabled
          ? currentIndex
          : tabStopIndex >= 0
            ? tabStopIndex
            : (enabledIndexes[0] ?? 0);
    const next = step(from, direction);
    if (next >= 0) focusAndSelect(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label={accessibilityLabel ?? "View"}
      tabIndex={enabledIndexes.length === 0 ? 0 : undefined}
      className={cn(
        "ui-segmented-control",
        `ui-segmented-control--size-${size}`,
        fitted && "ui-segmented-control--fitted",
        className,
      )}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {options.map((option, index) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              optionRefs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option.accessibilityLabel}
            aria-disabled={option.disabled || undefined}
            tabIndex={index === tabStopIndex ? 0 : -1}
            disabled={option.disabled}
            onClick={() => {
              if (!active) select(option.value);
            }}
            className={cn(
              "ui-segmented-control__option",
              active && "ui-segmented-control__option--active",
            )}
          >
            {option.icon != null ? (
              <span className="ui-segmented-control__icon" aria-hidden="true">
                {option.icon}
              </span>
            ) : null}
            {option.label != null ? (
              <span className="ui-segmented-control__label">
                {option.label}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
