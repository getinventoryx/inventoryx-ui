"use client";

import * as React from "react";
import { cn } from "../cn";

export type CollapsibleProps = Omit<React.ComponentProps<"div">, "id"> & {
  id: string;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Collapsible({
  id,
  open,
  onOpenChange,
  className,
  children,
  ...rest
}: CollapsibleProps) {
  const previousOpen = React.useRef(open);

  React.useEffect(() => {
    if (previousOpen.current === open) return;
    previousOpen.current = open;
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  return (
    <div
      id={id}
      className={cn(
        "ui-collapsible",
        open && "ui-collapsible--open",
        className,
      )}
      aria-hidden={open ? undefined : true}
      inert={open ? undefined : true}
      {...rest}
    >
      <div className="ui-collapsible__content">{children}</div>
    </div>
  );
}
