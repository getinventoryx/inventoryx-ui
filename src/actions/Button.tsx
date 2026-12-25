import * as React from "react";
import { cn } from "../cn";
import { ChevronDownIcon, ExternalIcon } from "../foundations/Icons";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "plain" | "monochrome-plain";
export type ButtonTone = "default" | "critical" | "success";
export type ButtonSize = "micro" | "slim" | "medium" | "large";

export type ButtonProps = Omit<React.ComponentProps<"button">, "variant" | "tone" | "color"> & {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  motion?: "none" | "underline" | "sheen";
  asChild?: boolean;
  submit?: boolean;
  disclosure?: boolean | "down" | "up" | "select";
  accessibilityLabel?: string;
  pressed?: boolean;
  url?: string;
  external?: boolean;
  children?: React.ReactNode;
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
};

export function Button({
  variant = "primary",
  tone = "default",
  size = "medium",
  fullWidth = false,
  submit = false,
  type,
  loading = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  motion = "none",
  asChild = false,
  disclosure = false,
  accessibilityLabel,
  pressed,
  url,
  external = false,
  children,
  className,
  ref,
  onClick,
  ...rest
}: ButtonProps) {
  const leading = leadingIcon;
  const hasLabel = children != null && children !== false && children !== "";
  const iconOnly = !hasLabel && (leading != null || trailingIcon != null);
  const interactive = !disabled && !loading;

  const classes = cn(
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--size-${size}`,
    motion !== "none" && `ui-button--motion-${motion}`,
    tone !== "default" && `ui-button--tone-${tone}`,
    fullWidth && "ui-button--full-width",
    loading && "ui-button--loading",
    iconOnly && "ui-button--icon-only",
    pressed && "ui-button--pressed",
    className,
  );

  const content = (
    <>
      {loading ? (
        <>
          <span className="ui-button__dots" aria-hidden="true"><i /><i /><i /></span>
          {hasLabel && <span className="ui-button__label">{children}</span>}
        </>
      ) : (
        <>
          {leading != null && <span className="ui-button__icon">{leading}</span>}
          {hasLabel && <span className="ui-button__label">{children}</span>}
          {trailingIcon != null && <span className="ui-button__icon ui-button__icon--trailing">{trailingIcon}</span>}
          {disclosure && (
            <span
              className={cn(
                "ui-button__disclosure",
                (disclosure === "up" || disclosure === "select") && "ui-button__disclosure--up",
              )}
              aria-hidden="true"
            >
              <ChevronDownIcon size={16} />
            </span>
          )}
          {external && url != null && (
            <span className="ui-button__external" aria-hidden="true">
              <ExternalIcon size={16} />
            </span>
          )}
        </>
      )}
      {loading && !hasLabel && accessibilityLabel == null && (
        <span className="ui-visually-hidden">Loading</span>
      )}
    </>
  );

  const shared: Record<string, unknown> = { className: classes };
  if (accessibilityLabel != null) shared["aria-label"] = accessibilityLabel;
  if (loading) shared["aria-busy"] = true;
  if (!interactive) shared["aria-disabled"] = true;
  if (pressed !== undefined) shared["aria-pressed"] = pressed;

  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<
      Record<string, unknown>
    >;
    const childProps = child.props;
    const childOnClick = childProps.onClick as
      | React.MouseEventHandler<HTMLElement>
      | undefined;
    const childClassName =
      typeof childProps.className === "string" ? childProps.className : undefined;

    const needsClickHandler = !interactive || onClick != null || childOnClick != null;
    const cloned: Record<string, unknown> = {
      ...rest,
      ...shared,
      className: cn(classes, childClassName),
    };
    if (needsClickHandler) {
      cloned.onClick = (event: React.MouseEvent<HTMLElement>) => {
        if (!interactive) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event as unknown as React.MouseEvent<HTMLButtonElement>);
        childOnClick?.(event);
      };
    }

    if (ref != null) cloned.ref = ref;

    if (child.type === "button") {
      if (disabled) cloned.disabled = true;
      if (submit) cloned.type = "submit";
    } else if (disabled) {
      cloned.tabIndex = -1;
    }

    return React.cloneElement(child, cloned);
  }

  const needsClickHandler = onClick != null || (loading && !disabled);

  if (url != null) {
    const handleClick =
      onClick != null || (loading && !disabled)
        ? (event: React.MouseEvent<HTMLAnchorElement>) => {
            if (!interactive) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
            onClick?.(event as unknown as React.MouseEvent<HTMLButtonElement>);
          }
        : undefined;

    return (
      <a
        {...(rest as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        {...(shared as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        ref={ref as unknown as React.Ref<HTMLAnchorElement>}
        href={disabled ? undefined : url}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...rest}
      {...(shared as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      ref={ref}
      type={type ?? (submit ? "submit" : "button")}
      disabled={disabled}
      onClick={
        needsClickHandler
          ? (event) => {
              if (!interactive) {
                event.preventDefault();
                event.stopPropagation();
                return;
              }
              onClick?.(event);
            }
          : undefined
      }
    >
      {content}
    </button>
  );
}
