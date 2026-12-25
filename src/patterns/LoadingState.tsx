import * as React from "react";
import { cn } from "../cn";
import { Card } from "../layout/Card";
import { Spinner } from "../feedback/Spinner";

export type LoadingStateProps = Omit<
  React.ComponentProps<"div">,
  "color" | "title"
> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  spinner?: React.ReactNode;
  action?: React.ReactNode;
  card?: boolean;
};

export function LoadingState({
  title = "Loading",
  description,
  spinner,
  action,
  card = true,
  className,
  ...rest
}: LoadingStateProps) {
  const body = (
    <>
      <div className="ui-loading-state__spinner">
        {spinner ?? (
          <Spinner
            size="large"
            accessibilityLabel={typeof title === "string" ? title : "Loading"}
          />
        )}
      </div>
      {title != null ? (
        <p className="ui-loading-state__title">{title}</p>
      ) : null}
      {description != null ? (
        <p className="ui-loading-state__description">{description}</p>
      ) : null}
      {action != null ? (
        <div className="ui-loading-state__action">{action}</div>
      ) : null}
    </>
  );

  if (card) {
    return (
      <Card
        className={cn("ui-loading-state", className)}
        aria-busy="true"
        {...rest}
      >
        {body}
      </Card>
    );
  }

  return (
    <div
      className={cn("ui-loading-state", className)}
      aria-busy="true"
      {...rest}
    >
      {body}
    </div>
  );
}
