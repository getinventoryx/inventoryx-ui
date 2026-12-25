"use client";

import * as React from "react";
import { Button } from "../actions/Button";
import { InfoIcon } from "../foundations/Icons";
import { cn } from "../cn";
import { Tooltip, type TooltipSide } from "./Tooltip";

export type InfoTooltipSize = "small" | "medium";

export type InfoTooltipProps = {
  content: React.ReactNode;
  accessibilityLabel?: string;
  side?: TooltipSide;
  delay?: number;
  focusDelay?: number;
  size?: InfoTooltipSize;
  className?: string;
};

export function InfoTooltip({
  content,
  accessibilityLabel = "More information",
  side = "top",
  delay,
  focusDelay,
  size = "small",
  className,
}: InfoTooltipProps) {
  const iconSize = size === "medium" ? 20 : 16;

  return (
    <Tooltip
      content={content}
      side={side}
      delay={delay}
      focusDelay={focusDelay}
      accessibilityLabel={accessibilityLabel}
    >
      <Button
        type="button"
        variant="plain"
        size="micro"
        accessibilityLabel={accessibilityLabel}
        leadingIcon={<InfoIcon size={iconSize} />}
        className={cn(
          "ui-info-tooltip",
          size === "medium" && "ui-info-tooltip--medium",
          className,
        )}
      />
    </Tooltip>
  );
}
