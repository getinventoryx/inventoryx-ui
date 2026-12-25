"use client";

import * as React from "react";
import { Badge } from "../feedback/Badge";
import type { BadgeProps, BadgeTone } from "../feedback/Badge";

export type StatusDefinition = {
  label: React.ReactNode;
  tone: BadgeTone;
};

export type StatusMap = Record<string, StatusDefinition>;

export const defaultStatusMap: StatusMap = {
  moving: { label: "Moving", tone: "status-moving-strong" },
  fastmoving: { label: "Fast moving", tone: "status-fast-moving-strong" },
  slowing: { label: "Slowing", tone: "status-slowing-strong" },
  stuck: { label: "Stuck", tone: "status-stuck-strong" },
  dead: { label: "Dead", tone: "status-dead-strong" },
  oversold: { label: "Oversold", tone: "status-oversold-strong" },
  new: { label: "New", tone: "status-new-strong" },
  zerostock: { label: "Zero stock", tone: "status-zero-stock-strong" },
  active: { label: "Active", tone: "success-strong" },
  paused: { label: "Paused", tone: "default" },
  enabled: { label: "Enabled", tone: "success-strong" },
  disabled: { label: "Disabled", tone: "default" },
  completed: { label: "Completed", tone: "success-strong" },
  running: { label: "Running", tone: "info-strong" },
  pending: { label: "Pending", tone: "default" },
  failed: { label: "Failed", tone: "critical-strong" },
  cancelled: { label: "Cancelled", tone: "default" },
  reverted: { label: "Reverted", tone: "default" },
  partial_revert: { label: "Partially reverted", tone: "warning-strong" },
  applied: { label: "Applied", tone: "success-strong" },
  updated: { label: "Updated", tone: "info-strong" },
  removed: { label: "Removed", tone: "default" },
  skipped: { label: "Skipped", tone: "default" },
  high: { label: "High", tone: "critical-strong" },
  medium: { label: "Medium", tone: "warning-strong" },
  low: { label: "Low", tone: "default" },
};

export type StatusBadgeProps = Omit<BadgeProps, "children" | "tone"> & {
  status: string;
  statusMap?: StatusMap;
  label?: React.ReactNode;
  tone?: BadgeTone;
};

function normalizeStatusMap(
  statusMap: StatusMap | undefined,
): StatusMap | undefined {
  if (!statusMap) return undefined;
  const normalized: StatusMap = {};
  for (const [key, definition] of Object.entries(statusMap)) {
    normalized[key.trim().toLowerCase()] = definition;
  }
  return normalized;
}

export function StatusBadge({
  status,
  statusMap,
  label,
  tone,
  ...rest
}: StatusBadgeProps) {
  const rawStatus = status.trim();
  const key = rawStatus.toLowerCase();
  const customMap = React.useMemo(
    () => normalizeStatusMap(statusMap),
    [statusMap],
  );
  const definition = customMap?.[key] ??
    defaultStatusMap[key] ?? {
      label: rawStatus || "Unknown",
      tone: "attention-strong" as BadgeTone,
    };

  return (
    <Badge tone={tone ?? definition.tone} {...rest}>
      {label ?? definition.label}
    </Badge>
  );
}
