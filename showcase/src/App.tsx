import * as React from "react";
import {
  Button,
  ExternalIcon,
  MenuIcon,
  SearchIcon,
  XIcon,
  cn,
} from "inventoryx-ui";
import pkg from "../../package.json";
import { navigation, orderedPages } from "./navigation";
import { pages } from "./pages";
import { PageSlugContext } from "./lib/kit";

const VERSION = pkg.version;
const REPO_URL = pkg.repository.url.replace(/^git\+/, "").replace(/\.git$/, "");
const NPM_URL = `https://www.npmjs.com/package/${pkg.name}`;
const NOT_FOUND_TITLE = "Page not found · InventoryX UI";
const DEFAULT_DESCRIPTION =
  "Interactive showcase of InventoryX UI: a standalone React 19 component library with 120 accessible components, 156 icons and 148 design tokens.";

interface Route {
  slug: string;
  anchor?: string;
  visit: number;
}

interface SearchEntry {
  kind: "page" | "component";
  slug: string;
  id?: string;
  title: string;
  context: string;
}

function parseHash(hash: string): Omit<Route, "visit"> | null {
  // Empty hashes are the home route; other non-route fragments are ignored.
  if (hash === "" || hash === "#") return { slug: "" };
  if (!hash.startsWith("#/")) return null;
  const raw = hash.slice(2);
  if (!raw) return { slug: "" };
  const [slug = "", anchor] = raw.split("/");
  try {
    return {
      slug: decodeURIComponent(slug),
      anchor: anchor ? decodeURIComponent(anchor) : undefined,
    };
  } catch {
    return { slug: "" };
  }
}

function buildHref(slug: string, id?: string): string {
  return `#/${[slug, id].filter(Boolean).join("/")}`;
}

const searchIndex: SearchEntry[] = navigation.flatMap((group) =>
  group.pages.flatMap((page) => {
    const meta = pages[page.slug]?.meta;
    const pageEntry: SearchEntry = {
      kind: "page",
      slug: page.slug,
      title: page.title,
      context: group.label,
    };
    const componentEntries: SearchEntry[] = (meta?.components ?? []).map((component) => ({
      kind: "component",
      slug: page.slug,
      id: component.id,
      title: component.name,
      context: page.title,
    }));
    return [pageEntry, ...componentEntries];
  }),
);

export function App() {
  const [route, setRoute] = React.useState<Route>(() => ({
    ...(parseHash(window.location.hash) ?? { slug: "" }),
    visit: 0,
  }));
  const [navOpen, setNavOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const mainRef = React.useRef<HTMLElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const sidebarRef = React.useRef<HTMLElement>(null);
  const pendingNavigation = React.useRef(false);
  const focusMainOnDrawerClose = React.useRef(false);

  const closeNav = React.useCallback((restoreFocus = false) => {
    setNavOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  React.useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      if (!next) return;
      pendingNavigation.current = true;
      setRoute((current) => ({ ...next, visit: current.visit + 1 }));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const pageModule = Object.hasOwn(pages, route.slug) ? pages[route.slug] : undefined;
  const activePage = orderedPages.find((page) => page.slug === route.slug);

  React.useEffect(() => {
    const isNavigation = pendingNavigation.current;
    pendingNavigation.current = false;
    setNavOpen(false);
    setQuery("");
    document.title = activePage ? `${activePage.title} · InventoryX UI` : NOT_FOUND_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pageModule?.meta.description ?? DEFAULT_DESCRIPTION);

    if (route.anchor) {
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => {
          const target = document.getElementById(route.anchor as string);
          if (target) {
            target.scrollIntoView({ block: "start" });
            target.focus({ preventScroll: true });
          } else {
            window.scrollTo({ top: 0 });
            mainRef.current?.focus({ preventScroll: true });
          }
        });
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }

    window.scrollTo({ top: 0 });
    if (isNavigation) {
      // While the drawer is open main is inert; focus once it has closed.
      if (navOpen) focusMainOnDrawerClose.current = true;
      else mainRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [route.slug, route.anchor, route.visit]);

  React.useEffect(() => {
    if (navOpen || !focusMainOnDrawerClose.current) return;
    focusMainOnDrawerClose.current = false;
    mainRef.current?.focus({ preventScroll: true });
  }, [navOpen]);

  React.useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1181px)");
    const onChange = () => {
      if (desktop.matches) setNavOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (!navOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav(true);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    sidebarRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [navOpen, closeNav]);

  const handleSameRouteClick = (href: string) => () => {
    if (href !== window.location.hash) return;
    const hadQuery = query.length > 0;
    setQuery("");
    if (window.matchMedia("(max-width: 1180px)").matches) closeNav(true);
    else if (hadQuery) searchRef.current?.focus();
  };

  const trimmedQuery = query.trim().toLowerCase();
  const matches = trimmedQuery
    ? searchIndex.filter(
        (entry) =>
          entry.title.toLowerCase().includes(trimmedQuery) ||
          entry.context.toLowerCase().includes(trimmedQuery),
      )
    : [];
  const results = matches.slice(0, 24);
  const resultLabel =
    matches.length > results.length
      ? `Showing ${results.length} of ${matches.length}`
      : `${matches.length} ${matches.length === 1 ? "result" : "results"}`;

  const flatIndex = orderedPages.findIndex((page) => page.slug === route.slug);
  const previous = flatIndex > 0 ? orderedPages[flatIndex - 1] : undefined;
  const next =
    flatIndex >= 0 && flatIndex < orderedPages.length - 1
      ? orderedPages[flatIndex + 1]
      : undefined;

  const Page = pageModule?.default;

  return (
    <div className="sc-app">
      <a
        className="sc-skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
          mainRef.current?.scrollIntoView();
        }}
      >
        Skip to content
      </a>

      <header className="sc-mobilebar">
        <Button
          ref={toggleRef}
          variant="plain"
          size="slim"
          accessibilityLabel={navOpen ? "Close navigation" : "Open navigation"}
          leadingIcon={navOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          aria-expanded={navOpen}
          aria-controls="showcase-sidebar"
          onClick={() => (navOpen ? closeNav(true) : setNavOpen(true))}
        />
        <a className="sc-brand sc-brand--compact" href="#/">
          <span className="sc-brand__mark" aria-hidden="true">
            IX
          </span>
          <span className="sc-brand__name">InventoryX UI</span>
        </a>
        <span className="sc-version">v{VERSION}</span>
      </header>

      {navOpen ? (
        <div
          className="sc-sidebar-backdrop"
          aria-hidden="true"
          onClick={() => closeNav(true)}
        />
      ) : null}

      <aside
        ref={sidebarRef}
        className={cn("sc-sidebar", navOpen && "sc-sidebar--open")}
        id="showcase-sidebar"
        aria-label="Showcase navigation"
      >
        <div className="sc-sidebar__top">
          <a className="sc-brand" href="#/">
            <span className="sc-brand__mark" aria-hidden="true">
              IX
            </span>
            <span className="sc-brand__text">
              <span className="sc-brand__name">InventoryX UI</span>
              <span className="sc-brand__meta">React design system</span>
            </span>
            <span className="sc-version">v{VERSION}</span>
          </a>

          <div className="sc-search">
            <SearchIcon size={16} className="sc-search__icon" />
            <input
              ref={searchRef}
              className="sc-search__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search components"
              aria-label="Search components"
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button
                type="button"
                className="sc-search__clear"
                aria-label="Clear search"
                onClick={() => setQuery("")}
              >
                <XIcon size={14} />
              </button>
            ) : null}
          </div>
        </div>

        <nav className="sc-nav" aria-label="Pages">
          {trimmedQuery ? (
            <div>
              <p className="sc-nav__group-label" role="status" aria-live="polite">
                {resultLabel}
              </p>
              {results.length === 0 ? (
                <p className="sc-nav__empty">No pages or components match “{query.trim()}”.</p>
              ) : (
                <ul className="sc-nav__list">
                  {results.map((entry) => (
                    <li key={`${entry.kind}-${entry.slug}-${entry.id ?? ""}`}>
                      <a
                        className="sc-nav__link sc-nav__link--result"
                        href={buildHref(entry.slug, entry.id)}
                        onClick={handleSameRouteClick(buildHref(entry.slug, entry.id))}
                      >
                        <span>{entry.title}</span>
                        <span className="sc-nav__context">{entry.context}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            navigation.map((group) => (
              <div key={group.label}>
                <p className="sc-nav__group-label">{group.label}</p>
                <ul className="sc-nav__list">
                  {group.pages.map((page) => {
                    const meta = pages[page.slug]?.meta;
                    const active = page.slug === route.slug;
                    const count = meta?.components?.length ?? 0;
                    return (
                      <li key={page.slug || "home"}>
                        <a
                          className={cn("sc-nav__link", active && "sc-nav__link--active")}
                          href={buildHref(page.slug)}
                          aria-current={active ? "page" : undefined}
                          onClick={handleSameRouteClick(buildHref(page.slug))}
                        >
                          <span>{page.title}</span>
                          {count > 0 ? <span className="sc-nav__count">{count}</span> : null}
                        </a>
                        {active && meta?.components && meta.components.length > 0 ? (
                          <ul className="sc-nav__sublist">
                            {meta.components.map((component) => (
                              <li key={component.id}>
                                <a
                                  className={cn(
                                    "sc-nav__sublink",
                                    route.anchor === component.id && "sc-nav__sublink--active",
                                  )}
                                  href={buildHref(page.slug, component.id)}
                                  aria-current={
                                    route.anchor === component.id ? "location" : undefined
                                  }
                                  onClick={handleSameRouteClick(
                                    buildHref(page.slug, component.id),
                                  )}
                                >
                                  {component.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </nav>

        <div className="sc-sidebar__footer">
          <a
            className="sc-sidebar__footer-link"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ExternalIcon size={14} />
          </a>
          <a
            className="sc-sidebar__footer-link"
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            npm
            <ExternalIcon size={14} />
          </a>
          <span className="sc-sidebar__license">MIT License</span>
        </div>
      </aside>

      <main
        className="sc-main"
        id="main-content"
        tabIndex={-1}
        ref={mainRef}
        inert={navOpen ? true : undefined}
      >
        <div className="sc-content">
          {Page && pageModule ? (
            <PageSlugContext.Provider value={route.slug}>
              <Page />
            </PageSlugContext.Provider>
          ) : (
            <div className="sc-not-found">
              <p className="sc-eyebrow">404</p>
              <h1 className="sc-page-title">This page doesn’t exist</h1>
              <p className="sc-lead">
                The link may be out of date. Use the sidebar or start from the introduction.
              </p>
              <p>
                <Button url="#/">Back to the introduction</Button>
              </p>
            </div>
          )}

          {previous || next ? (
            <nav className="sc-pager" aria-label="Previous and next pages">
              {previous ? (
                <a className="sc-pager__link" href={buildHref(previous.slug)}>
                  <span className="sc-pager__label">← Previous</span>
                  <span className="sc-pager__title">{previous.title}</span>
                </a>
              ) : (
                <span />
              )}
              {next ? (
                <a className="sc-pager__link sc-pager__link--next" href={buildHref(next.slug)}>
                  <span className="sc-pager__label">Next →</span>
                  <span className="sc-pager__title">{next.title}</span>
                </a>
              ) : null}
            </nav>
          ) : null}

          <footer className="sc-footer">
            <span>InventoryX UI v{VERSION} · MIT License</span>
            <span className="sc-footer__links">
              <a href={buildHref("installation")}>Installation</a>
              <a href={buildHref("theming")}>Theming</a>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
