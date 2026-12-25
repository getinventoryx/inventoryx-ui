import * as React from "react";
import { cn } from "../cn";

export type TextContainerSpacing = "tight" | "loose";

export type TextContainerProps = Omit<React.ComponentProps<"div">, "color"> & {
  spacing?: TextContainerSpacing;
  children?: React.ReactNode;
};

export function TextContainer({
  spacing,
  className,
  children,
  ...rest
}: TextContainerProps) {
  return (
    <div
      className={cn(
        "ui-text-container",
        spacing && `ui-text-container--${spacing}`,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
