import * as React from "react";
import { cn } from "../cn";

export type KeyboardKeySize = "micro" | "slim";

export type KeyboardKeyProps = React.ComponentProps<"kbd"> & {
  size?: KeyboardKeySize;
  accessibilityLabel?: string;
};

export function KeyboardKey({
  size = "slim",
  accessibilityLabel,
  className,
  children,
  ...rest
}: KeyboardKeyProps) {
  return (
    <kbd
      className={cn("ui-keyboard-key", `ui-keyboard-key--${size}`, className)}
      aria-label={accessibilityLabel}
      {...rest}
    >
      {children}
    </kbd>
  );
}
