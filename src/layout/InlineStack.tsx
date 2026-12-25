import * as React from "react";
import { cn } from "../cn";
import { spaceVar } from "./Box";
import type { Gap } from "./Box";

export type InlineStackAlign =
  | "start"
  | "center"
  | "end"
  | "space-between"
  | "space-around"
  | "space-evenly";

export type InlineStackBlockAlign =
  | "start"
  | "center"
  | "end"
  | "baseline"
  | "stretch";

export type InlineStackProps = Omit<React.ComponentProps<"div">, "color"> & {
  align?: InlineStackAlign;
  blockAlign?: InlineStackBlockAlign;
  gap?: Gap;
  wrap?: boolean;
  as?: "div" | "span" | "ul" | "ol" | "li";
};

export function InlineStack({
  gap = "2",
  align = "start",
  blockAlign,
  wrap = true,
  as: Component = "div",
  className,
  style,
  children,
  ...rest
}: InlineStackProps) {
  const Element = Component as React.ElementType;
  return (
    <Element
      className={cn(
        "ui-inline-stack",
        wrap ? "ui-inline-stack--wrap" : "ui-inline-stack--nowrap",
        `ui-inline-stack--align-${align}`,
        blockAlign && `ui-inline-stack--block-align-${blockAlign}`,
        className,
      )}
      style={{ gap: spaceVar(gap, "2"), ...style }}
      {...rest}
    >
      {children}
    </Element>
  );
}
