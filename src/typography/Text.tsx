import * as React from "react";
import { cn } from "../cn";

export type TextVariant =
  | "bodySm"
  | "bodyMd"
  | "bodyLg"
  | "headingSm"
  | "headingMd"
  | "headingLg"
  | "headingXl";

export type TextTone =
  | "default"
  | "subdued"
  | "strong"
  | "success"
  | "warning"
  | "critical"
  | "info"
  | "inverse"
  | "caution"
  | "magic";

export type TextFontWeight = "regular" | "medium" | "semibold" | "bold";

export type TextAlignment = "start" | "center" | "end";

const variantClass: Record<TextVariant, string> = {
  bodySm: "ui-text--body-sm",
  bodyMd: "ui-text--body-md",
  bodyLg: "ui-text--body-lg",
  headingSm: "ui-text--heading-sm",
  headingMd: "ui-text--heading-md",
  headingLg: "ui-text--heading-lg",
  headingXl: "ui-text--heading-xl",
};

const toneClass: Record<TextTone, string> = {
  default: "ui-text--tone-default",
  subdued: "ui-text--tone-subdued",
  strong: "ui-text--tone-strong",
  success: "ui-text--tone-success",
  warning: "ui-text--tone-warning",
  critical: "ui-text--tone-critical",
  info: "ui-text--tone-info",
  inverse: "ui-text--tone-inverse",
  caution: "ui-text--tone-caution",
  magic: "ui-text--tone-magic",
};

export type TextProps<As extends React.ElementType = "p"> = {
  as?: As;
  variant: TextVariant;
  tone?: TextTone;
  fontWeight?: TextFontWeight;
  alignment?: TextAlignment;
  truncate?: boolean;
  breakWord?: boolean;
  numeric?: boolean;
} & Omit<React.ComponentPropsWithRef<As>, "color">;

export function Text<As extends React.ElementType = "p">({
  as,
  variant,
  tone = "default",
  fontWeight,
  alignment,
  truncate = false,
  breakWord = false,
  numeric = false,
  className,
  ...rest
}: TextProps<As>) {
  const Component = (as ?? "p") as React.ElementType;
  const { children, title, ...elementProps } = rest as typeof rest & {
    children?: React.ReactNode;
    title?: string;
  };
  const resolvedTitle =
    title ?? (truncate && typeof children === "string" ? children : undefined);

  return (
    <Component
      {...elementProps}
      title={resolvedTitle}
      className={cn(
        "ui-text",
        variantClass[variant],
        toneClass[tone],
        fontWeight && `ui-text--weight-${fontWeight}`,
        alignment && `ui-text--align-${alignment}`,
        truncate && "ui-text--truncate",
        breakWord && "ui-text--break-word",
        numeric && "ui-text--numeric",
        className,
      )}
    >
      {children}
    </Component>
  );
}
