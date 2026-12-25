import * as React from "react";
import { cn } from "../cn";
import { Button, type ButtonProps, type ButtonSize, type ButtonTone, type ButtonVariant } from "./Button";

export type ButtonGroupProps = Omit<React.ComponentProps<"div">, "color"> & {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  gap?: "0" | "1" | "2";
  segmented?: boolean;
  fullWidth?: boolean;
  children?: React.ReactNode;
  className?: string;
};

export function ButtonGroup({
  variant,
  tone,
  size,
  gap = "1",
  segmented = false,
  fullWidth = false,
  children,
  className,
  ...rest
}: ButtonGroupProps) {
  const items = React.Children.map(children, (child) => {
    if (!React.isValidElement<ButtonProps>(child) || child.type !== Button) return child;
    const childProps = child.props;
    return React.cloneElement(child, {
      variant: childProps.variant ?? variant,
      tone: childProps.tone ?? tone,
      size: childProps.size ?? size,
      fullWidth: childProps.fullWidth ?? fullWidth,
    });
  });

  return (
    <div
      {...rest}
      role="group"
      className={cn(
        "ui-button-group",
        `ui-button-group--gap-${gap}`,
        segmented && "ui-button-group--segmented",
        fullWidth && "ui-button-group--full-width",
        className,
      )}
    >
      {items}
    </div>
  );
}
