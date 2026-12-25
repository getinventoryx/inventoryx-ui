import * as React from "react";
import { cn } from "../cn";
import type { TextAlignment, TextTone } from "./Text";

export type HeadingVariant =
  | "headingSm"
  | "headingMd"
  | "headingLg"
  | "headingXl"
  | "heading2xl";

export type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

const variantClass: Record<HeadingVariant, string> = {
  headingSm: "ui-heading--heading-sm",
  headingMd: "ui-heading--heading-md",
  headingLg: "ui-heading--heading-lg",
  headingXl: "ui-heading--heading-xl",
  heading2xl: "ui-heading--heading-2xl",
};

const toneClass: Record<TextTone, string> = {
  default: "ui-heading--tone-default",
  subdued: "ui-heading--tone-subdued",
  strong: "ui-heading--tone-strong",
  success: "ui-heading--tone-success",
  warning: "ui-heading--tone-warning",
  critical: "ui-heading--tone-critical",
  info: "ui-heading--tone-info",
  inverse: "ui-heading--tone-inverse",
  caution: "ui-heading--tone-caution",
  magic: "ui-heading--tone-magic",
};

export type HeadingProps<As extends HeadingElement = "h2"> = {
  as?: As;
  variant: HeadingVariant;
  tone?: TextTone;
  alignment?: TextAlignment;
} & Omit<React.ComponentPropsWithRef<As>, "color">;

export function Heading<As extends HeadingElement = "h2">({
  as,
  variant,
  tone = "default",
  alignment,
  className,
  ...rest
}: HeadingProps<As>) {
  const Component = (as ?? "h2") as React.ElementType;

  return (
    <Component
      className={cn(
        "ui-heading",
        variantClass[variant],
        toneClass[tone],
        alignment && `ui-heading--align-${alignment}`,
        className,
      )}
      {...rest}
    />
  );
}
