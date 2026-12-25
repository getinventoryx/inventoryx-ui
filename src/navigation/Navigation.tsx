"use client";

import * as React from "react";
import { cn } from "../cn";
import { ChevronDownIcon } from "../foundations/Icons";

export type NavigationItemProps = {
  label: React.ReactNode;
  url?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  selected?: boolean;
  onAction?: () => void;

  items?: NavigationItemProps[];

  depth?: number;
  className?: string;
};

function containsSelected(item: NavigationItemProps): boolean {
  if (item.selected) return true;
  return Boolean(item.items?.some(containsSelected));
}

export function NavigationItem({
  label,
  url,
  icon,
  badge,
  disabled = false,
  selected = false,
  onAction,
  items,
  depth = 0,
  className,
}: NavigationItemProps) {
  const hasChildren = Boolean(items && items.length > 0);
  const selectedInside = hasChildren
    ? Boolean(selected) || Boolean((items ?? []).some(containsSelected))
    : false;
  const [expanded, setExpanded] = React.useState(selectedInside);
  const sublistId = React.useId();

  React.useEffect(() => {
    if (selectedInside) setExpanded(true);
  }, [selectedInside]);

  const toggle = () => setExpanded((value) => !value);

  const handleToggleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      if (!expanded) {
        event.preventDefault();
        setExpanded(true);
      }
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      if (expanded) {
        event.preventDefault();
        setExpanded(false);
      }
    }
  };

  const content = (
    <>
      {icon && (
        <span className="ui-navigation__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="ui-navigation__label">{label}</span>
      {badge && <span className="ui-navigation__badge">{badge}</span>}
    </>
  );

  const linkClass = cn(
    "ui-navigation__link",
    selected && "ui-navigation__link--selected",
    disabled && "ui-navigation__link--disabled",
  );

  return (
    <li
      className={cn("ui-navigation__item", className)}
      data-depth={depth}
    >
      <div className="ui-navigation__row">
        {url ? (
          <a
            href={url}
            className={linkClass}
            aria-current={selected ? "page" : undefined}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : undefined}
            onClick={(event) => {
              if (disabled) {
                event.preventDefault();
                return;
              }
              onAction?.();
            }}
          >
            {content}
          </a>
        ) : (
          <button
            type="button"
            className={linkClass}
            aria-current={selected ? "page" : undefined}
            aria-expanded={hasChildren ? expanded : undefined}
            aria-controls={hasChildren ? sublistId : undefined}
            disabled={disabled}
            onClick={() => {
              if (hasChildren) toggle();
              onAction?.();
            }}
          >
            {content}
          </button>
        )}

        {hasChildren && (
          <button
            type="button"
            className={cn(
              "ui-navigation__toggle",
              expanded && "ui-navigation__toggle--expanded",
            )}
            aria-expanded={expanded}
            aria-controls={sublistId}
            aria-label={
              typeof label === "string" ? `Toggle ${label}` : "Toggle section"
            }
            disabled={disabled}
            onClick={toggle}
            onKeyDown={handleToggleKeyDown}
          >
            <ChevronDownIcon size={16} />
          </button>
        )}
      </div>

      {hasChildren && (
        <div
          id={sublistId}
          className={cn(
            "ui-navigation__sublist-wrapper",
            expanded && "ui-navigation__sublist-wrapper--expanded",
          )}
          aria-hidden={!expanded}
        >
          <ul className="ui-navigation__sublist" inert={!expanded}>
            {items?.map((item, index) => (
              <NavigationItem
                key={item.url ? `${item.url}-${index}` : index}
                {...item}
                depth={depth + 1}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export type NavigationSectionProps = {
  title?: React.ReactNode;
  items: NavigationItemProps[];

  titleAs?: "h2" | "h3";
  className?: string;
};

export function NavigationSection({
  title,
  items,
  titleAs: Title = "h2",
  className,
}: NavigationSectionProps) {
  return (
    <li className={cn("ui-navigation__section", className)}>
      {title && (
        <Title className="ui-navigation__section-title">{title}</Title>
      )}
      <ul className="ui-navigation__items">
        {items.map((item, index) => (
          <NavigationItem
            key={item.url ? `${item.url}-${index}` : index}
            {...item}
          />
        ))}
      </ul>
    </li>
  );
}

export type NavigationProps = Omit<React.ComponentProps<"nav">, "children"> & {
  children?: React.ReactNode;

  accessibilityLabel?: string;
};

export function Navigation({
  children,
  accessibilityLabel,
  className,
  ...rest
}: NavigationProps) {
  const { "aria-label": ariaLabel, ...navProps } = rest;
  return (
    <nav
      {...navProps}
      className={cn("ui-navigation", className)}
      aria-label={accessibilityLabel ?? ariaLabel ?? "Main"}
    >
      <ul className="ui-navigation__list">{children}</ul>
    </nav>
  );
}
