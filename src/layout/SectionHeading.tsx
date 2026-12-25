import * as React from "react";
import { cn } from "../cn";
import { Heading } from "../typography/Heading";
import { Text } from "../typography/Text";

export type SectionHeadingProps = Omit<
  React.ComponentProps<"div">,
  "color" | "title"
> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  hint?: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h2" | "h3" | "h4";
};

export function SectionHeading({
  title,
  description,
  hint,
  actions,
  level = "h2",
  className,
  ...rest
}: SectionHeadingProps) {
  return (
    <div className={cn("ui-section-heading", className)} {...rest}>
      <div className="ui-section-heading__content">
        <div className="ui-section-heading__title-row">
          <Heading
            as={level}
            variant={level === "h2" ? "headingMd" : "headingSm"}
          >
            {title}
          </Heading>
          {hint != null ? (
            <Text as="span" variant="bodySm" tone="subdued">
              {hint}
            </Text>
          ) : null}
        </div>
        {description != null ? (
          <Text
            as="p"
            variant="bodySm"
            tone="subdued"
            className="ui-section-heading__description"
          >
            {description}
          </Text>
        ) : null}
      </div>
      {actions != null ? (
        <div className="ui-section-heading__actions">{actions}</div>
      ) : null}
    </div>
  );
}
