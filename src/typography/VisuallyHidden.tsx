import * as React from "react";
import { cn } from "../cn";

export type VisuallyHiddenProps<
  As extends React.ElementType = "span",
> = {
  as?: As;
  focusable?: boolean;
} & Omit<React.ComponentPropsWithRef<As>, "color">;

export function VisuallyHidden<As extends React.ElementType = "span">({
  as,
  focusable = false,
  className,
  ...rest
}: VisuallyHiddenProps<As>) {
  const Component = (as ?? "span") as React.ElementType;

  return (
    <Component
      className={cn(
        "ui-visually-hidden",
        focusable && "ui-visually-hidden--focusable",
        className,
      )}
      {...rest}
    />
  );
}
