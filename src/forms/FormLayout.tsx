import * as React from "react";
import { cn } from "../cn";

export type FormGap = "0" | "025" | "1" | "15" | "2" | "3" | "4" | "5" | "6" | "8" | "10";
export type FormColumns = 1 | 2 | 3 | 4 | 5 | 6;
export type FormLayoutGroupVariant = "blockStack" | "inline" | "columns";

export interface FormLayoutProps extends React.ComponentProps<"div"> {
  children: React.ReactNode;
}

export function FormLayout({ children, className, ...rest }: FormLayoutProps) {
  return (
    <div className={cn("ui-form-layout", className)} {...rest}>
      {children}
    </div>
  );
}

export interface FormLayoutGroupProps
  extends React.ComponentProps<"div"> {
  children: React.ReactNode;

  variant?: FormLayoutGroupVariant;

  columns?: FormColumns;

  condensed?: boolean;

  gap?: FormGap;
}

export function FormLayoutGroup({
  children,
  variant = "blockStack",
  columns = 2,
  condensed = false,
  gap,
  className,
  style,
  ...rest
}: FormLayoutGroupProps) {
  const customStyle: React.CSSProperties = {
    ...style,
    ...(gap ? { "--ui-form-gap": `var(--space-${gap})` } : null),
    ...(variant === "columns" ? { "--ui-form-columns": columns } : null),
  } as React.CSSProperties;

  return (
    <div
      className={cn(
        "ui-form-layout-group",
        `ui-form-layout-group--${variant === "blockStack" ? "block-stack" : variant}`,
        condensed && "ui-form-layout-group--condensed",
        className,
      )}
      style={customStyle}
      {...rest}
    >
      {children}
    </div>
  );
}
