import * as React from "react";
import { cn } from "../cn";
import { Card, type CardElevation } from "./Card";
import { SectionHeading } from "./SectionHeading";

export type SectionCardProps = Omit<
  React.ComponentProps<"div">,
  "color" | "title"
> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  hint?: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h2" | "h3" | "h4";
  children?: React.ReactNode;
  bodyClassName?: string;
  elevation?: CardElevation;
  selected?: boolean;
};

export function SectionCard({
  title,
  description,
  hint,
  actions,
  level = "h2",
  children,
  className,
  bodyClassName,
  elevation,
  selected,
  ...rest
}: SectionCardProps) {
  return (
    <Card
      className={cn("ui-section-card", className)}
      elevation={elevation}
      selected={selected}
      {...rest}
    >
      {title != null ? (
        <SectionHeading
          title={title}
          description={description}
          hint={hint}
          actions={actions}
          level={level}
        />
      ) : null}
      {children != null ? (
        <div className={cn("ui-section-card__body", bodyClassName)}>
          {children}
        </div>
      ) : null}
    </Card>
  );
}
