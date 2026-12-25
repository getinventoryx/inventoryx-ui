"use client";

import * as React from "react";
import { cn } from "../cn";
import { Button } from "../actions/Button";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  InfoIcon,
  WarningIcon,
  XIcon,
} from "../foundations/Icons";

export type BannerTone =
  | "info"
  | "success"
  | "warning"
  | "critical"
  | "danger";
export type BannerAppearance = "tinted" | "accent" | "outline" | "solid";

export type BannerAction = {
  content: React.ReactNode;
  onAction?: () => void;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export type BannerProps = Omit<React.ComponentProps<"div">, "title" | "color"> & {
  tone?: BannerTone;
  appearance?: BannerAppearance;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode | BannerAction;
  secondaryAction?: React.ReactNode | BannerAction;
  dismissible?: boolean;
  onDismiss?: () => void;
  children?: React.ReactNode;
  className?: string;
};

const TONES = new Set<BannerTone>([
  "info",
  "success",
  "warning",
  "critical",
  "danger",
]);

function isBannerAction(value: React.ReactNode | BannerAction): value is BannerAction {
  return (
    typeof value === "object" &&
    value !== null &&
    !React.isValidElement(value) &&
    "content" in value
  );
}

export function Banner({
  tone = "info",
  appearance = "accent",
  title,
  icon,
  action,
  secondaryAction,
  dismissible = false,
  onDismiss,
  children,
  className,
  role,
  "aria-live": ariaLive,
  "aria-atomic": ariaAtomic,
  ...rest
}: BannerProps) {
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissible && dismissed) return null;

  const resolvedTone = TONES.has(tone) ? tone : "info";

  const isUrgent = resolvedTone === "critical" || resolvedTone === "danger";

  const defaultIcon =
    resolvedTone === "success" ? (
      <CheckCircleIcon size={20} />
    ) : resolvedTone === "warning" ? (
      <WarningIcon size={20} />
    ) : resolvedTone === "critical" || resolvedTone === "danger" ? (
      <AlertCircleIcon size={20} />
    ) : (
      <InfoIcon size={20} />
    );

  const resolvedIcon = icon === undefined ? defaultIcon : icon;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      {...rest}
      role={role ?? (isUrgent ? "alert" : "status")}
      aria-live={ariaLive ?? (isUrgent ? "assertive" : "polite")}
      aria-atomic={ariaAtomic ?? true}
      className={cn(
        "ui-banner",
        `ui-banner--${resolvedTone}`,
        `ui-banner--appearance-${appearance}`,
        className,
      )}
    >
      {resolvedIcon != null && (
        <span className="ui-banner__icon" aria-hidden="true">
          {resolvedIcon}
        </span>
      )}
      <div className="ui-banner__content">
        {title != null && <p className="ui-banner__title">{title}</p>}
        {children != null && <div className="ui-banner__description">{children}</div>}
      </div>
      {(action != null || secondaryAction != null || dismissible) && (
        <div className="ui-banner__actions">
          {isBannerAction(secondaryAction) ? (
            <Button
              size="slim"
              variant={appearance === "solid" ? "monochrome-plain" : "tertiary"}
              onClick={secondaryAction.onAction}
              loading={secondaryAction.loading}
              disabled={secondaryAction.disabled}
              accessibilityLabel={secondaryAction.accessibilityLabel}
            >
              {secondaryAction.content}
            </Button>
          ) : (
            secondaryAction
          )}
          {isBannerAction(action) ? (
            <Button
              size="slim"
              variant="secondary"
              tone={
                (resolvedTone === "critical" || resolvedTone === "danger") &&
                appearance !== "solid"
                  ? "critical"
                  : "default"
              }
              onClick={action.onAction}
              loading={action.loading}
              disabled={action.disabled}
              accessibilityLabel={action.accessibilityLabel}
            >
              {action.content}
            </Button>
          ) : (
            action
          )}
          {dismissible && (
            <button
              type="button"
              className="ui-banner__dismiss"
              aria-label="Dismiss notification"
              onClick={handleDismiss}
            >
              <XIcon size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
