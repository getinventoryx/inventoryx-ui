"use client";

import * as React from "react";
import { cn } from "../../cn";
import { useLayer } from "../../hooks";

export interface ListboxOption {
  label: React.ReactNode;
  value: string;

  keywords?: string[];

  section?: string;
  disabled?: boolean;
}

export interface ListboxRenderState {
  selected: boolean;
  active: boolean;
}

type ListboxRenderOption = (
  option: ListboxOption,
  state: ListboxRenderState,
) => React.ReactNode;

export interface UseListboxOptions {
  idPrefix: string;
  options: ListboxOption[];
  selected: string[];
  onSelect: (selected: string[]) => void;
  allowMultiple?: boolean;

  query?: string;
  onQueryChange?: (value: string) => void;

  singleSelectQuery?: "label" | "clear";

  closeOnSelect?: boolean;
  onEscape?: () => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;

  containerRefs?: Array<React.RefObject<HTMLElement | null>>;
}

export interface UseListboxResult {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  query: string;
  setQuery: (value: string) => void;
  visibleOptions: ListboxOption[];
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  safeIndex: number;
  getOptionId: (index: number) => string;
  activeDescendant: string | undefined;
  selectOption: (option: ListboxOption) => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  resetActive: () => void;
}

function optionSearchText(option: ListboxOption): string {
  return typeof option.label === "string" ? option.label : option.value;
}

function firstEnabledIndex(
  options: ListboxOption[],
  direction: 1 | -1,
): number {
  if (options.length === 0) return -1;
  const start = direction === 1 ? 0 : options.length - 1;
  for (let step = 0; step < options.length; step += 1) {
    const index = start + step * direction;
    if (!options[index]?.disabled) return index;
  }
  return -1;
}

export function useListbox({
  idPrefix,
  options,
  selected,
  onSelect,
  allowMultiple = false,
  query: queryProp,
  onQueryChange,
  singleSelectQuery = "label",
  closeOnSelect = true,
  onEscape,
  inputRef,
  containerRefs,
}: UseListboxOptions): UseListboxResult {
  const [open, setOpen] = React.useState(false);
  const [internalQuery, setInternalQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const query = queryProp !== undefined ? queryProp : internalQuery;

  const setQuery = React.useCallback(
    (next: string) => {
      if (queryProp === undefined) setInternalQuery(next);
      onQueryChange?.(next);
      setActiveIndex(-1);
    },
    [queryProp, onQueryChange],
  );

  useLayer({
    active: open,
    refs: containerRefs,
    onDismiss: (reason) => {
      setOpen(false);
      setActiveIndex(-1);
      if (reason === "escape") onEscape?.();
    },
  });

  const term = query.trim().toLowerCase();
  const visibleOptions = options.filter((option) => {
    if (!term) return true;
    return (
      optionSearchText(option).toLowerCase().includes(term) ||
      option.value.toLowerCase().includes(term) ||
      option.keywords?.some((keyword) => keyword.toLowerCase().includes(term))
    );
  });

  const safeIndex =
    visibleOptions.length === 0
      ? -1
      : Math.min(Math.max(activeIndex, -1), visibleOptions.length - 1);

  const previousTerm = React.useRef(term);
  React.useEffect(() => {
    if (previousTerm.current === term) return;
    previousTerm.current = term;
    setActiveIndex(-1);
  }, [term]);

  React.useEffect(() => {
    setActiveIndex((index) =>
      visibleOptions.length === 0
        ? -1
        : index < 0
          ? index
          : Math.min(index, visibleOptions.length - 1),
    );
  }, [visibleOptions.length]);

  const getOptionId = React.useCallback(
    (index: number) => `${idPrefix}-option-${index}`,
    [idPrefix],
  );

  React.useEffect(() => {
    if (!open || safeIndex < 0) return;
    const node = document.getElementById(getOptionId(safeIndex));
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ block: "nearest" });
    }
  }, [open, safeIndex, getOptionId]);

  const activeDescendant =
    open && safeIndex >= 0 ? getOptionId(safeIndex) : undefined;

  const resetActive = React.useCallback(() => setActiveIndex(-1), []);

  const selectOption = (option: ListboxOption) => {
    if (option.disabled) return;
    if (allowMultiple) {
      const next = selected.includes(option.value)
        ? selected.filter((value) => value !== option.value)
        : [...selected, option.value];
      onSelect(next);
      setQuery("");
      setActiveIndex(-1);
      inputRef?.current?.focus();
      return;
    }

    onSelect([option.value]);
    setQuery(singleSelectQuery === "label" ? optionSearchText(option) : "");
    if (closeOnSelect) setOpen(false);
  };

  const moveActive = (direction: 1 | -1) => {
    setActiveIndex((index) => {
      if (visibleOptions.length === 0) return -1;
      let candidate = index < 0 ? (direction === 1 ? -1 : visibleOptions.length) : index;
      for (let step = 0; step < visibleOptions.length; step += 1) {
        candidate =
          (candidate + direction + visibleOptions.length) % visibleOptions.length;
        if (!visibleOptions[candidate]?.disabled) return candidate;
      }
      return index;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setOpen(true);
        moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        setOpen(true);
        moveActive(-1);
        break;
      case "Home":

        if (!open) break;
        event.preventDefault();
        setActiveIndex(firstEnabledIndex(visibleOptions, 1));
        break;
      case "End":
        if (!open) break;
        event.preventDefault();
        setActiveIndex(firstEnabledIndex(visibleOptions, -1));
        break;
      case "Enter":
        if (open) {
          event.preventDefault();
          const option = visibleOptions[safeIndex];
          if (safeIndex >= 0 && option && !option.disabled) selectOption(option);
        }
        break;
      case "Tab":
        setOpen(false);
        setActiveIndex(-1);
        break;
      case "Escape":

        break;
      default:
        break;
    }
  };

  return {
    open,
    setOpen,
    query,
    setQuery,
    visibleOptions,
    activeIndex,
    setActiveIndex,
    safeIndex,
    getOptionId,
    activeDescendant,
    selectOption,
    handleKeyDown,
    resetActive,
  };
}

interface ListboxPanelProps {
  id: string;
  labelledBy?: string;
  options: ListboxOption[];
  selected: string[];
  activeIndex: number;
  getOptionId: (index: number) => string;
  onSelect: (option: ListboxOption) => void;
  onActive: (index: number) => void;
  loading?: boolean;
  loadingText?: React.ReactNode;
  emptyState?: React.ReactNode;
  allowMultiple?: boolean;
  renderOption?: ListboxRenderOption;
  footer?: React.ReactNode;
  panelRef?: React.Ref<HTMLDivElement>;
  className?: string;
  style?: React.CSSProperties;
}

interface OptionGroup {
  title?: string;
  items: Array<{ option: ListboxOption; index: number }>;
}

function groupOptions(options: ListboxOption[]): OptionGroup[] {
  const groups: OptionGroup[] = [];
  options.forEach((option, index) => {
    const last = groups[groups.length - 1];
    if (!last || last.title !== option.section) {
      groups.push({ title: option.section, items: [{ option, index }] });
    } else {
      last.items.push({ option, index });
    }
  });
  return groups;
}

export function ListboxPanel({
  id,
  labelledBy,
  options,
  selected,
  activeIndex,
  getOptionId,
  onSelect,
  onActive,
  loading = false,
  loadingText = "Loading",
  emptyState = "No results",
  allowMultiple = false,
  renderOption,
  footer,
  panelRef,
  className,
  style,
}: ListboxPanelProps) {
  const groups = groupOptions(options);

  return (
    <div ref={panelRef} className={cn("ui-listbox", className)} style={style}>
      <div
        id={id}
        role="listbox"
        aria-labelledby={labelledBy}
        aria-multiselectable={allowMultiple || undefined}
        className="ui-listbox__options"
      >
        {loading ? (
          <div className="ui-listbox__status" role="status">
            <span className="ui-listbox__spinner" aria-hidden="true" />
            {loadingText}
          </div>
        ) : options.length === 0 ? (
          <div className="ui-listbox__empty">{emptyState}</div>
        ) : (
          groups.map((group, groupIndex) => (
            <div
              className="ui-listbox__group"
              role="group"
              aria-label={group.title}
              key={`${group.title ?? "group"}-${groupIndex}`}
            >
              {group.title ? (
                <div className="ui-listbox__section" aria-hidden="true">
                  {group.title}
                </div>
              ) : null}
              {group.items.map(({ option, index }) => {
                const isSelected = selected.includes(option.value);
                const isActive = index === activeIndex;
                return (
                  <div
                    key={`${option.value}-${index}`}
                    id={getOptionId(index)}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                    className={cn(
                      "ui-listbox__option",
                      isActive && "ui-listbox__option--active",
                      isSelected && "ui-listbox__option--selected",
                      option.disabled && "ui-listbox__option--disabled",
                    )}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={
                      option.disabled ? undefined : () => onActive(index)
                    }
                    onClick={() => onSelect(option)}
                  >
                    {renderOption
                      ? renderOption(option, {
                          selected: isSelected,
                          active: isActive,
                        })
                      : (
                          <>
                            <span className="ui-listbox__label">
                              {option.label}
                            </span>
                            {isSelected ? (
                              <span
                                className="ui-listbox__check"
                                aria-hidden="true"
                              >
                                ✓
                              </span>
                            ) : null}
                          </>
                        )}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
      {footer}
    </div>
  );
}

export function useAnchoredPanel(
  open: boolean,
  anchorRef: React.RefObject<HTMLElement | null>,
): React.CSSProperties {
  const [style, setStyle] = React.useState<React.CSSProperties>({
    position: "fixed",
    visibility: "hidden",
    top: 0,
    left: 0,
  });

  React.useEffect(() => {
    if (!open) {
      setStyle((previous) =>
        previous.visibility === "hidden"
          ? previous
          : { ...previous, visibility: "hidden", top: 0, left: 0 },
      );
      return;
    }

    const update = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;
      const maxHeight = 320;
      const flip = spaceBelow < 240 && spaceAbove > spaceBelow;
      const width = Math.max(0, Math.min(rect.width, viewportWidth - 16));
      const available = Math.max(0, (flip ? spaceAbove : spaceBelow) - 8);

      setStyle({
        position: "fixed",
        left: Math.max(8, Math.min(rect.left, viewportWidth - width - 8)),
        width,
        top: flip ? undefined : rect.bottom + 4,
        bottom: flip ? viewportHeight - rect.top + 4 : undefined,

        maxHeight: Math.max(48, Math.min(maxHeight, available)),
        visibility: "visible",
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && anchorRef.current) {
      observer = new ResizeObserver(update);
      observer.observe(anchorRef.current);
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorRef]);

  return style;
}
