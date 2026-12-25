"use client";

import * as React from "react";
import { cn } from "../cn";
import { ChevronLeftIcon, ChevronRightIcon } from "../foundations/Icons";
import { Button } from "./Button";

export type PaginationAccessibilityLabels = {
  previous?: string;
  next?: string;
};

export type PaginationProps = Omit<React.ComponentProps<"nav">, "color"> & {
  hasPrevious?: boolean;
  onPrevious?: () => void;
  hasNext?: boolean;
  onNext?: () => void;
  previousURL?: string;
  nextURL?: string;
  label?: React.ReactNode;
  accessibilityLabel?: string;
  accessibilityLabels?: PaginationAccessibilityLabels;
  type?: "page" | "table";
  loading?: boolean;
  className?: string;
};

export function Pagination({
  hasPrevious,
  onPrevious,
  hasNext,
  onNext,
  previousURL,
  nextURL,
  label,
  accessibilityLabel = "Pagination",
  accessibilityLabels,
  type = "page",
  loading = false,
  className,
  ...rest
}: PaginationProps) {
  const previousAvailable = hasPrevious ?? previousURL != null;
  const nextAvailable = hasNext ?? nextURL != null;
  const previousUnavailable =
    !previousAvailable || (onPrevious == null && previousURL == null);
  const nextUnavailable =
    !nextAvailable || (onNext == null && nextURL == null);
  const previousLinkBusy = loading && previousURL != null;
  const nextLinkBusy = loading && nextURL != null;
  const size = type === "table" ? "micro" : "slim";

  return (
    <nav
      {...rest}
      aria-label={accessibilityLabel}
      aria-busy={loading || undefined}
      className={cn("ui-pagination", `ui-pagination--${type}`, className)}
    >
      <Button
        variant="tertiary"
        size={size}
        leadingIcon={<ChevronLeftIcon size={16} />}
        accessibilityLabel={accessibilityLabels?.previous ?? "Previous page"}
        disabled={previousUnavailable || previousLinkBusy}
        aria-disabled={loading || undefined}
        tabIndex={previousLinkBusy ? 0 : undefined}
        url={previousURL}
        onClick={
          previousURL == null
            ? () => {
                if (!loading) onPrevious?.();
              }
            : (event) => {
                if (loading) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }
        }
      />
      {label != null && (
        <span className="ui-pagination__label" aria-live="polite" aria-atomic="true">
          {label}
        </span>
      )}
      <Button
        variant="tertiary"
        size={size}
        leadingIcon={<ChevronRightIcon size={16} />}
        accessibilityLabel={accessibilityLabels?.next ?? "Next page"}
        disabled={nextUnavailable || nextLinkBusy}
        aria-disabled={loading || undefined}
        tabIndex={nextLinkBusy ? 0 : undefined}
        url={nextURL}
        onClick={
          nextURL == null
            ? () => {
                if (!loading) onNext?.();
              }
            : (event) => {
                if (loading) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }
        }
      />
    </nav>
  );
}
