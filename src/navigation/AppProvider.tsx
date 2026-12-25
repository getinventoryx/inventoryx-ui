"use client";

import * as React from "react";
import { cn } from "../cn";

export type AppProviderConfig = {

  dir?: "ltr" | "rtl";

  maxWidth?: string;
};

type AppFrameContextValue = {
  dir: "ltr" | "rtl";
  maxWidth?: string;
  navigationOpen: boolean;
  setNavigationOpen: (open: boolean) => void;
  toggleNavigation: () => void;
};

const AppFrameContext = React.createContext<AppFrameContextValue | null>(null);

export type AppProviderProps = {
  children?: React.ReactNode;
  config?: AppProviderConfig;
  className?: string;
};

export function AppProvider({ children, config, className }: AppProviderProps) {
  const dir = config?.dir ?? "ltr";
  const maxWidth = config?.maxWidth;
  const [navigationOpen, setNavigationOpen] = React.useState(false);

  const toggleNavigation = React.useCallback(
    () => setNavigationOpen((open) => !open),
    [],
  );

  const value = React.useMemo<AppFrameContextValue>(
    () => ({
      dir,
      maxWidth,
      navigationOpen,
      setNavigationOpen,
      toggleNavigation,
    }),
    [dir, maxWidth, navigationOpen, toggleNavigation],
  );

  return (
    <AppFrameContext.Provider value={value}>
      <div className={cn("ui-app-provider", className)} dir={dir}>
        {children}
      </div>
    </AppFrameContext.Provider>
  );
}

export function useAppFrame(): AppFrameContextValue {
  const context = React.useContext(AppFrameContext);
  const [localOpen, setLocalOpen] = React.useState(false);
  const toggleLocal = React.useCallback(
    () => setLocalOpen((open) => !open),
    [],
  );

  if (context) return context;
  return {
    dir: "ltr",
    maxWidth: undefined,
    navigationOpen: localOpen,
    setNavigationOpen: setLocalOpen,
    toggleNavigation: toggleLocal,
  };
}
