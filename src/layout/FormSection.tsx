import * as React from "react";
import { cn } from "../cn";
import { Card } from "./Card";
import { SectionHeading } from "./SectionHeading";

export type FormSectionProps = Omit<
  React.ComponentProps<"div">,
  "color" | "title"
> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  hint?: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h2" | "h3" | "h4";
  children: React.ReactNode;
  footer?: React.ReactNode;
  footerActions?: React.ReactNode;
};

export function FormSection({
  title,
  description,
  hint,
  actions,
  level = "h2",
  children,
  footer,
  footerActions,
  className,
  ...rest
}: FormSectionProps) {
  return (
    <Card className={cn("ui-form-section", className)} {...rest}>
      <SectionHeading
        title={title}
        description={description}
        hint={hint}
        actions={actions}
        level={level}
      />
      <div className="ui-form-section__body">{children}</div>
      {footer != null || footerActions != null ? (
        <div className="ui-form-section__footer">
          {footer != null ? (
            <div className="ui-form-section__footer-content">{footer}</div>
          ) : null}
          {footerActions != null ? (
            <div className="ui-form-section__footer-actions">
              {footerActions}
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
