import * as React from "react";
import { cn } from "../cn";

export type SkeletonTabsProps = Omit<React.ComponentProps<"div">, "color"> & {
  count?: number;
  fitted?: boolean;
  className?: string;
};

export function SkeletonTabs({
  count = 4,
  fitted = false,
  className,
  ...rest
}: SkeletonTabsProps) {
  const tabCount = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 4;

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cn(
        "ui-skeleton-tabs",
        fitted && "ui-skeleton-tabs--fitted",
        className,
      )}
    >
      {Array.from({ length: tabCount }, (_, index) => (
        <div key={index} className="ui-skeleton-tabs__tab">
          <span className="ui-skeleton__bar ui-skeleton-tabs__bar" />
        </div>
      ))}
    </div>
  );
}
