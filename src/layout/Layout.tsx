import * as React from "react";
import { cn } from "../cn";

export type LayoutSectionVariant =
  | "oneHalf"
  | "oneThird"
  | "twoThirds"
  | "fullWidth";

const variantClass: Record<LayoutSectionVariant, string> = {
  oneHalf: "ui-layout__section--one-half",
  oneThird: "ui-layout__section--one-third",
  twoThirds: "ui-layout__section--two-thirds",
  fullWidth: "ui-layout__section--full-width",
};

export type LayoutProps = React.ComponentProps<"div">;

export function Layout({ className, children, ...rest }: LayoutProps) {
  return (
    <div className={cn("ui-layout", className)} {...rest}>
      {children}
    </div>
  );
}

export type LayoutSectionProps = React.ComponentProps<"div"> & {
  variant?: LayoutSectionVariant;
  secondary?: boolean;
};

export function LayoutSection({
  variant = "fullWidth",
  secondary = false,
  className,
  children,
  ...rest
}: LayoutSectionProps) {
  return (
    <div
      className={cn(
        "ui-layout__section",
        variantClass[variant],
        secondary && "ui-layout__section--secondary",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
