"use client";

import * as React from "react";
import { cn } from "../cn";

export type EmptyStateHeading = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type EmptyStateProps = Omit<React.ComponentProps<"div">, "color" | "title"> & {
  title?: React.ReactNode;
  headingAs?: EmptyStateHeading;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  headingAs = "h2",
  action,
  children,
  className,
  role,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: EmptyStateProps) {
  const titleId = React.useId();
  const hasHeading = title != null && title !== false && title !== "";
  const labelled = hasHeading || Boolean(ariaLabelledBy) || Boolean(ariaLabel);

  return (
    <div
      {...rest}
      role={role ?? (labelled ? "group" : undefined)}
      aria-label={ariaLabel}
      aria-labelledby={hasHeading ? (ariaLabelledBy ?? titleId) : ariaLabelledBy}
      className={cn("ui-empty-state", className)}
    >
      {hasHeading &&
        React.createElement(
          headingAs,
          { id: titleId, className: "ui-empty-state__heading" },
          title,
        )}
      {children != null && <div className="ui-empty-state__body">{children}</div>}
      {action != null && <div className="ui-empty-state__action">{action}</div>}
    </div>
  );
}
