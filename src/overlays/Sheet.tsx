"use client";

import * as React from "react";
import { cn } from "../cn";
import {
  useFocusTrap,
  useLayer,
  usePresence,
  useScrollLock,
} from "../hooks";
import { Portal } from "../foundations/Portal";
import { XIcon } from "../foundations/Icons";

export type SheetProps = {
  open: boolean;
  onClose: () => void;

  accessibilityLabel?: string;
  title?: React.ReactNode;
  children?: React.ReactNode;
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
  className?: string;
};

export function Sheet({
  open,
  onClose,
  accessibilityLabel,
  title,
  children,
  primaryAction,
  secondaryActions,
  className,
}: SheetProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  const presence = usePresence(open, 200);
  const [portalMounted, setPortalMounted] = React.useState(false);

  useLayer({ active: open, onDismiss: onClose, refs: [panelRef] });
  useScrollLock(open || presence.present);
  useFocusTrap({
    active: open && presence.present && portalMounted,
    ref: panelRef,
    initialFocus: "container",
  });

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
      <div className="ui-sheet" data-state={presence.state}>
        <div className="ui-sheet__backdrop" aria-hidden="true" />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-label={!title ? (accessibilityLabel ?? "Sheet") : undefined}
          tabIndex={-1}
          data-state={presence.state}
          className={cn("ui-sheet__panel", className)}
        >
          <div className="ui-sheet__header">
            {title ? (
              <h2 id={titleId} className="ui-sheet__title">
                {title}
              </h2>
            ) : (
              <span />
            )}
            <button
              type="button"
              className="ui-sheet__close"
              onClick={onClose}
              aria-label="Close sheet"
            >
              <XIcon size={20} />
            </button>
          </div>
          <div className="ui-sheet__content">{children}</div>
          {hasFooter && (
            <div className="ui-sheet__footer">
              {secondaryActions && (
                <div className="ui-sheet__secondary-actions">
                  {secondaryActions}
                </div>
              )}
              {primaryAction && (
                <div className="ui-sheet__primary-action">{primaryAction}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </Portal>
  );
}
