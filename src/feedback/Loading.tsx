"use client";

import * as React from "react";
import { cn } from "../cn";
import { Spinner } from "./Spinner";

export type LoadingProps = Omit<React.ComponentProps<"div">, "title" | "color"> & {
  title?: React.ReactNode;
  accessibilityLabel?: string;
  children?: React.ReactNode;
  className?: string;
};

export function Loading({
  title,
  accessibilityLabel,
  children,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: LoadingProps) {
  const titleId = React.useId();
  const hasTitle = title != null;

  return (
    <div
      {...rest}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={accessibilityLabel ?? ariaLabel ?? (hasTitle ? undefined : "Loading")}
      aria-labelledby={
        hasTitle && accessibilityLabel == null && ariaLabel == null
          ? (ariaLabelledBy ?? titleId)
          : ariaLabelledBy
      }
      className={cn("ui-loading", className)}
    >
      <Spinner size="large" announce={false} />
      {hasTitle && (
        <p id={titleId} className="ui-loading__title">
          {title}
        </p>
      )}
      {children != null && <div className="ui-loading__content">{children}</div>}
    </div>
  );
}
