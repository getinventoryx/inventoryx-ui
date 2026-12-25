import * as React from "react";
import { cn } from "../cn";

export type Gap =
  | "0"
  | "025"
  | "1"
  | "15"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "8"
  | "10";

export type BoxBackground =
  | "surface"
  | "surface-subdued"
  | "surface-selected"
  | "inverse"
  | "transparent";

export type BoxBorderRadius = "xs" | "sm" | "md" | "lg" | "xl" | "full";

export type BoxBorder = "none" | "base" | "strong" | "subtle";

export type BoxShadow = "none" | "1" | "2" | "3" | "4";

export type BoxElement =
  | "div"
  | "span"
  | "section"
  | "article"
  | "aside"
  | "header"
  | "footer"
  | "nav"
  | "ul"
  | "ol"
  | "li"
  | "fieldset"
  | "legend";

const GAP_TOKENS = [
  "0",
  "025",
  "1",
  "15",
  "2",
  "3",
  "4",
  "5",
  "6",
  "8",
  "10",
] as const satisfies readonly Gap[];

const BACKGROUND_TOKENS = [
  "surface",
  "surface-subdued",
  "surface-selected",
  "inverse",
  "transparent",
] as const satisfies readonly BoxBackground[];

const RADIUS_TOKENS = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "full",
] as const satisfies readonly BoxBorderRadius[];

const BORDER_TOKENS = [
  "none",
  "base",
  "strong",
  "subtle",
] as const satisfies readonly BoxBorder[];

const SHADOW_TOKENS = [
  "none",
  "1",
  "2",
  "3",
  "4",
] as const satisfies readonly BoxShadow[];

function isToken<T extends string>(
  values: readonly T[],
  value: string | undefined,
): value is T {
  return value != null && (values as readonly string[]).includes(value);
}

function tokenClass<T extends string>(
  prefix: string,
  values: readonly T[],
  value: T | undefined,
) {
  return isToken(values, value) ? `${prefix}${value}` : undefined;
}

export type BoxProps = Omit<React.ComponentProps<"div">, "color"> & {
  as?: BoxElement;
  padding?: Gap;
  paddingBlock?: Gap;
  paddingInline?: Gap;
  background?: BoxBackground;
  borderRadius?: BoxBorderRadius;
  border?: BoxBorder;
  shadow?: BoxShadow;
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
};

export function spaceVar(
  value: Gap | undefined,
  fallback?: Gap,
): string | undefined {
  const token = isToken(GAP_TOKENS, value)
    ? value
    : isToken(GAP_TOKENS, fallback)
      ? fallback
      : undefined;
  return token == null ? undefined : `var(--space-${token})`;
}

function dimension(value: string | number | undefined): string | undefined {
  if (value == null) return undefined;
  if (typeof value === "number") {
    return Number.isFinite(value) ? `${value}px` : undefined;
  }
  return value.trim() === "" ? undefined : value;
}

export function Box({
  as: Component = "div",
  padding,
  paddingBlock,
  paddingInline,
  background,
  borderRadius,
  border,
  shadow,
  width,
  minWidth,
  maxWidth,
  className,
  style,
  children,
  ...rest
}: BoxProps) {
  const Element = Component as React.ElementType;

  return (
    <Element
      className={cn(
        "ui-box",
        tokenClass("ui-box--background-", BACKGROUND_TOKENS, background),
        tokenClass("ui-box--radius-", RADIUS_TOKENS, borderRadius),
        tokenClass("ui-box--border-", BORDER_TOKENS, border),
        tokenClass("ui-box--shadow-", SHADOW_TOKENS, shadow),
        className,
      )}
      style={{
        padding: spaceVar(padding),
        paddingBlock: spaceVar(paddingBlock),
        paddingInline: spaceVar(paddingInline),
        width: dimension(width),
        minWidth: dimension(minWidth),
        maxWidth: dimension(maxWidth),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Element>
  );
}
