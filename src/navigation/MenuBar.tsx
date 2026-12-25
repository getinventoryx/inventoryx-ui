"use client";

import * as React from "react";
import { cn } from "../cn";
import { ChevronDownIcon } from "../foundations/Icons";
import { usePresence } from "../hooks";

export interface MenuBarLink {
  id: string;
  label: React.ReactNode;
  url?: string;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  selected?: boolean;
}

export interface MenuBarSection {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  links: MenuBarLink[];
}

export interface MenuBarItem {
  id: string;
  label: React.ReactNode;
  url?: string;
  disabled?: boolean;
  selected?: boolean;
  sections?: MenuBarSection[];
}

export type MenuBarLinkRenderProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "children"
> & {
  href: string;
  children: React.ReactNode;
};

export interface MenuBarProps
  extends Omit<React.ComponentProps<"nav">, "children"> {
  items: MenuBarItem[];
  accessibilityLabel?: string;
  renderLink?: (props: MenuBarLinkRenderProps) => React.ReactNode;
}

const OPEN_DELAY = 80;
const CLOSE_DELAY = 150;
const PANEL_CLOSE_MS = 180;

function containsSelected(item: MenuBarItem): boolean {
  if (item.selected) return true;
  return Boolean(
    item.sections?.some((section) =>
      section.links.some((link) => link.selected),
    ),
  );
}

function defaultRenderLink(props: MenuBarLinkRenderProps) {
  return <a {...props} />;
}

export function MenuBar({
  items,
  accessibilityLabel,
  renderLink = defaultRenderLink,
  className,
  ...rest
}: MenuBarProps) {
  const {
    "aria-label": ariaLabel,
    onPointerEnter,
    onPointerLeave,
    ...navProps
  } = rest;
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const containerRef = React.useRef<HTMLElement>(null);
  const triggerRefs = React.useRef(new Map<string, HTMLButtonElement | null>());
  const openTimer = React.useRef<number | null>(null);
  const closeTimer = React.useRef<number | null>(null);
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [visibleId, setVisibleId] = React.useState<string | null>(null);
  const { present, state } = usePresence(openId !== null, PANEL_CLOSE_MS);

  const panelId = React.useCallback(
    (itemId: string) =>
      `ui-menubar-${baseId}-${itemId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [baseId],
  );

  const triggerId = React.useCallback(
    (itemId: string) =>
      `ui-menubar-${baseId}-trigger-${itemId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [baseId],
  );

  const clearOpenTimer = React.useCallback(() => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  }, []);

  const clearCloseTimer = React.useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const show = React.useCallback(
    (itemId: string) => {
      clearOpenTimer();
      clearCloseTimer();
      setOpenId(itemId);
      setVisibleId(itemId);
    },
    [clearCloseTimer, clearOpenTimer],
  );

  const close = React.useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    setOpenId(null);
  }, [clearCloseTimer, clearOpenTimer]);

  const scheduleOpen = React.useCallback(
    (itemId: string) => {
      clearCloseTimer();
      clearOpenTimer();
      if (openId !== null) {
        show(itemId);
        return;
      }
      openTimer.current = window.setTimeout(() => {
        openTimer.current = null;
        show(itemId);
      }, OPEN_DELAY);
    },
    [clearCloseTimer, clearOpenTimer, openId, show],
  );

  const scheduleClose = React.useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      close();
    }, CLOSE_DELAY);
  }, [clearCloseTimer, clearOpenTimer, close]);

  React.useEffect(() => {
    if (openId === null) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      triggerRefs.current.get(openId)?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [close, openId]);

  React.useEffect(
    () => () => {
      clearOpenTimer();
      clearCloseTimer();
    },
    [clearCloseTimer, clearOpenTimer],
  );

  const panelItem = visibleId
    ? (items.find((item) => item.id === visibleId) ?? null)
    : null;

  const renderTriggerContent = (item: MenuBarItem, hasSections: boolean) => (
    <>
      <span className="ui-menubar__label">{item.label}</span>
      {hasSections ? (
        <ChevronDownIcon className="ui-menubar__chevron" size={16} />
      ) : null}
    </>
  );

  return (
    <nav
      {...navProps}
      ref={containerRef}
      className={cn("ui-menubar", className)}
      aria-label={accessibilityLabel ?? ariaLabel ?? "Main"}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType === "mouse") clearCloseTimer();
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (event.pointerType === "mouse") scheduleClose();
      }}
    >
      <div className="ui-menubar__inner">
        <ul className="ui-menubar__list">
          {items.map((item) => {
            const hasSections = Boolean(item.sections?.length);
            const isOpen = openId === item.id;
            const isSelected =
              isOpen || (openId === null && containsSelected(item));
            const triggerClassName = cn(
              "ui-menubar__trigger",
              isSelected && "ui-menubar__trigger--selected",
              item.disabled && "ui-menubar__trigger--disabled",
            );

            if (!hasSections && item.url) {
              return (
                <li key={item.id} className="ui-menubar__item">
                  {item.disabled ? (
                    <span
                      className={triggerClassName}
                      aria-disabled="true"
                      aria-current={isSelected ? "page" : undefined}
                    >
                      {renderTriggerContent(item, false)}
                    </span>
                  ) : (
                    renderLink({
                      href: item.url,
                      className: triggerClassName,
                      "aria-current": isSelected ? "page" : undefined,
                      children: renderTriggerContent(item, false),
                    })
                  )}
                </li>
              );
            }

            if (!hasSections) {
              return (
                <li key={item.id} className="ui-menubar__item">
                  <span
                    className={triggerClassName}
                    aria-disabled="true"
                    aria-current={isSelected ? "page" : undefined}
                  >
                    {renderTriggerContent(item, false)}
                  </span>
                </li>
              );
            }

            return (
              <li key={item.id} className="ui-menubar__item">
                <button
                  ref={(node) => {
                    triggerRefs.current.set(item.id, node);
                  }}
                  id={triggerId(item.id)}
                  type="button"
                  className={triggerClassName}
                  aria-expanded={hasSections ? isOpen : undefined}
                  aria-controls={
                    hasSections && isOpen ? panelId(item.id) : undefined
                  }
                  disabled={item.disabled}
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      hasSections &&
                      !item.disabled
                    ) {
                      scheduleOpen(item.id);
                    }
                  }}
                  onClick={() => {
                    if (!hasSections) return;
                    if (isOpen) close();
                    else show(item.id);
                  }}
                >
                  {renderTriggerContent(item, hasSections)}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {panelItem && (openId !== null || present) ? (
        <div
          id={panelId(panelItem.id)}
          className="ui-menubar__panel"
          role="region"
          aria-labelledby={triggerId(panelItem.id)}
          aria-hidden={state === "closed" || undefined}
          data-state={state}
          inert={state === "closed"}
        >
          <div className="ui-menubar__panel-inner">
            {panelItem.sections?.map((section) => (
              <div key={section.id} className="ui-menubar__section">
                {section.title ? (
                  <div className="ui-menubar__section-title">
                    {section.title}
                  </div>
                ) : null}
                {section.description ? (
                  <p className="ui-menubar__section-description">
                    {section.description}
                  </p>
                ) : null}
                <ul className="ui-menubar__links">
                  {section.links.map((link) => {
                    const linkClassName = cn(
                      "ui-menubar__link",
                      link.selected && "ui-menubar__link--selected",
                      link.disabled && "ui-menubar__link--disabled",
                    );
                    const content = (
                      <>
                        <span className="ui-menubar__link-content">
                          <span className="ui-menubar__link-label">
                            {link.label}
                          </span>
                          {link.description ? (
                            <span className="ui-menubar__link-description">
                              {link.description}
                            </span>
                          ) : null}
                        </span>
                        {link.badge ? (
                          <span className="ui-menubar__badge">
                            {link.badge}
                          </span>
                        ) : null}
                      </>
                    );

                    return (
                      <li key={link.id} className="ui-menubar__item">
                        {link.disabled || !link.url ? (
                          <span
                            className={linkClassName}
                            aria-disabled={link.disabled || undefined}
                            aria-current={
                              link.selected ? "page" : undefined
                            }
                          >
                            {content}
                          </span>
                        ) : (
                          renderLink({
                            href: link.url,
                            className: linkClassName,
                            "aria-current": link.selected
                              ? "page"
                              : undefined,
                            onClick: close,
                            children: content,
                          })
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
