import * as React from "react";
import { cn } from "../cn";
import { spaceVar } from "./Box";
import type { Gap } from "./Box";

export type BleedProps = Omit<React.ComponentProps<"div">, "color"> & {
  marginInline?: Gap;
  marginBlock?: Gap;
  marginBlockStart?: Gap;
  marginBlockEnd?: Gap;
  marginInlineStart?: Gap;
  marginInlineEnd?: Gap;
};

function bleed(token: Gap | undefined): string | undefined {
  const value = spaceVar(token);
  return value == null ? undefined : `calc(${value} * -1)`;
}

export function Bleed({
  marginInline,
  marginBlock,
  marginBlockStart,
  marginBlockEnd,
  marginInlineStart,
  marginInlineEnd,
  className,
  style,
  children,
  ...rest
}: BleedProps) {
  const bleedStyle: React.CSSProperties = {};
  const assign = (
    key:
      | "marginInline"
      | "marginBlock"
      | "marginBlockStart"
      | "marginBlockEnd"
      | "marginInlineStart"
      | "marginInlineEnd",
    token: Gap | undefined,
  ) => {
    const value = bleed(token);
    if (value !== undefined) bleedStyle[key] = value;
  };

  assign("marginInline", marginInline);
  assign("marginBlock", marginBlock);
  assign("marginBlockStart", marginBlockStart);
  assign("marginBlockEnd", marginBlockEnd);
  assign("marginInlineStart", marginInlineStart);
  assign("marginInlineEnd", marginInlineEnd);

  return (
    <div
      className={cn("ui-bleed", className)}
      style={{ ...bleedStyle, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
