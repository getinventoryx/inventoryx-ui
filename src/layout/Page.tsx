import * as React from "react";
import { cn } from "../cn";
import { Heading } from "../typography/Heading";
import { Text } from "../typography/Text";
import { PageActions } from "./PageActions";

export type PageProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  backAction?: React.ReactNode;
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  fullWidth?: boolean;
  narrowWidth?: boolean;
  titleAs?: "h1" | "h2" | "h3";
  titleMetadata?: React.ReactNode;
  additionalMetadata?: React.ReactNode;
  actionGroups?: React.ReactNode | React.ReactNode[];
  pagination?: React.ReactNode;
  compactTitle?: boolean;
  titleHidden?: boolean;
  animate?: boolean;
};

export function Page({
  title,
  subtitle,
  backAction,
  primaryAction,
  secondaryActions,
  fullWidth = false,
  narrowWidth = false,
  titleAs = "h1",
  titleMetadata,
  additionalMetadata,
  actionGroups,
  pagination,
  compactTitle = false,
  titleHidden = false,
  animate = false,
  className,
  children,
  ...rest
}: PageProps) {
  const hasPageActions = Boolean(primaryAction || secondaryActions);
  const groups =
    actionGroups == null
      ? []
      : Array.isArray(actionGroups)
        ? actionGroups.filter((group) => group != null && group !== false)
        : [actionGroups];
  const hasActions = hasPageActions || groups.length > 0;

  return (
    <div
      className={cn(
        "ui-page",
        fullWidth && "ui-page--full-width",
        !fullWidth && narrowWidth && "ui-page--narrow-width",
        className,
      )}
      {...rest}
    >
      <header className={cn("ui-page__header", animate && "ui-enter")}>
        <div className="ui-page__title-group">
          <div className="ui-page__title-row">
            {backAction ? (
              <div className="ui-page__back">{backAction}</div>
            ) : null}
            <Heading
              as={titleAs}
              variant={compactTitle ? "headingMd" : "headingLg"}
              className={cn(titleHidden && "ui-visually-hidden")}
            >
              {title}
            </Heading>
            {titleMetadata != null ? (
              <span className="ui-page__title-meta">{titleMetadata}</span>
            ) : null}
          </div>
          {subtitle ? (
            <Text as="p" variant="bodyMd" tone="subdued">
              {subtitle}
            </Text>
          ) : null}
          {additionalMetadata != null ? (
            <div className="ui-page__metadata">{additionalMetadata}</div>
          ) : null}
        </div>
        {hasActions ? (
          groups.length > 0 ? (
            <div className="ui-page__action-groups">
              {groups.map((group, index) => (
                <div className="ui-page__action-group" key={index}>
                  {group}
                </div>
              ))}
              {hasPageActions ? (
                <PageActions
                  primaryAction={primaryAction}
                  secondaryActions={secondaryActions}
                />
              ) : null}
            </div>
          ) : (
            <PageActions
              primaryAction={primaryAction}
              secondaryActions={secondaryActions}
            />
          )
        ) : null}
      </header>
      {children ? <div className="ui-page__content">{children}</div> : null}
      {pagination != null ? (
        <div className="ui-page__pagination">{pagination}</div>
      ) : null}
    </div>
  );
}
