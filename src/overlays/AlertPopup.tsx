"use client";

import * as React from "react";
import { Button } from "../actions/Button";
import { Modal, type ModalSize } from "./Modal";

export type AlertPopupAction = {

  content?: React.ReactNode;
  onAction: () => void;
  disabled?: boolean;
  loading?: boolean;

  tone?: "default" | "critical" | "success";
};

export type AlertPopupProps = {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;

  primaryAction?: AlertPopupAction | React.ReactNode;

  secondaryAction?: AlertPopupAction | React.ReactNode;

  accessibilityLabel?: string;

  closeOnAction?: boolean;
  size?: ModalSize;
  className?: string;
};

function isActionDescriptor(value: unknown): value is AlertPopupAction {
  return (
    typeof value === "object" &&
    value !== null &&
    !React.isValidElement(value) &&
    typeof (value as { onAction?: unknown }).onAction === "function"
  );
}

export function AlertPopup({
  open,
  onClose,
  title,
  children,
  primaryAction,
  secondaryAction,
  accessibilityLabel,
  closeOnAction = true,
  size = "small",
  className,
}: AlertPopupProps) {
  const renderAction = (
    value: AlertPopupAction | React.ReactNode,
    kind: "primary" | "secondary",
  ): React.ReactNode => {
    if (value == null) return null;
    if (!isActionDescriptor(value)) return value;
    return (
      <Button
        variant={kind === "primary" ? "primary" : "secondary"}
        tone={value.tone ?? "default"}
        disabled={value.disabled}
        loading={value.loading}
        onClick={() => {
          value.onAction();
          if (closeOnAction) onClose();
        }}
      >
        {value.content ?? (kind === "primary" ? "Continue" : "Cancel")}
      </Button>
    );
  };

  return (
    <Modal
      className={className}
      open={open}
      onClose={onClose}
      role="alertdialog"
      size={size}
      initialFocus="container"
      title={title}
      accessibilityLabel={accessibilityLabel ?? "Alert"}
      primaryAction={renderAction(primaryAction, "primary")}
      secondaryActions={renderAction(secondaryAction, "secondary")}
    >
      {children}
    </Modal>
  );
}
