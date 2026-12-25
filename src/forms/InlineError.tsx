import * as React from "react";
import { cn } from "../cn";
import { AlertCircleIcon } from "../foundations/Icons";

export interface InlineErrorProps
  extends Omit<React.ComponentProps<"p">, "children"> {
  message: string | React.ReactNode;

  fieldId?: string;
}

export function InlineError({
  message,
  fieldId,
  className,
  ...rest
}: InlineErrorProps) {
  if (message === null || message === undefined || message === false || message === "")
    return null;

  return (
    <p
      id={fieldId}
      role="alert"
      className={cn("ui-inline-error", className)}
      {...rest}
    >
      <AlertCircleIcon size={16} />
      <span>{message}</span>
    </p>
  );
}
