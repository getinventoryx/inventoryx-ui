import * as React from "react";
import { cn } from "../cn";

export type PageStackProps = React.ComponentProps<"div"> & {
  animate?: boolean;
};

export function PageStack({
  className,
  animate = false,
  children,
  ...rest
}: PageStackProps) {
  return (
    <div
      {...rest}
      className={cn("ui-page-stack", animate && "ui-stagger", className)}
    >
      {children}
    </div>
  );
}
