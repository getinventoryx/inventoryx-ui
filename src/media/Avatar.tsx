"use client";

import * as React from "react";
import { cn } from "../cn";
import { PersonIcon } from "../foundations/Icons";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export type AvatarTone =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "critical"
  | "info";

export type AvatarProps = Omit<
  React.ComponentProps<"span">,
  "color" | "children"
> & {
  initials?: string;
  source?: string;
  alt?: string;
  size?: AvatarSize;
  tone?: AvatarTone;
  accessibilityLabel?: string;
};

const ICON_SIZE: Record<AvatarSize, number> = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 32,
};

export function Avatar({
  initials,
  source,
  alt,
  size = "md",
  tone = "default",
  accessibilityLabel,
  className,
  ...rest
}: AvatarProps) {
  const [imageFailed, setImageFailed] = React.useState(false);
  React.useEffect(() => setImageFailed(false), [source]);

  const label = accessibilityLabel ?? alt;
  const hasLabel = Boolean(label);
  const showImage = Boolean(source) && !imageFailed;

  return (
    <span
      className={cn(
        "ui-avatar",
        `ui-avatar--size-${size}`,
        `ui-avatar--tone-${tone}`,
        className,
      )}
      role={hasLabel ? "img" : undefined}
      aria-label={hasLabel ? label : undefined}
      {...rest}
    >
      {showImage ? (
        <img
          className="ui-avatar__image"
          src={source}
          alt={hasLabel ? "" : (alt ?? "")}
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : initials ? (
        <span
          className="ui-avatar__initials"
          aria-hidden={hasLabel || undefined}
        >
          {initials}
        </span>
      ) : (
        <PersonIcon size={ICON_SIZE[size]} />
      )}
    </span>
  );
}
