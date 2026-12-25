"use client";

import * as React from "react";
import { cn } from "../cn";

export type TabDescriptor = {
  id: string;
  content: React.ReactNode;

  panelId?: string;
  accessibilityLabel?: string;
};

export type TabsProps = Omit<React.ComponentProps<"div">, "children" | "onSelect"> & {
  tabs: TabDescriptor[];
  selected: string;
  onSelect: (id: string) => void;

  fitted?: boolean;

  accessibilityLabel?: string;

  children?: React.ReactNode;
};

export type TabsPanelProps = {
  id: string;
  active: boolean;
  children?: React.ReactNode;
  className?: string;
};

type TabsContextValue = {
  tabIdForPanel: (panelId: string) => string | undefined;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function TabsPanel({ id, active, children, className }: TabsPanelProps) {
  const context = React.useContext(TabsContext);
  return (
    <div
      id={id}
      role="tabpanel"
      hidden={!active}
      tabIndex={0}
      aria-labelledby={context?.tabIdForPanel(id)}
      className={cn("ui-tabs__panel", className)}
    >
      {children}
    </div>
  );
}

export function Tabs({
  tabs = [],
  selected,
  onSelect,
  fitted = false,
  accessibilityLabel,
  children,
  className,
  ...rest
}: TabsProps) {
  const { "aria-label": ariaLabel, ...containerProps } = rest;
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const listRef = React.useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = React.useState({ left: 0, width: 0 });

  const selectedIndex = tabs.findIndex((tab) => tab.id === selected);
  const tabbableIndex = selectedIndex === -1 ? (tabs.length > 0 ? 0 : -1) : selectedIndex;

  const hasPanels = React.Children.count(children) > 0;
  const tabId = React.useCallback(
    (index: number) => `ui-tab-${baseId}-${index}`,
    [baseId],
  );

  const contextValue = React.useMemo<TabsContextValue>(() => {
    const panelTabIds = new Map<string, string>();
    tabs.forEach((tab, index) => {
      panelTabIds.set(tab.panelId ?? tab.id, tabId(index));
    });
    return {
      tabIdForPanel: (panelId: string) => panelTabIds.get(panelId),
    };
  }, [tabId, tabs]);

  const measure = React.useCallback(() => {
    const element = tabRefs.current[selectedIndex];
    if (!element) {
      setIndicator((previous) =>
        previous.left === 0 && previous.width === 0
          ? previous
          : { left: 0, width: 0 },
      );
      return;
    }
    const next = { left: element.offsetLeft, width: element.offsetWidth };
    setIndicator((previous) =>
      previous.left === next.left && previous.width === next.width
        ? previous
        : next,
    );
  }, [selectedIndex]);

  useIsomorphicLayoutEffect(() => {
    measure();
    const list = listRef.current;
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    if (list) observer?.observe(list);
    for (const tab of tabRefs.current) {
      if (tab) observer?.observe(tab);
    }
    window.addEventListener("resize", measure);
    let cancelled = false;
    if (document.fonts) {
      void document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, tabs.length]);

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    const element = tabRefs.current[selectedIndex];
    if (!list || !element) return;
    const listRect = list.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    if (elementRect.left < listRect.left) {
      list.scrollBy({ left: elementRect.left - listRect.left });
    } else if (elementRect.right > listRect.right) {
      list.scrollBy({ left: elementRect.right - listRect.right });
    }
  }, [selectedIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (tabs.length === 0) return;
    const current = selectedIndex === -1 ? 0 : selectedIndex;
    const isRtl =
      typeof window !== "undefined" && listRef.current
        ? window.getComputedStyle(listRef.current).direction === "rtl"
        : false;
    const forward = isRtl ? -1 : 1;
    let next = current;
    switch (event.key) {
      case "ArrowRight":
        next = (current + forward + tabs.length) % tabs.length;
        break;
      case "ArrowLeft":
        next = (current - forward + tabs.length) % tabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const tab = tabs[next];
    if (!tab) return;
    onSelect(tab.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        {...containerProps}
        className={cn("ui-tabs", fitted && "ui-tabs--fitted", className)}
      >
        <div
          ref={listRef}
          role="tablist"
          aria-orientation="horizontal"
          aria-label={accessibilityLabel ?? ariaLabel}
          className="ui-tabs__tablist"
          onKeyDown={handleKeyDown}
        >
          {tabs.map((tab, index) => {
            const isSelected = tab.id === selected;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={tabId(index)}
                aria-selected={isSelected}
                aria-controls={
                  tab.panelId ?? (hasPanels ? tab.id : undefined)
                }
                aria-label={tab.accessibilityLabel}
                tabIndex={index === tabbableIndex ? 0 : -1}
                className={cn(
                  "ui-tabs__tab",
                  isSelected && "ui-tabs__tab--selected",
                )}
                onClick={() => onSelect(tab.id)}
              >
                {tab.content}
              </button>
            );
          })}
          <span
            className="ui-tabs__indicator"
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.width > 0 ? 1 : 0,
            }}
          />
        </div>
        {children && <div className="ui-tabs__panels">{children}</div>}
      </div>
    </TabsContext.Provider>
  );
}
