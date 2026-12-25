"use client";

import * as React from "react";
import { cn } from "../cn";
import {
  useFocusTrap,
  useLayer,
  useMergedRef,
  usePresence,
  useScrollLock,
} from "../hooks";
import { Portal } from "../foundations/Portal";
import { XIcon } from "../foundations/Icons";

export type ModalSize = "small" | "medium" | "large" | "max" | "full-screen";

export type ModalProps = Omit<React.ComponentProps<"div">, "title"> & {

  open: boolean;

  onClose: () => void;
  title?: React.ReactNode;

  primaryAction?: React.ReactNode;

  secondaryActions?: React.ReactNode;

  sectioned?: boolean;
  size?: ModalSize;
  children?: React.ReactNode;

  accessibilityLabel?: string;

  /** Accessible label for the close button (localised by the caller). */
  closeLabel?: string;

  role?: "dialog" | "alertdialog";

  initialFocus?: "first" | "container";
};

export function Modal({
  open,
  onClose,
  title,
  primaryAction,
  secondaryActions,
  sectioned = false,
  size = "medium",
  children,
  accessibilityLabel,
  closeLabel = "Close dialog",
  role = "dialog",
  initialFocus = "container",
  className,
  ref,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: ModalProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(panelRef, ref);
  const titleId = React.useId();
  const presence = usePresence(open, 180);
  const [portalMounted, setPortalMounted] = React.useState(false);

  const mounted = open && presence.present && portalMounted;

  const labelling = title
    ? { "aria-labelledby": titleId }
    : ariaLabelledBy
      ? { "aria-labelledby": ariaLabelledBy }
      : { "aria-label": accessibilityLabel ?? ariaLabel ?? "Dialog" };

  useLayer({ active: open, onDismiss: onClose, refs: [panelRef] });

  useScrollLock(open || presence.present);
  useFocusTrap({ active: mounted, ref: panelRef, initialFocus });

  React.useEffect(() => {
    if (!presence.present) setPortalMounted(false);
  }, [presence.present]);

  const handlePortalMountChange = React.useCallback((isMounted: boolean) => {
    if (isMounted) setPortalMounted(true);
  }, []);

  if (!presence.present) return null;

  const hasFooter = Boolean(primaryAction || secondaryActions);

  return (
    <Portal onMountChange={handlePortalMountChange}>
      <div
        className={cn(
          "ui-modal",
          size === "full-screen" && "ui-modal--full-screen",
        )}
        data-state={presence.state}
      >
        <div
          {...rest}
          ref={mergedRef}
          role={role}
          data-state={presence.state}
          aria-modal="true"
          {...labelling}
          tabIndex={-1}
          className={cn(
            "ui-modal__dialog",
            `ui-modal__dialog--${size}`,
            sectioned && "ui-modal--sectioned",
            className,
          )}
        >
          <div className="ui-modal__header">
            {title ? (
              <h2 id={titleId} className="ui-modal__title">
                {title}
              </h2>
            ) : (
              <span />
            )}
            <button
              type="button"
              className="ui-modal__close"
              onClick={onClose}
              aria-label={closeLabel}
            >
              <XIcon size={20} />
            </button>
          </div>
          <div className="ui-modal__content">{children}</div>
          {hasFooter && (
            <div className="ui-modal__footer">
              {secondaryActions && (
                <div className="ui-modal__secondary-actions">
                  {secondaryActions}
                </div>
              )}
              {primaryAction && (
                <div className="ui-modal__primary-action">{primaryAction}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </Portal>
  );
}

export type ModalSectionProps = React.ComponentProps<"div"> & {
  children?: React.ReactNode;
};

export function ModalSection({ className, children, ...rest }: ModalSectionProps) {
  return (
    <div {...rest} className={cn("ui-modal__section", className)}>
      {children}
    </div>
  );
}
