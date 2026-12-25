"use client";

import * as React from "react";
import { cn } from "../cn";

export type LinkProps = Omit<React.ComponentPropsWithoutRef<"a">, "href"> & {
  url?: string;
  external?: boolean;
  component?: React.ElementType;
  accessibilityLabel?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  ref?: React.Ref<HTMLElement>;
};

export type UnstyledLinkProps = LinkProps;

type LinkBaseProps = LinkProps & { styled: boolean };

function mergeRel(rel: unknown): string {
  const parts = new Set<string>();
  if (typeof rel === "string") {
    for (const part of rel.split(/\s+/)) {
      if (part) parts.add(part);
    }
  }
  parts.add("noopener");
  parts.add("noreferrer");
  return [...parts].join(" ");
}

function LinkBase({
  styled,
  url,
  external = false,
  component,
  accessibilityLabel,
  disabled = false,
  children,
  className,
  ref,
  ...rest
}: LinkBaseProps) {
  const Component = (component ?? "a") as React.ElementType;
  const isIntrinsic = typeof Component === "string";
  const rendersAnchor = !isIntrinsic || Component === "a";

  const linkProps: Record<string, unknown> = {
    ...rest,
    ref,
    className: cn(styled ? "ui-link" : "ui-unstyled-link", className),
    "aria-label": accessibilityLabel ?? rest["aria-label"],
  };

  if (disabled) {
    delete linkProps.target;
    if (isIntrinsic) {
      delete linkProps.href;
      delete linkProps.to;
    } else if (url !== undefined) {
      linkProps.href = url;
      linkProps.to = url;
    }
    linkProps["aria-disabled"] = "true";
    linkProps.tabIndex = -1;
    linkProps.onClick = (event: React.MouseEvent<HTMLElement>) => {
      event.preventDefault();
      (rest.onClick as React.MouseEventHandler<HTMLElement> | undefined)?.(event);
    };
  } else {
    if (url !== undefined) {
      if (rendersAnchor) linkProps.href = url;
      if (!isIntrinsic) linkProps.to = url;
    }

    if (external && rendersAnchor) {
      linkProps.target = "_blank";
      linkProps.rel = mergeRel(rest.rel);
    }
  }

  return <Component {...linkProps}>{children}</Component>;
}

export function Link(props: LinkProps) {
  return <LinkBase {...props} styled />;
}

export function UnstyledLink(props: UnstyledLinkProps) {
  return <LinkBase {...props} styled={false} />;
}
