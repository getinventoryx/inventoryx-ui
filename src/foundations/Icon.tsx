import * as React from "react";
import { cn } from "../cn";

const SHAPE_TAGS = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);

const normalizedCache = new WeakMap<object, React.ReactNode>();

function normalizeShapes(node: React.ReactNode): React.ReactNode {
  if (node === null || typeof node !== "object") return node;

  const cached = normalizedCache.get(node);
  if (cached !== undefined) return cached;

  let result: React.ReactNode;

  if (Array.isArray(node)) {
    result = node.map((child, index) => {
      const normalized = normalizeShapes(child);
      if (React.isValidElement(normalized) && normalized.key == null) {
        return React.cloneElement(
          normalized as React.ReactElement<Record<string, unknown>>,
          { key: index },
        );
      }
      return normalized;
    });
  } else if (!React.isValidElement(node)) {
    return node;
  } else if (node.type === React.Fragment) {
    result = React.cloneElement(
      node as React.ReactElement<{ children?: React.ReactNode }>,
      undefined,
      normalizeShapes((node.props as { children?: React.ReactNode }).children),
    );
  } else {
    result = node;
    if (typeof node.type === "string") {
      const props = node.props as Record<string, unknown> & { children?: React.ReactNode };
      if (SHAPE_TAGS.has(node.type)) {
        if (props.pathLength === undefined) {
          result = React.cloneElement(node as React.ReactElement<Record<string, unknown>>, {
            pathLength: 1,
          });
        }
      } else if (props.children !== undefined) {
        result = React.cloneElement(
          node as React.ReactElement<{ children?: React.ReactNode }>,
          undefined,
          normalizeShapes(props.children),
        );
      }
    }
  }

  normalizedCache.set(node, result);
  return result;
}

export type IconSize = 16 | 20 | 24 | 32;

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, "color"> & {
  size?: IconSize | number;
  accessibilityLabel?: string;
  motion?: "draw" | "none";
};

export function Icon({ size = 20, accessibilityLabel, motion = "none", className, children, role, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...rest }: IconProps & { children: React.ReactNode }) {
  const shapes = motion === "draw" ? normalizeShapes(children) : children;
  const label = accessibilityLabel ?? ariaLabel;
  const labelled = Boolean(label || ariaLabelledBy);

  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("ui-icon", motion === "draw" && "ui-icon--draw", className)}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...rest}
      role={role ?? (labelled ? "img" : undefined)}
      aria-label={label}
      aria-labelledby={ariaLabelledBy}
      aria-hidden={labelled ? undefined : true}
    >
      {shapes}
    </svg>
  );
}

Icon.displayName = "Icon";

export function createIcon(name: string, content: React.ReactNode) {
  const Component = (props: IconProps) => <Icon {...props}>{content}</Icon>;
  Component.displayName = name;
  return Component;
}
