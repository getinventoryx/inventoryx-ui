"use client";

import * as React from "react";
import { cn } from "../cn";

export type CalloutCardHeading = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type CalloutCardProps = Omit<React.ComponentProps<"section">, "title" | "color"> & {
  title: React.ReactNode;
  children?: React.ReactNode;
  illustration?: React.ReactNode;
  primaryAction?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  headingAs?: CalloutCardHeading;
  className?: string;
};

export function CalloutCard({
  title,
  children,
  illustration,
  primaryAction,
  secondaryAction,
  headingAs = "h3",
  className,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: CalloutCardProps) {
  const titleId = React.useId();

  return (
    <section
      {...rest}
      aria-labelledby={ariaLabelledBy ?? titleId}
      className={cn("ui-callout-card", className)}
    >
      <div className="ui-callout-card__content">
        {React.createElement(
          headingAs,
          { id: titleId, className: "ui-callout-card__title" },
          title,
        )}
        {children != null && <div className="ui-callout-card__body">{children}</div>}
        {(primaryAction != null || secondaryAction != null) && (
          <div className="ui-callout-card__actions">
            {primaryAction}
            {secondaryAction}
          </div>
        )}
      </div>
      {illustration != null && (
        <div className="ui-callout-card__illustration" aria-hidden="true">
          {illustration}
        </div>
      )}
    </section>
  );
}
