import * as React from "react";
import { cn } from "../cn";

export type TruncateProps = React.ComponentProps<"span">;

export function Truncate({
  className,
  title,
  children,
  ...rest
}: TruncateProps) {
  const resolvedTitle =
    title ?? (typeof children === "string" ? children : undefined);

  return (
    <span
      className={cn("ui-truncate", className)}
      title={resolvedTitle}
      {...rest}
    >
      {children}
    </span>
  );
}
