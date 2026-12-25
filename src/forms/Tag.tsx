"use client";

import * as React from "react";
import { cn } from "../cn";
import { XIcon } from "../foundations/Icons";

export type TagSize = "micro" | "slim" | "medium";
export type TagTone =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "critical"
  | "attention"
  | "new"
  | "magic"
  | "primary"
  | "primary-strong"
  | "primary-solid"
  | "danger"
  | "danger-strong"
  | "new-strong"
  | "info-strong"
  | "success-strong"
  | "warning-strong"
  | "critical-strong"
  | "attention-strong"
  | "read-only"
  | "enabled";

export interface TagProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onClick" | "children"> {
  children: React.ReactNode;
  onRemove?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  size?: TagSize;
  tone?: TagTone;
  url?: string;
}

export function Tag({
  children,
  onRemove,
  onClick,
  disabled = false,
  size = "medium",
  tone = "default",
  url,
  className,
  ...rest
}: TagProps) {
  const classes = cn(
    "ui-tag",
    `ui-tag--${size}`,
    `ui-tag--${tone}`,
    (onClick || url) && !disabled && "ui-tag--interactive",
    disabled && "ui-tag--disabled",
    className,
  );

  const removeLabel =
    typeof children === "string" ? `Remove ${children}` : "Remove";

  const removeButton = onRemove ? (
    <button
      type="button"
      className="ui-tag__remove"
      aria-label={removeLabel}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onRemove();
      }}
    >
      <XIcon size={size === "micro" ? 12 : 14} />
    </button>
  ) : null;

  if (onRemove) {
    const interactiveRoot = Boolean(onClick) && !url && !disabled;
    return (
      <span
        {...rest}
        className={classes}
        role={interactiveRoot ? "button" : undefined}
        tabIndex={interactiveRoot ? 0 : undefined}
        aria-disabled={disabled || undefined}
        onClick={interactiveRoot ? onClick : undefined}
        onKeyDown={(event) => {
          rest.onKeyDown?.(event);
          if (!interactiveRoot) return;

          if (event.defaultPrevented || event.target !== event.currentTarget) {
            return;
          }
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onClick?.();
          }
        }}
      >
        <span className="ui-tag__label">
          {url ? (
            <a
              className="ui-tag__link"
              href={disabled ? undefined : url}
              aria-disabled={disabled || undefined}
              tabIndex={disabled ? -1 : undefined}
              onClick={!disabled && onClick ? () => onClick() : undefined}
            >
              {children}
            </a>
          ) : (
            children
          )}
        </span>
        {removeButton}
      </span>
    );
  }

  if (url) {
    return (
      <a
        {...rest}
        className={classes}
        href={disabled ? undefined : url}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={!disabled && onClick ? () => onClick() : undefined}
      >
        <span className="ui-tag__label">{children}</span>
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        type="button"
        className={classes}
        disabled={disabled}
        onClick={onClick}
      >
        <span className="ui-tag__label">{children}</span>
      </button>
    );
  }

  return (
    <span className={classes} {...rest}>
      <span className="ui-tag__label">{children}</span>
    </span>
  );
}
