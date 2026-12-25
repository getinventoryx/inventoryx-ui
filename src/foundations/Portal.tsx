"use client";

import * as React from "react";
import { createPortal } from "react-dom";

export type PortalProps = {
  children?: React.ReactNode;
  container?: Element | DocumentFragment | null;
  onMountChange?: (mounted: boolean) => void;
  disabled?: boolean;
};

export function Portal({
  children,
  container,
  onMountChange,
  disabled = false,
}: PortalProps) {
  const [host, setHost] = React.useState<Element | DocumentFragment | null>(null);
  const onMountChangeRef = React.useRef(onMountChange);
  onMountChangeRef.current = onMountChange;

  React.useEffect(() => {
    setHost(
      container ?? (typeof document === "undefined" ? null : document.body),
    );
  }, [container]);

  React.useEffect(() => {
    if (!host) return;
    onMountChangeRef.current?.(true);
    return () => onMountChangeRef.current?.(false);
  }, [host]);

  if (disabled) return <>{children}</>;
  if (!host) return null;

  return createPortal(children, host);
}
