import * as React from "react";
import { cn } from "../cn";
import { spaceVar } from "./Box";
import type { Gap } from "./Box";

export type BlockStackAlign =
  | "start"
  | "center"
  | "end"
  | "space-between"
  | "space-around"
  | "space-evenly";

export type BlockStackInlineAlign =
  | "start"
  | "center"
  | "end"
  | "baseline"
  | "stretch";

export type BlockStackProps = Omit<React.ComponentProps<"div">, "color"> & {
  align?: BlockStackAlign;
  inlineAlign?: BlockStackInlineAlign;
  gap?: Gap;
  as?: "div" | "span" | "ul" | "ol" | "li" | "fieldset";
};

export function BlockStack({
  gap = "2",
  align = "start",
  inlineAlign,
  as: Component = "div",
  className,
  style,
  children,
  ...rest
}: BlockStackProps) {
  const Element = Component as React.ElementType;
  return (
    <Element
      className={cn(
        "ui-block-stack",
        `ui-block-stack--align-${align}`,
        inlineAlign && `ui-block-stack--inline-align-${inlineAlign}`,
        className,
      )}
      style={{ gap: spaceVar(gap, "2"), ...style }}
      {...rest}
    >
      {children}
    </Element>
  );
}
