import * as React from "react";
import { cn } from "../cn";

export type PageActionsProps = React.ComponentProps<"div"> & {
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
};

export function PageActions({
  primaryAction,
  secondaryActions,
  className,
  children,
  ...rest
}: PageActionsProps) {
  return (
    <div className={cn("ui-page-actions", className)} {...rest}>
      {secondaryActions ? (
        <div className="ui-page-actions__secondary">{secondaryActions}</div>
      ) : null}
      {children}
      {primaryAction ? (
        <div className="ui-page-actions__primary">{primaryAction}</div>
      ) : null}
    </div>
  );
}
