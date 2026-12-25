"use client";

import * as React from "react";
import { cn } from "../cn";
import { useControllableState } from "../hooks";
import { Button } from "../actions/Button";
import { Popover } from "./Popover";
import {
  ActionList,
  type ActionListItem,
  type ActionListSection,
} from "./ActionList";

export type ActionMenuAction = {
  id?: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  badge?: React.ReactNode;
  helpText?: React.ReactNode;
  onAction?: () => void;
};

export type ActionMenuGroup = {
  title?: React.ReactNode;
  actions: ActionMenuAction[];
};

export type ActionMenuProps = {

  actions?: ActionMenuAction[];

  groups?: ActionMenuGroup[];

  rollup?: boolean;

  rollupActionsLabel?: string;

  onActionRollup?: (hasRolledUp: boolean) => void;

  onAction?: (id?: string) => void;
  accessibilityLabel?: string;
  className?: string;

  open?: boolean;

  defaultOpen?: boolean;

  onOpenChange?: (open: boolean) => void;
};

function ActionMenuButton({
  action,
  id,
  onAction,
}: {
  action: ActionMenuAction;
  id?: string;
  onAction?: (id?: string) => void;
}) {
  return (
    <Button
      variant="tertiary"
      size="slim"
      leadingIcon={action.icon}
      tone={action.destructive ? "critical" : "default"}
      disabled={action.disabled}
      onClick={() => {
        action.onAction?.();
        onAction?.(id ?? action.id);
      }}
    >
      {action.content}
    </Button>
  );
}

export function ActionMenu({
  actions = [],
  groups = [],
  rollup = true,
  rollupActionsLabel = "More actions",
  onActionRollup,
  onAction,
  accessibilityLabel = "Actions",
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: ActionMenuProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const measurerRef = React.useRef<HTMLDivElement>(null);
  const moreMeasureRef = React.useRef<HTMLSpanElement>(null);
  const actionWidthRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const [visibleCount, setVisibleCount] = React.useState(actions.length);
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const measure = React.useCallback(() => {
    if (!rollup) {
      setVisibleCount(actions.length);
      return;
    }
    const container = containerRef.current;
    if (!container) return;

    const available =
      rootRef.current?.clientWidth ?? container.clientWidth;
    if (available <= 0) return;

    const widths = actionWidthRefs.current.map(
      (node) => node?.getBoundingClientRect().width ?? 0,
    );
    const moreWidth = moreMeasureRef.current?.getBoundingClientRect().width ?? 0;
    const gap =
      Number.parseFloat(window.getComputedStyle(container).columnGap) || 8;

    const usedFor = (count: number) => {
      let used = 0;
      for (let index = 0; index < count; index += 1) {
        used += (widths[index] ?? 0) + (index > 0 ? gap : 0);
      }
      return used;
    };

    let count = 0;
    for (let index = 0; index < actions.length; index += 1) {
      const tentative = index + 1;
      const needsMenu = groups.length > 0 || tentative < actions.length;
      const reserve = needsMenu && moreWidth > 0 ? gap + moreWidth : 0;
      if (usedFor(tentative) + reserve <= available) count = tentative;
      else break;
    }

    setVisibleCount(count);
  }, [actions.length, groups.length, rollup]);

  React.useLayoutEffect(() => {
    measure();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (observer) {
      if (rootRef.current) observer.observe(rootRef.current);
      if (containerRef.current) observer.observe(containerRef.current);
      if (measurerRef.current) observer.observe(measurerRef.current);
      if (moreMeasureRef.current) observer.observe(moreMeasureRef.current);
    }
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const flatEntries = actions.map((action, index) => ({
    action,
    id: action.id ?? `action-${index + 1}`,
  }));
  const visibleEntries = rollup ? flatEntries.slice(0, visibleCount) : flatEntries;
  const rolledUpEntries = rollup ? flatEntries.slice(visibleCount) : [];
  const hasRolledUp = rolledUpEntries.length > 0;
  const hasMenu = hasRolledUp || groups.length > 0;

  React.useEffect(() => {
    if (!hasMenu && open) setOpen(false);
  }, [hasMenu, open, setOpen]);

  const rollupCallback = React.useRef(onActionRollup);
  rollupCallback.current = onActionRollup;
  const lastRolledUp = React.useRef<boolean | null>(null);
  React.useEffect(() => {
    if (lastRolledUp.current === hasRolledUp) return;
    lastRolledUp.current = hasRolledUp;
    rollupCallback.current?.(hasRolledUp);
  }, [hasRolledUp]);

  let groupCursor = flatEntries.length;
  const toItem = (action: ActionMenuAction, id: string): ActionListItem => ({
    id,
    content: action.content,
    icon: action.icon,
    destructive: action.destructive,
    disabled: action.disabled,
    badge: action.badge,
    helpText: action.helpText,
    onAction: action.onAction,
  });

  const sections: ActionListSection[] = [];
  for (const group of groups) {
    sections.push({
      title: group.title,
      items: group.actions.map((action) =>
        toItem(action, action.id ?? `action-${(groupCursor += 1)}`),
      ),
    });
  }
  if (rolledUpEntries.length > 0) {
    sections.push({
      title: groups.length > 0 ? rollupActionsLabel : undefined,
      items: rolledUpEntries.map((entry) => toItem(entry.action, entry.id)),
    });
  }

  const menuContent = (
    <ActionList
      {...(groups.length > 0
        ? { sections }
        : {
            items: rolledUpEntries.map((entry) =>
              toItem(entry.action, entry.id),
            ),
          })}
      onAction={(id) => {
        setOpen(false);
        onAction?.(id);
      }}
      accessibilityLabel={accessibilityLabel}
    />
  );

  return (
    <div
      ref={rootRef}
      className={cn("ui-action-menu", className)}
      role="group"
      aria-label={accessibilityLabel}
    >
      <div ref={containerRef} className="ui-action-menu__actions">
        {visibleEntries.map((entry) => (
          <ActionMenuButton
            key={entry.action.id ?? entry.id}
            action={entry.action}
            id={entry.id}
            onAction={onAction}
          />
        ))}

        {hasMenu && (
          <Popover
            active={open}
            onClose={() => setOpen(false)}
            preferredPosition="below"
            preferredAlignment="end"
            hasPopup={groups.length > 0 ? "listbox" : "menu"}
            autoFocus
            activator={
              <Button
                variant="tertiary"
                size="slim"
                disclosure
                onClick={() => setOpen(!open)}
              >
                {rollupActionsLabel}
              </Button>
            }
          >
            {menuContent}
          </Popover>
        )}
      </div>

      {rollup && (
        <div
          ref={measurerRef}
          className="ui-action-menu__measurer"
          aria-hidden="true"
        >
          {actions.map((action, index) => (
            <span
              key={action.id ?? `measure-${index}`}
              ref={(node) => {
                actionWidthRefs.current[index] = node;
              }}
            >
              <ActionMenuButton action={action} />
            </span>
          ))}
          <span ref={moreMeasureRef}>
            <Button variant="tertiary" size="slim" disclosure>
              {rollupActionsLabel}
            </Button>
          </span>
        </div>
      )}
    </div>
  );
}
