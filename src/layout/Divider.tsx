import * as React from "react";
import { cn } from "../cn";

export type DividerBorderColor = "base" | "strong" | "subtle";
export type DividerBleed = "none" | "xs" | "sm" | "md" | "lg";

export type DividerProps = React.ComponentProps<"hr"> & {
  borderColor?: DividerBorderColor;
  bleed?: DividerBleed;
};

export function Divider({
  borderColor = "base",
  bleed = "none",
  className,
  ...rest
}: DividerProps) {
  return (
    <hr
      className={cn(
        "ui-divider",
        `ui-divider--color-${borderColor}`,
        bleed !== "none" && `ui-divider--bleed-${bleed}`,
        className,
      )}
      {...rest}
    />
  );
}
