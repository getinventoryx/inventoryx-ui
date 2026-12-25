import * as React from "react";
import { cn } from "../cn";

export type SkeletonBodyTextProps = Omit<React.ComponentProps<"div">, "color"> & {
  lines?: number;
  className?: string;
};

export function SkeletonBodyText({ lines = 3, className, ...rest }: SkeletonBodyTextProps) {
  const lineCount = Number.isFinite(lines) ? Math.max(1, Math.floor(lines)) : 3;

  return (
    <div {...rest} aria-hidden="true" className={cn("ui-skeleton-body-text", className)}>
      {Array.from({ length: lineCount }, (_, index) => (
        <span key={index} className="ui-skeleton__bar ui-skeleton-body-text__line" />
      ))}
    </div>
  );
}

export type SkeletonDisplayTextSize = "small" | "medium" | "large" | "extra-large";

export type SkeletonDisplayTextProps = Omit<React.ComponentProps<"div">, "color"> & {
  size?: SkeletonDisplayTextSize;
  className?: string;
};

const DISPLAY_SIZES = new Set<SkeletonDisplayTextSize>([
  "small",
  "medium",
  "large",
  "extra-large",
]);

export function SkeletonDisplayText({
  size = "medium",
  className,
  ...rest
}: SkeletonDisplayTextProps) {
  const resolvedSize = DISPLAY_SIZES.has(size) ? size : "medium";

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cn(
        "ui-skeleton-display-text",
        `ui-skeleton-display-text--${resolvedSize}`,
        className,
      )}
    >
      <span className="ui-skeleton__bar ui-skeleton-display-text__bar" />
    </div>
  );
}

export type SkeletonThumbnailSize = "xs" | "sm" | "md" | "lg";

const THUMB_ALIAS: Record<SkeletonThumbnailSize, "small" | "medium" | "large"> = {
  xs: "small",
  sm: "small",
  md: "medium",
  lg: "large",
};

export type SkeletonThumbnailProps = Omit<React.ComponentProps<"div">, "color"> & {
  size?: SkeletonThumbnailSize;
  className?: string;
};

export function SkeletonThumbnail({
  size = "md",
  className,
  ...rest
}: SkeletonThumbnailProps) {
  const resolvedSize = THUMB_ALIAS[size] ?? "medium";

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cn("ui-skeleton-thumbnail", `ui-skeleton-thumbnail--${resolvedSize}`, className)}
    >
      <span className="ui-skeleton__bar ui-skeleton-thumbnail__box" />
    </div>
  );
}

export type SkeletonPageProps = Omit<React.ComponentProps<"div">, "color"> & {
  showTitle?: boolean;
  children?: React.ReactNode;
  className?: string;
};

export function SkeletonPage({ showTitle = true, children, className, ...rest }: SkeletonPageProps) {
  return (
    <div {...rest} aria-hidden="true" className={cn("ui-skeleton-page", className)}>
      {showTitle && (
        <div className="ui-skeleton-page__header">
          <span className="ui-skeleton__bar ui-skeleton-page__title" />
        </div>
      )}
      <div className="ui-skeleton-page__content">{children}</div>
    </div>
  );
}
