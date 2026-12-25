"use client";

import * as React from "react";
import { cn } from "../cn";
import { Button } from "../actions/Button";

export type ContextualSaveBarAction = {
  content?: React.ReactNode;
  onAction?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export type ContextualSaveBarProps = Omit<
  React.ComponentProps<"div">,
  "children" | "title" | "color"
> & {
  open: boolean;
  message?: React.ReactNode;
  saveAction: ContextualSaveBarAction;
  discardAction: ContextualSaveBarAction;
  fullWidth?: boolean;
  contextControl?: React.ReactNode;
  className?: string;
};

export function ContextualSaveBar({
  open,
  message = "Unsaved changes",
  saveAction,
  discardAction,
  fullWidth = false,
  contextControl,
  className,
  ...rest
}: ContextualSaveBarProps) {
  return (
    <div
      {...rest}
      hidden={!open}
      inert={!open}
      aria-hidden={!open ? true : undefined}
      className={cn(
        "ui-contextual-save-bar",
        fullWidth && "ui-contextual-save-bar--full-width",
        className,
      )}
    >
      {contextControl != null && (
        <div className="ui-contextual-save-bar__context">
          {contextControl}
        </div>
      )}
      <div
        className="ui-contextual-save-bar__message"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {message}
      </div>
      <div className="ui-contextual-save-bar__actions">
        <Button
          variant="monochrome-plain"
          onClick={discardAction.onAction}
          loading={discardAction.loading}
          disabled={discardAction.disabled}
        >
          {discardAction.content ?? "Discard"}
        </Button>
        <Button
          variant="primary"
          onClick={saveAction.onAction}
          loading={saveAction.loading}
          disabled={saveAction.disabled}
        >
          {saveAction.content ?? "Save"}
        </Button>
      </div>
    </div>
  );
}
