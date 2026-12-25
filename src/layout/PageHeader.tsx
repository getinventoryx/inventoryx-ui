import * as React from "react";
import { cn } from "../cn";
import { Heading } from "../typography/Heading";
import { Text } from "../typography/Text";
import { PageActions } from "./PageActions";

export type PageHeaderProps = Omit<
  React.ComponentProps<"header">,
  "color" | "title"
> & {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  backAction?: React.ReactNode;
  titleMetadata?: React.ReactNode;
  metadata?: React.ReactNode;
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  actions?: React.ReactNode;
  level?: "h1" | "h2" | "h3";
  compact?: boolean;
  titleHidden?: boolean;
};

export function PageHeader({
  title,
  subtitle,
  backAction,
  titleMetadata,
  metadata,
  primaryAction,
  secondaryActions,
  actions,
  level = "h1",
  compact = false,
  titleHidden = false,
  className,
  ...rest
}: PageHeaderProps) {
  const hasPageActions = Boolean(primaryAction || secondaryActions);
  const hasCustomActions = actions != null && actions !== false;

  return (
    <header className={cn("ui-page-header", className)} {...rest}>
      <div className="ui-page-header__title-group">
        <div className="ui-page-header__title-row">
          {backAction != null ? (
            <span className="ui-page-header__back">{backAction}</span>
          ) : null}
          <Heading
            as={level}
            variant={compact ? "headingMd" : "headingLg"}
            className={cn(
              "ui-page-header__title",
              titleHidden && "ui-visually-hidden",
            )}
          >
            {title}
          </Heading>
          {titleMetadata != null ? (
            <span className="ui-page-header__title-meta">{titleMetadata}</span>
          ) : null}
        </div>
        {subtitle != null ? (
          <Text
            as="p"
            variant="bodyMd"
            tone="subdued"
            className="ui-page-header__subtitle"
          >
            {subtitle}
          </Text>
        ) : null}
        {metadata != null ? (
          <div className="ui-page-header__metadata">{metadata}</div>
        ) : null}
      </div>

      {hasCustomActions || hasPageActions ? (
        <div className="ui-page-header__actions">
          {hasCustomActions ? actions : null}
          {hasPageActions ? (
            <PageActions
              primaryAction={primaryAction}
              secondaryActions={secondaryActions}
            />
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
