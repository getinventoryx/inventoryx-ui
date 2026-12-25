"use client";

import * as React from "react";
import { cn } from "../cn";
import { ChevronLeftIcon, ChevronRightIcon } from "../foundations/Icons";

export interface DatePickerRange {
  start: Date;
  end: Date;
}

export interface DatePickerProps {
  month: number;
  year: number;
  selected?: Date | DatePickerRange;
  onChange?: (value: Date | DatePickerRange | null) => void;
  onMonthChange?: (month: number, year: number) => void;
  allowRange?: boolean;
  disableDatesBefore?: Date;
  disableDatesAfter?: Date;

  disableSpecificDates?: Date[];
  weekStartsOn?: 0 | 1;
  multiMonth?: boolean;

  monthLabels?: string[];

  weekdayLabels?: string[];

  dayAccessibilityLabelPrefix?: string;
  className?: string;
}

const DEFAULT_MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DEFAULT_WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function dayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function gridKey(year: number, month: number): string {
  return `${year}-${month}`;
}

function compareDay(a: Date, b: Date): number {
  return startOfDay(a).getTime() - startOfDay(b).getTime();
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

function addMonths(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const total = year * 12 + month + delta;
  return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}

function buildWeeks(year: number, month: number, weekStartsOn: number): Date[][] {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const start = addDays(first, -offset);
  const weeks: Date[][] = [];
  for (let week = 0; week < 6; week += 1) {
    const row: Date[] = [];
    for (let day = 0; day < 7; day += 1) {
      row.push(addDays(start, week * 7 + day));
    }
    weeks.push(row);
  }
  return weeks;
}

function gridContainsDay(
  year: number,
  month: number,
  weekStartsOn: number,
  day: Date,
): boolean {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() - weekStartsOn + 7) % 7;
  const start = addDays(first, -offset);
  const end = addDays(start, 41);
  return compareDay(day, start) >= 0 && compareDay(day, end) <= 0;
}

function isRange(value: Date | DatePickerRange): value is DatePickerRange {
  return !(value instanceof Date);
}

export function DatePicker({
  month,
  year,
  selected,
  onChange,
  onMonthChange,
  allowRange = false,
  disableDatesBefore,
  disableDatesAfter,
  disableSpecificDates,
  weekStartsOn = 0,
  multiMonth = false,
  monthLabels = DEFAULT_MONTH_LABELS,
  weekdayLabels = DEFAULT_WEEKDAY_LABELS,
  dayAccessibilityLabelPrefix = "",
  className,
}: DatePickerProps) {
  const [focusedDate, setFocusedDate] = React.useState<Date>(() => {
    if (selected instanceof Date) return startOfDay(selected);
    if (selected) return startOfDay(selected.start);
    return new Date(year, month, 1);
  });
  const [pendingStart, setPendingStart] = React.useState<Date | null>(null);
  const dayRefs = React.useRef(new Map<string, HTMLButtonElement>());
  const shouldRestoreFocus = React.useRef(false);

  const specificDisabled = React.useMemo(
    () => new Set((disableSpecificDates ?? []).map(dayKey)),
    [disableSpecificDates],
  );

  const monthLabelFor = (index: number) =>
    monthLabels[index] ?? DEFAULT_MONTH_LABELS[index] ?? "";
  const weekdayLabelFor = (index: number) =>
    weekdayLabels[index] ?? DEFAULT_WEEKDAY_LABELS[index] ?? "";

  const monthsToShow = multiMonth ? 2 : 1;
  const displayedMonths = Array.from({ length: monthsToShow }, (_, index) =>
    addMonths(year, month, index),
  );
  const today = startOfDay(new Date());

  const isDisabled = (day: Date) => {
    if (
      disableDatesBefore &&
      compareDay(day, startOfDay(disableDatesBefore)) < 0
    )
      return true;
    if (
      disableDatesAfter &&
      compareDay(day, startOfDay(disableDatesAfter)) > 0
    )
      return true;
    return specificDisabled.has(dayKey(day));
  };

  const renderedDays = React.useMemo(() => {
    const unique = new Map<string, Date>();
    for (let index = 0; index < monthsToShow; index += 1) {
      const displayed = addMonths(year, month, index);
      for (const week of buildWeeks(displayed.year, displayed.month, weekStartsOn)) {
        for (const day of week) unique.set(dayKey(day), day);
      }
    }
    return Array.from(unique.values());
  }, [year, month, weekStartsOn, multiMonth]);

  const nearestEnabled = (day: Date, direction: 1 | -1 = 1): Date => {
    const base = startOfDay(day);
    const signs = direction >= 0 ? [1, -1] : [-1, 1];
    for (let distance = 0; distance <= 366; distance += 1) {
      for (const sign of signs) {
        if (distance === 0 && sign === -1) continue;
        const candidate = addDays(base, distance * sign);
        if (!isDisabled(candidate)) return candidate;
      }
    }
    return base;
  };

  const focusableDate = (() => {
    if (!isDisabled(focusedDate)) {
      if (renderedDays.some((day) => isSameDay(day, focusedDate))) {
        return focusedDate;
      }
    }
    let best: Date | null = null;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const day of renderedDays) {
      if (isDisabled(day)) continue;
      const distance = Math.abs(compareDay(day, focusedDate));
      if (distance < bestDistance) {
        best = day;
        bestDistance = distance;
      }
    }
    return best ?? focusedDate;
  })();

  const tabGrid =
    displayedMonths.find((entry) =>
      gridContainsDay(entry.year, entry.month, weekStartsOn, focusableDate),
    ) ?? displayedMonths[0]!;
  const focusTargetKey = `${gridKey(tabGrid.year, tabGrid.month)}:${dayKey(
    focusableDate,
  )}`;

  React.useEffect(() => {
    setPendingStart(null);
    setFocusedDate((previous) => {
      if (
        previous.getFullYear() === year &&
        previous.getMonth() === month
      ) {
        return previous;
      }
      return new Date(
        year,
        month,
        Math.min(previous.getDate(), daysInMonth(year, month)),
      );
    });
  }, [month, year]);

  React.useEffect(() => {
    if (!shouldRestoreFocus.current) return;
    const node = dayRefs.current.get(focusTargetKey);
    if (!node) return;
    shouldRestoreFocus.current = false;
    node.focus();
  }, [focusTargetKey, month, year]);

  React.useEffect(() => {
    if (!allowRange) setPendingStart(null);
  }, [allowRange]);

  React.useEffect(() => {
    setFocusedDate((previous) =>
      isDisabled(previous) ? nearestEnabled(previous) : previous,
    );
  }, [disableDatesBefore, disableDatesAfter, specificDisabled]);

  const isSelectedDay = (day: Date) => {
    if (!selected) return false;
    return selected instanceof Date
      ? isSameDay(day, selected)
      : isSameDay(day, selected.start) || isSameDay(day, selected.end);
  };

  const range = React.useMemo<DatePickerRange | null>(() => {
    if (!selected || !isRange(selected)) return null;
    return compareDay(selected.start, selected.end) <= 0
      ? selected
      : { start: selected.end, end: selected.start };
  }, [selected]);

  const selectDay = (day: Date) => {
    if (isDisabled(day)) return;
    if (!allowRange) {
      onChange?.(new Date(day));
      return;
    }
    if (!pendingStart) {
      setPendingStart(startOfDay(day));
      onChange?.({ start: startOfDay(day), end: startOfDay(day) });
      return;
    }
    const start = compareDay(pendingStart, day) <= 0 ? pendingStart : day;
    const end = compareDay(pendingStart, day) <= 0 ? day : pendingStart;
    setPendingStart(null);
    onChange?.({ start: startOfDay(start), end: startOfDay(end) });
  };

  const moveFocus = (day: Date, direction: 1 | -1 = 1) => {
    const target = nearestEnabled(day, direction);
    shouldRestoreFocus.current = true;
    setFocusedDate(target);
    const visible = displayedMonths.some(
      (entry) =>
        entry.year === target.getFullYear() && entry.month === target.getMonth(),
    );
    if (!visible) {
      onMonthChange?.(target.getMonth(), target.getFullYear());
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let next: Date | null = null;
    let direction: 1 | -1 = 1;
    switch (event.key) {
      case "ArrowLeft":
        direction = -1;
        next = addDays(focusableDate, -1);
        break;
      case "ArrowRight":
        next = addDays(focusableDate, 1);
        break;
      case "ArrowUp":
        direction = -1;
        next = addDays(focusableDate, -7);
        break;
      case "ArrowDown":
        next = addDays(focusableDate, 7);
        break;
      case "Home": {
        const offset = (focusableDate.getDay() - weekStartsOn + 7) % 7;
        direction = -1;
        next = addDays(focusableDate, -offset);
        break;
      }
      case "End": {
        const offset = (focusableDate.getDay() - weekStartsOn + 7) % 7;
        next = addDays(focusableDate, 6 - offset);
        break;
      }
      case "PageUp": {
        const target = addMonths(
          focusableDate.getFullYear(),
          focusableDate.getMonth(),
          -1,
        );
        direction = -1;
        next = new Date(
          target.year,
          target.month,
          Math.min(focusableDate.getDate(), daysInMonth(target.year, target.month)),
        );
        break;
      }
      case "PageDown": {
        const target = addMonths(
          focusableDate.getFullYear(),
          focusableDate.getMonth(),
          1,
        );
        next = new Date(
          target.year,
          target.month,
          Math.min(focusableDate.getDate(), daysInMonth(target.year, target.month)),
        );
        break;
      }
      case "Enter":
      case " ":
        event.preventDefault();
        selectDay(focusableDate);
        return;
      default:
        return;
    }
    event.preventDefault();
    moveFocus(next, direction);
  };

  const navigate = (delta: number) => {
    const next = addMonths(year, month, delta * monthsToShow);
    onMonthChange?.(next.month, next.year);
  };

  const lastDisplayed = displayedMonths[displayedMonths.length - 1]!;
  const headerTitle =
    month === lastDisplayed.month && year === lastDisplayed.year
      ? `${monthLabelFor(month)} ${year}`
      : year === lastDisplayed.year
        ? `${monthLabelFor(month)} – ${monthLabelFor(
            lastDisplayed.month,
          )} ${lastDisplayed.year}`
        :
          `${monthLabelFor(month)} ${year} – ${monthLabelFor(
            lastDisplayed.month,
          )} ${lastDisplayed.year}`;

  const weekdayOrder = Array.from(
    { length: 7 },
    (_, index) => (index + weekStartsOn) % 7,
  );

  const instructionsId = React.useId();

  return (
    <div
      className={cn(
        "ui-date-picker",
        multiMonth && "ui-date-picker--multi",
        className,
      )}
    >
      <div className="ui-date-picker__header">
        <button
          type="button"
          className="ui-date-picker__nav"
          aria-label="Previous month"
          disabled={!onMonthChange}
          onClick={() => navigate(-1)}
        >
          <ChevronLeftIcon size={16} />
        </button>
        <span className="ui-date-picker__title">{headerTitle}</span>
        <button
          type="button"
          className="ui-date-picker__nav"
          aria-label="Next month"
          disabled={!onMonthChange}
          onClick={() => navigate(1)}
        >
          <ChevronRightIcon size={16} />
        </button>
      </div>
      <p id={instructionsId} className="ui-visually-hidden">
        Use the arrow keys to move between dates and Enter to select.
      </p>
      <div className="ui-date-picker__months">
        {displayedMonths.map((displayed) => {
          const weeks = buildWeeks(
            displayed.year,
            displayed.month,
            weekStartsOn,
          );
          const monthLabel = `${monthLabelFor(displayed.month)} ${displayed.year}`;
          const monthGridKey = gridKey(displayed.year, displayed.month);
          return (
            <div className="ui-date-picker__month" key={monthLabel}>
              <div className="ui-date-picker__month-title" aria-hidden="true">
                {monthLabel}
              </div>
              <div
                role="grid"
                aria-label={monthLabel}
                aria-describedby={instructionsId}
                className="ui-date-picker__grid"
                onKeyDown={handleKeyDown}
              >
                <div role="row" className="ui-date-picker__row">
                  {weekdayOrder.map((weekday) => (
                    <div
                      key={weekday}
                      role="columnheader"
                      aria-label={weekdayLabelFor(weekday)}
                      className="ui-date-picker__weekday"
                    >
                      {weekdayLabelFor(weekday)}
                    </div>
                  ))}
                </div>
                {weeks.map((week, weekIndex) => (
                  <div
                    role="row"
                    className="ui-date-picker__row"
                    key={`${monthLabel}-${weekIndex}`}
                  >
                    {week.map((day) => {
                      const outside = day.getMonth() !== displayed.month;
                      const disabled = isDisabled(day);
                      const inRange =
                        range !== null &&
                        compareDay(day, range.start) >= 0 &&
                        compareDay(day, range.end) <= 0;
                      const rangeStart =
                        range !== null && isSameDay(day, range.start);
                      const rangeEnd =
                        range !== null && isSameDay(day, range.end);
                      const refKey = `${monthGridKey}:${dayKey(day)}`;
                      const isTabStop = refKey === focusTargetKey;
                      const dayLabel = `${dayAccessibilityLabelPrefix}${weekdayLabelFor(
                        day.getDay(),
                      )}, ${monthLabelFor(day.getMonth())} ${day.getDate()}, ${day.getFullYear()}`;
                      return (
                        <button
                          key={refKey}
                          ref={(node) => {
                            if (node) dayRefs.current.set(refKey, node);
                            else dayRefs.current.delete(refKey);
                          }}
                          type="button"
                          role="gridcell"
                          className={cn(
                            "ui-date-picker__day",
                            outside && "ui-date-picker__day--outside",
                            disabled && "ui-date-picker__day--disabled",
                            inRange && "ui-date-picker__day--in-range",
                            rangeStart && "ui-date-picker__day--range-start",
                            rangeEnd && "ui-date-picker__day--range-end",
                            isSelectedDay(day) &&
                              "ui-date-picker__day--selected",
                            isSameDay(day, today) &&
                              "ui-date-picker__day--today",
                          )}
                          aria-label={dayLabel}
                          aria-selected={isSelectedDay(day)}
                          aria-current={
                            isSameDay(day, today) ? "date" : undefined
                          }
                          disabled={disabled}
                          tabIndex={isTabStop && !disabled ? 0 : -1}
                          onClick={() => {
                            setFocusedDate(startOfDay(day));
                            selectDay(day);
                          }}
                        >
                          {day.getDate()}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
