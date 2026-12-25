import * as React from "react";
import { cn } from "../cn";

export interface LabelProps
  extends Omit<React.ComponentProps<"label">, "htmlFor"> {
  children: React.ReactNode;

  id?: string;

  htmlFor?: string;

  hidden?: boolean;

  requiredIndicator?: boolean;
}

export function Label({
  children,
  id,
  htmlFor,
  hidden = false,
  requiredIndicator = false,
  className,
  ...rest
}: LabelProps) {
  return (
    <label
      id={id}
      htmlFor={htmlFor ?? id}
      className={cn(
        "ui-label",
        requiredIndicator && "ui-label--required",
        hidden && "ui-visually-hidden",
        className,
      )}
      {...rest}
    >
      {children}
      {requiredIndicator ? (
        <>
          <span className="ui-label__required" aria-hidden="true">
            *
          </span>
          <span className="ui-visually-hidden"> (required)</span>
        </>
      ) : null}
    </label>
  );
}
