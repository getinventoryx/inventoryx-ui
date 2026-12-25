import * as React from "react";
import { cn } from "../cn";
import { Thumbnail } from "../media/Thumbnail";

export type ProductCellProps = Omit<
  React.ComponentProps<"div">,
  "color" | "title"
> & {
  media?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  imageUrl?: string | null;
  imageAlt?: string;
  initials?: string;
};

function initialsFrom(title: React.ReactNode): string | undefined {
  if (typeof title !== "string") return undefined;
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return undefined;
  const first = Array.from(words[0]);
  const value =
    words.length === 1
      ? first.slice(0, 2).join("")
      : `${first[0]}${Array.from(words[words.length - 1])[0]}`;
  return value.toUpperCase();
}

export function ProductCell({
  media,
  title,
  subtitle,
  actions,
  imageUrl,
  imageAlt,
  initials,
  className,
  ...rest
}: ProductCellProps) {
  const resolvedMedia =
    media !== undefined ? (
      media
    ) : (
      <Thumbnail
        source={imageUrl ?? undefined}
        alt={imageUrl ? (imageAlt ?? "") : undefined}
        initials={initials ?? initialsFrom(title)}
        size="sm"
      />
    );

  return (
    <div className={cn("ui-product-cell", className)} {...rest}>
      {resolvedMedia != null ? (
        <span className="ui-product-cell__media">{resolvedMedia}</span>
      ) : null}
      <span className="ui-product-cell__text">
        <span
          className="ui-product-cell__title"
          title={typeof title === "string" ? title : undefined}
        >
          {title}
        </span>
        {subtitle != null ? (
          <span
            className="ui-product-cell__subtitle"
            title={typeof subtitle === "string" ? subtitle : undefined}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
      {actions != null ? (
        <span className="ui-product-cell__actions">{actions}</span>
      ) : null}
    </div>
  );
}
