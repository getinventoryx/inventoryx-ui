"use client";

import * as React from "react";
import { cn } from "../cn";

export type FormProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  implicitSubmit?: boolean;

  preventDefault?: boolean;

  noValidate?: boolean;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
};

function isActivationTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.tagName === "TEXTAREA") return true;

  return Boolean(
    target.closest(
      'button, input[type="submit"], input[type="image"], input[type="button"], input[type="file"], [role="button"]',
    ),
  );
}

export function Form({
  implicitSubmit = true,
  preventDefault = false,
  noValidate = false,
  autoComplete = "off",
  onSubmit,
  onKeyDown,
  className,
  children,
  ...rest
}: FormProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (preventDefault) event.preventDefault();
    onSubmit?.(event);
  };

  return (
    <form
      {...rest}
      className={cn("ui-form", className)}
      noValidate={noValidate}
      autoComplete={autoComplete}
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (
          !implicitSubmit &&
          event.key === "Enter" &&
          !isActivationTarget(event.target)
        ) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </form>
  );
}
