"use client";

import * as React from "react";
import { cn } from "../cn";

export type ActionListItem = {

  id?: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  onAction?: () => void;
  destructive?: boolean;
  disabled?: boolean;
  helpText?: React.ReactNode;

  selected?: boolean;
  badge?: React.ReactNode;

  url?: string;

  external?: boolean;
};

export type ActionListSection = {
  title?: React.ReactNode;
  items: ActionListItem[];
};

export type ActionListProps = Omit<React.ComponentProps<"div">, "children"> & {

  items?: ActionListItem[];

  sections?: ActionListSection[];

  onAction?: (id?: string) => void;

  accessibilityLabel?: string;
};

export function ActionList({
  items,
  sections,
  onAction,
  accessibilityLabel,
  className,
  onKeyDown,
  ...rest
}: ActionListProps) {
  const { "aria-label": ariaLabel, ...containerProps } = rest;
  const grouped = Boolean(sections);
  const flatItems = React.useMemo<ActionListItem[]>(
    () => (sections ? sections.flatMap((section) => section.items) : (items ?? [])),
    [items, sections],
  );

  const itemRefs = React.useRef<Array<HTMLElement | null>>([]);
  const [focusedIndex, setFocusedIndex] = React.useState(() => {
    const firstEnabled = flatItems.findIndex((item) => !item.disabled);
    return firstEnabled === -1 ? 0 : firstEnabled;
  });

  React.useEffect(() => {
    setFocusedIndex((current) => {
      if (
        current >= 0 &&
        current < flatItems.length &&
        !flatItems[current]?.disabled
      ) {
        return current;
      }
      const firstEnabled = flatItems.findIndex((item) => !item.disabled);
      return firstEnabled === -1 ? 0 : firstEnabled;
    });
  }, [flatItems]);

  const activate = (item: ActionListItem) => {
    if (item.disabled) return;
    item.onAction?.();
    onAction?.(item.id);
  };

  const focusAt = (index: number, direction: 1 | -1 = 1) => {
    const length = flatItems.length;
    if (length === 0) return;

    let next = ((index % length) + length) % length;
    let guard = 0;
    while (flatItems[next]?.disabled && guard < length) {
      next = (next + direction + length) % length;
      guard += 1;
    }
    setFocusedIndex(next);
    itemRefs.current[next]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusAt(focusedIndex + 1, 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusAt(focusedIndex - 1, -1);
        break;
      case "Home":
        event.preventDefault();
        focusAt(0, 1);
        break;
      case "End":
        event.preventDefault();
        focusAt(flatItems.length - 1, -1);
        break;
      case "Enter":
      case " ": {
        const item = flatItems[focusedIndex];
        if (!item) break;
        if (item.disabled) {
          event.preventDefault();
          break;
        }
        if (event.repeat) {
          event.preventDefault();
          break;
        }
        if (item.url) {

          if (event.key === " ") event.preventDefault();
          break;
        }
        event.preventDefault();
        activate(item);
        break;
      }
      default:
        break;
    }
  };

  let cursor = -1;
  const renderItem = (item: ActionListItem) => {
    cursor += 1;
    const index = cursor;
    const selected = item.selected ?? false;
    const itemClass = cn(
      "ui-action-list__item",
      item.destructive && "ui-action-list__item--destructive",
      selected && "ui-action-list__item--active",
      item.disabled && "ui-action-list__item--disabled",
    );
    const role = grouped ? "option" : "menuitem";
    const tabIndex = index === focusedIndex && !item.disabled ? 0 : -1;
    const onFocus = () => setFocusedIndex(index);
    const onClick = (event: React.MouseEvent<HTMLElement>) => {
      if (item.disabled) {
        event.preventDefault();
        return;
      }
      activate(item);
    };
    const body = (
      <>
        {item.icon && (
          <span className="ui-action-list__icon" aria-hidden="true">
            {item.icon}
          </span>
        )}
        <span className="ui-action-list__content">
          <span className="ui-action-list__label">{item.content}</span>
          {item.helpText && (
            <span className="ui-action-list__help">{item.helpText}</span>
          )}
        </span>
        {item.badge && (
          <span className="ui-action-list__badge">{item.badge}</span>
        )}
      </>
    );

    return (
      <li key={item.id ?? index} role="presentation">
        {item.url ? (
          <a
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className={itemClass}
            href={item.url}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            role={role}
            tabIndex={tabIndex}
            aria-selected={grouped ? selected : undefined}
            aria-current={!grouped && selected ? "true" : undefined}
            aria-disabled={item.disabled || undefined}
            onClick={onClick}
            onFocus={onFocus}
          >
            {body}
          </a>
        ) : (
          <button
            type="button"
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className={itemClass}
            role={role}
            tabIndex={tabIndex}
            aria-selected={grouped ? selected : undefined}
            aria-current={!grouped && selected ? "true" : undefined}
            aria-disabled={item.disabled || undefined}
            disabled={item.disabled}
            onClick={onClick}
            onFocus={onFocus}
          >
            {body}
          </button>
        )}
      </li>
    );
  };

  return (
    <div
      {...containerProps}
      className={cn("ui-action-list", className)}
      role={grouped ? "listbox" : "menu"}
      aria-label={accessibilityLabel ?? ariaLabel ?? "Actions"}
      aria-orientation="vertical"
      onKeyDown={handleKeyDown}
    >
      {sections ? (
        sections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="ui-action-list__section"
            role="group"
            aria-label={typeof section.title === "string" ? section.title : undefined}
          >
            {section.title && (
              <div className="ui-action-list__section-title" role="presentation">
                {section.title}
              </div>
            )}
            <ul className="ui-action-list__items" role="presentation">
              {section.items.map(renderItem)}
            </ul>
          </div>
        ))
      ) : (
        <ul className="ui-action-list__items" role="presentation">
          {(items ?? []).map(renderItem)}
        </ul>
      )}
    </div>
  );
}
