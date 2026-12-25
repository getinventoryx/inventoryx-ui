import * as React from "react";
import { cn } from "../cn";
import { ChevronRightIcon } from "../foundations/Icons";

export type Breadcrumb = {
  content: React.ReactNode;
  url?: string;
};

export type BreadcrumbsProps = Omit<React.ComponentProps<"nav">, "children"> & {
  breadcrumbs: Breadcrumb[];

  backAction?: React.ReactNode;
};

export function Breadcrumbs({
  breadcrumbs,
  backAction,
  className,
  ...rest
}: BreadcrumbsProps) {
  const { "aria-label": ariaLabel, ...navProps } = rest;
  return (
    <nav
      {...navProps}
      aria-label={ariaLabel ?? "Breadcrumb"}
      className={cn("ui-breadcrumbs", className)}
    >
      {backAction && <div className="ui-breadcrumbs__back">{backAction}</div>}
      <ol className="ui-breadcrumbs__list">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <li key={index} className="ui-breadcrumbs__item">
              {index > 0 && (
                <span className="ui-breadcrumbs__separator" aria-hidden="true">
                  <ChevronRightIcon size={16} />
                </span>
              )}
              {crumb.url && !isLast ? (
                <a href={crumb.url} className="ui-breadcrumbs__link">
                  {crumb.content}
                </a>
              ) : (
                <span
                  className={cn(
                    "ui-breadcrumbs__text",
                    isLast && "ui-breadcrumbs__text--current",
                  )}
                  aria-current={isLast ? "page" : undefined}
                >
                  {crumb.content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
