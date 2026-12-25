import * as React from "react";
import { cn } from "../cn";
import { Heading } from "../typography/Heading";
import { Text } from "../typography/Text";

export type CardElevation = "none" | "1" | "2" | "3";

export type CardProps = Omit<React.ComponentProps<"div">, "color"> & {
  selected?: boolean;
  elevation?: CardElevation;
};

const ELEVATIONS = new Set<CardElevation>(["none", "1", "2", "3"]);

export function Card({
  className,
  selected = false,
  elevation,
  children,
  ...rest
}: CardProps) {
  const resolvedElevation =
    elevation && ELEVATIONS.has(elevation) ? elevation : undefined;

  return (
    <div
      className={cn(
        "ui-card",
        selected && "ui-card--selected",
        resolvedElevation && `ui-card--elevation-${resolvedElevation}`,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export type CardHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h2" | "h3" | "h4";
};

export function CardHeader({
  title,
  actions,
  level = "h2",
  className,
  children,
  ...rest
}: CardHeaderProps) {
  return (
    <div className={cn("ui-card__header", className)} {...rest}>
      <div className="ui-card__header-content">
        <Heading as={level} variant="headingSm">
          {title}
        </Heading>
        {children}
      </div>
      {actions ? <div className="ui-card__actions">{actions}</div> : null}
    </div>
  );
}

export type CardSectionProps = Omit<
  React.ComponentProps<"section">,
  "title"
> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h3" | "h4" | "h5";
  flush?: boolean;
};

export function CardSection({
  title,
  description,
  actions,
  level = "h3",
  flush = false,
  className,
  children,
  ...rest
}: CardSectionProps) {
  const hasHeading = Boolean(title || description || actions);

  return (
    <section
      className={cn(
        "ui-card__section",
        flush && "ui-card__section--flush",
        className,
      )}
      {...rest}
    >
      {hasHeading ? (
        <div className="ui-card__section-header">
          <div className="ui-card__header-content">
            {title ? (
              <Heading as={level} variant="headingSm">
                {title}
              </Heading>
            ) : null}
            {description ? (
              <Text as="p" variant="bodySm" tone="subdued">
                {description}
              </Text>
            ) : null}
          </div>
          {actions ? <div className="ui-card__actions">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export type CardFooterAlign = "start" | "center" | "end" | "space-between";

export type CardFooterProps = React.ComponentProps<"div"> & {
  align?: CardFooterAlign;
};

const footerAlignClass: Record<CardFooterAlign, string> = {
  start: "ui-card__footer--align-start",
  center: "ui-card__footer--align-center",
  end: "ui-card__footer--align-end",
  "space-between": "ui-card__footer--align-space-between",
};

export function CardFooter({
  align = "end",
  className,
  children,
  ...rest
}: CardFooterProps) {
  return (
    <div
      className={cn("ui-card__footer", footerAlignClass[align], className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export type CardButtonProps = Omit<React.ComponentProps<"button">, "color"> & {
  selected?: boolean;
  pressed?: boolean;
};

export function CardButton({
  selected = false,
  pressed,
  className,
  type = "button",
  ...rest
}: CardButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        "ui-card ui-card--interactive",
        selected && "ui-card--selected ui-card--selected-tint",
        className,
      )}
      {...rest}
    />
  );
}
