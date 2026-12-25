import * as React from "react";
import { cn } from "../cn";

export type DescriptionListItemData = {
  id?: string;
  term: React.ReactNode;
  description: React.ReactNode;
};

export type DescriptionListItemProps = React.ComponentProps<"div"> & {
  term: React.ReactNode;
  description: React.ReactNode;
};

export function DescriptionListItem({
  term,
  description,
  className,
  ...rest
}: DescriptionListItemProps) {
  return (
    <div {...rest} className={cn("ui-description-list__item", className)}>
      <dt className="ui-description-list__term">{term}</dt>
      <dd className="ui-description-list__description">{description}</dd>
    </div>
  );
}

export type DescriptionListGap = "0" | "025" | "1" | "15" | "2" | "3" | "4";

export type DescriptionListVariant = "vertical" | "inline";

export type DescriptionListProps = Omit<React.ComponentProps<"dl">, "children"> & {
  items?: DescriptionListItemData[];
  gap?: DescriptionListGap;
  condensed?: boolean;
  variant?: DescriptionListVariant;
  children?: React.ReactNode;
};

export function DescriptionList({
  items,
  gap = "2",
  condensed = false,
  variant = "vertical",
  className,
  children,
  ...rest
}: DescriptionListProps) {
  return (
    <dl
      {...rest}
      className={cn(
        "ui-description-list",
        `ui-description-list--gap-${gap}`,
        `ui-description-list--${variant}`,
        condensed && "ui-description-list--condensed",
        className,
      )}
    >
      {items?.map((item, index) => (
        <DescriptionListItem
          key={item.id ?? index}
          term={item.term}
          description={item.description}
        />
      ))}
      {children}
    </dl>
  );
}
