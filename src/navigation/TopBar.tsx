"use client";

import * as React from "react";
import { cn } from "../cn";
import { MenuIcon } from "../foundations/Icons";

export type TopBarProps = Omit<React.ComponentProps<"header">, "children"> & {
  searchField?: React.ReactNode;
  userMenu?: React.ReactNode;
  secondaryMenu?: React.ReactNode;
  children?: React.ReactNode;

  onNavigationToggle?: () => void;

  navigationExpanded?: boolean;

  navigationId?: string;
};

export function TopBar({
  searchField,
  userMenu,
  secondaryMenu,
  children,
  onNavigationToggle,
  navigationExpanded,
  navigationId,
  className,
  ...rest
}: TopBarProps) {
  const expanded = navigationExpanded ?? false;

  return (
    <header {...rest} className={cn("ui-topbar", className)}>
      <div className="ui-topbar__section ui-topbar__start">
        {onNavigationToggle && (
          <button
            type="button"
            className="ui-topbar__nav-toggle"
            aria-label={expanded ? "Close navigation" : "Open navigation"}
            aria-expanded={expanded}
            aria-controls={navigationId}
            onClick={onNavigationToggle}
          >
            <MenuIcon size={20} />
          </button>
        )}
        {children}
      </div>

      {searchField && (
        <div className="ui-topbar__search" role="search" aria-label="Search">
          {searchField}
        </div>
      )}

      <div className="ui-topbar__section ui-topbar__actions">
        {secondaryMenu && (
          <div className="ui-topbar__secondary">{secondaryMenu}</div>
        )}
        {userMenu && <div className="ui-topbar__user">{userMenu}</div>}
      </div>
    </header>
  );
}
