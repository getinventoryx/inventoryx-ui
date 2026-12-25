"use client";

import * as React from "react";
import { cn } from "../cn";
import { ImageIcon } from "../foundations/Icons";

export type ThumbnailSize = "xs" | "sm" | "md" | "lg";

const ICON_SIZE: Record<ThumbnailSize, number> = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
};

export type ThumbnailProps = Omit<
  React.ComponentProps<"span">,
  "color" | "children"
> & {
  source?: string;
  alt?: string;
  initials?: string;
  size?: ThumbnailSize;
  rounded?: boolean;
  accessibilityLabel?: string;
};

export function Thumbnail({
  source,
  alt,
  initials,
  size = "md",
  rounded = false,
  accessibilityLabel,
  className,
  ...rest
}: ThumbnailProps) {
  const [imageFailed, setImageFailed] = React.useState(false);
  React.useEffect(() => setImageFailed(false), [source]);

  const label = accessibilityLabel ?? alt;
  const hasLabel = Boolean(label);
  const showImage = Boolean(source) && !imageFailed;

  return (
    <span
      className={cn(
        "ui-thumbnail",
        `ui-thumbnail--size-${size}`,
        rounded && "ui-thumbnail--rounded",
        className,
      )}
      role={hasLabel ? "img" : undefined}
      aria-label={hasLabel ? label : undefined}
      {...rest}
    >
      {showImage ? (
        <img
          className="ui-thumbnail__image"
          src={source}
          alt={hasLabel ? "" : (alt ?? "")}
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : initials ? (
        <span
          className="ui-thumbnail__initials"
          aria-hidden={hasLabel || undefined}
        >
          {initials}
        </span>
      ) : (
        <ImageIcon size={ICON_SIZE[size]} />
      )}
    </span>
  );
}
