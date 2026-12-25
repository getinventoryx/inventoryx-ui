"use client";

import * as React from "react";
import { cn } from "../cn";

export type ImageRadius = "none" | "sm" | "md" | "lg" | "full";
export type ImageFit = "cover" | "contain";

export type ImageProps = Omit<
  React.ComponentProps<"img">,
  "src" | "alt" | "loading" | "decoding" | "width" | "height"
> & {
  source: string;
  alt: string;
  width?: string | number;
  height?: string | number;
  rounded?: ImageRadius;
  fit?: ImageFit;
  loading?: "lazy" | "eager";
  decoding?: "sync" | "async" | "auto";
  objectPosition?: React.CSSProperties["objectPosition"];
  fallback?: React.ReactNode;
  onError?: React.ReactEventHandler<HTMLImageElement>;
};

export function Image({
  source,
  alt,
  width,
  height,
  rounded = "none",
  fit = "cover",
  loading = "lazy",
  decoding = "async",
  objectPosition,
  fallback,
  className,
  style,
  onError,
  ...rest
}: ImageProps) {
  const [imageFailed, setImageFailed] = React.useState(false);
  React.useEffect(() => setImageFailed(false), [source]);

  if (imageFailed && fallback !== undefined) {
    return <>{fallback}</>;
  }

  return (
    <img
      className={cn(
        "ui-image",
        `ui-image--rounded-${rounded}`,
        `ui-image--fit-${fit}`,
        className,
      )}
      src={source}
      alt={alt}
      width={typeof width === "number" ? width : undefined}
      height={typeof height === "number" ? height : undefined}
      loading={loading}
      decoding={decoding}
      style={{ width, height, objectPosition, ...style }}
      onError={(event) => {
        onError?.(event);
        if (fallback !== undefined) setImageFailed(true);
      }}
      {...rest}
    />
  );
}
