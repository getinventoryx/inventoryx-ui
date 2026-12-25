"use client";

import * as React from "react";
import { cn } from "../cn";
import { useFocusTrap, useLayer, useScrollLock } from "../hooks";
import { useAppFrame } from "./AppProvider";

export type FrameProps = {

  navigation?: React.ReactNode;

  topBar?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;

  contained?: boolean;
};

const DESKTOP_QUERY = "(min-width: 920px)";

let desktopMedia: MediaQueryList | null = null;

function getDesktopMedia(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  desktopMedia ??= window.matchMedia(DESKTOP_QUERY);
  return desktopMedia;
}

function getDesktopSnapshot(): boolean {
  return getDesktopMedia()?.matches ?? false;
}

function getServerDesktopSnapshot(): boolean {
  return false;
}

function subscribeToDesktop(onChange: () => void): () => void {
  const media = getDesktopMedia();
  if (!media) return () => {};
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function Frame({
  navigation,
  topBar,
  children,
  className,
  contained = false,
}: FrameProps) {
  const { dir, maxWidth, navigationOpen, setNavigationOpen, toggleNavigation } =
    useAppFrame();
  const sidebarRef = React.useRef<HTMLElement>(null);
  const mainId = React.useId();
  const navigationId = React.useId();
  const isDesktop = React.useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );

  const hasNavigation = Boolean(navigation);
  const drawerActive = hasNavigation && navigationOpen && !isDesktop;

  React.useEffect(() => {
    if (isDesktop && navigationOpen) setNavigationOpen(false);
  }, [isDesktop, navigationOpen, setNavigationOpen]);

  useLayer({
    active: drawerActive,
    onDismiss: () => setNavigationOpen(false),
    refs: [sidebarRef],

    dismissOnOutside: false,
  });
  useScrollLock(drawerActive);
  useFocusTrap({ active: drawerActive, ref: sidebarRef });

  const topBarWithToggle = React.useMemo(() => {
    if (!React.isValidElement(topBar)) return topBar;
    const element = topBar as React.ReactElement<{
      onNavigationToggle?: () => void;
      navigationExpanded?: boolean;
      navigationId?: string;
    }>;
    if (typeof element.type === "string") return topBar;

    if (!hasNavigation) return topBar;
    return React.cloneElement(element, {
      onNavigationToggle: toggleNavigation,
      navigationExpanded: drawerActive,
      navigationId,
    });
  }, [drawerActive, hasNavigation, navigationId, topBar, toggleNavigation]);

  return (
    <div
      dir={dir}
      className={cn(
        "ui-frame",
        hasNavigation && "ui-frame--with-navigation",
        contained && "ui-frame--contained",
        drawerActive && "ui-frame--nav-open",
        className,
      )}
    >
      <a className="ui-frame__skip" href={`#${mainId}`}>
        Skip to content
      </a>

      {navigation && (
        <aside
          ref={sidebarRef}
          id={navigationId}
          className="ui-frame__sidebar"
          aria-label="Sidebar"
          tabIndex={-1}

          inert={!isDesktop && !navigationOpen}
        >
          {navigation}
        </aside>
      )}

      <div className="ui-frame__body" inert={drawerActive}>
        {topBar && <div className="ui-frame__topbar">{topBarWithToggle}</div>}
        <main id={mainId} className="ui-frame__main" tabIndex={-1}>
          <div
            className="ui-frame__content"
            style={maxWidth ? { maxWidth } : undefined}
          >
            {children}
          </div>
        </main>
      </div>

      {drawerActive && (
        <div
          className="ui-frame__backdrop"
          aria-hidden="true"
          onClick={() => setNavigationOpen(false)}
        />
      )}
    </div>
  );
}
