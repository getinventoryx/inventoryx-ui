import { ArrowRightIcon, Button } from "inventoryx-ui";
import { CodeBlock, CopyButton } from "../lib/kit";
import { orderedPages } from "../navigation";
import { pages } from "./index";

const INSTALL_COMMAND = "npm install inventoryx-ui";

const categories = [
  {
    slug: "actions",
    tag: "Actions",
    description: "Buttons, button groups and pagination.",
  },
  {
    slug: "forms-inputs",
    tag: "Forms",
    description: "Text fields, selects, pickers, drop zone and form layout.",
  },
  {
    slug: "forms-selection",
    tag: "Forms",
    description: "Checkboxes, radios, sliders, tags and filter panels.",
  },
  {
    slug: "layout",
    tag: "Structure",
    description: "Page scaffolding, cards, stacks, grids and dividers.",
  },
  {
    slug: "feedback",
    tag: "Status",
    description: "Banners, badges, toasts, progress and empty states.",
  },
  {
    slug: "overlays",
    tag: "Layers",
    description: "Modal, sheet, popover, tooltip, menu and colour picker.",
  },
  {
    slug: "data",
    tag: "Data",
    description: "Index table, data table and resource lists.",
  },
  {
    slug: "navigation",
    tag: "Shell",
    description: "App frame, sidebar, top bar, tabs and breadcrumbs.",
  },
  {
    slug: "media",
    tag: "Media",
    description: "Avatars, thumbnails and responsive images.",
  },
  {
    slug: "patterns",
    tag: "Patterns",
    description: "Stats, usage meters, status badges and filter bars.",
  },
  {
    slug: "charts",
    tag: "Charts",
    description: "SVG and CSS bar, column, donut and line charts.",
  },
  {
    slug: "utilities",
    tag: "Primitives",
    description: "Link, Portal, Collapsible and Scrollable primitives.",
  },
];

const usageSnippet = `import {
  AppProvider,
  Button,
  Card,
  CardSection,
  Frame,
  Navigation,
  NavigationSection,
  Page,
} from "inventoryx-ui";
import "inventoryx-ui/styles.css";

const navigation = (
  <Navigation accessibilityLabel="Main">
    <NavigationSection
      title="Products"
      items={[{ label: "All products", url: "/products", selected: true }]}
    />
  </Navigation>
);

export function App() {
  return (
    <AppProvider>
      <Frame navigation={navigation}>
        <Page title="Products" primaryAction={<Button>Add product</Button>}>
          <Card>
            <CardSection>Product list</CardSection>
          </Card>
        </Page>
      </Frame>
    </AppProvider>
  );
}`;

export default function HomePage() {
  return (
    <div>
      <section className="sc-hero">
        <p className="sc-eyebrow">InventoryX UI · React 19 design system</p>
        <h1 className="sc-hero__title">
          The UI foundation behind <em>InventoryX</em>.
        </h1>
        <p className="sc-hero__lead">
          A standalone React 19 library extracted from InventoryX — the same markup, styles and
          behaviour, ready for any app.
        </p>
        <div className="sc-hero__actions">
          <Button
            size="large"
            url="#/installation"
            trailingIcon={<ArrowRightIcon size={16} />}
          >
            Get started
          </Button>
          <Button size="large" variant="secondary" url="#/actions">
            Browse components
          </Button>
        </div>
        <div className="sc-install">
          <span className="sc-install__prompt" aria-hidden="true">
            $
          </span>
          <span>{INSTALL_COMMAND}</span>
          <CopyButton text={INSTALL_COMMAND} />
        </div>
        <div className="sc-stats">
          <div className="sc-stat">
            <span className="sc-stat__value">120</span>
            <span className="sc-stat__label">Components</span>
          </div>
          <div className="sc-stat">
            <span className="sc-stat__value">156</span>
            <span className="sc-stat__label">Icons</span>
          </div>
          <div className="sc-stat">
            <span className="sc-stat__value">148</span>
            <span className="sc-stat__label">Design tokens</span>
          </div>
          <div className="sc-stat">
            <span className="sc-stat__value">2</span>
            <span className="sc-stat__label">Peer deps</span>
          </div>
        </div>
      </section>

      <section className="sc-section" aria-labelledby="browse-heading">
        <p className="sc-section__eyebrow">Browse the library</p>
        <h2 className="sc-section__title" id="browse-heading">
          Twelve sections, one visual language
        </h2>
        <p className="sc-section__lead">
          Each card opens a live section of interactive examples, code and props.
        </p>
        <div className="sc-grid sc-section__body">
          {categories.map((category, index) => {
            const title = orderedPages.find((entry) => entry.slug === category.slug)?.title ?? category.slug;
            const count = pages[category.slug]?.meta.components?.length ?? 0;
            return (
              <a className="sc-hub-card" href={`#/${category.slug}`} key={category.slug}>
                <span className="sc-hub-card__top">
                  <span>No. {String(index + 1).padStart(2, "0")}</span>
                  <span className="sc-chip">{category.tag}</span>
                </span>
                <span className="sc-hub-card__title">{title}</span>
                <span className="sc-hub-card__desc">{category.description}</span>
                <span className="sc-hub-card__link">
                  {count} {count === 1 ? "component" : "components"} →
                </span>
              </a>
            );
          })}
        </div>
        <p className="sc-section__notes">
          Foundations: <a href="#/colors">Colours</a> · <a href="#/typography">Typography</a> ·{" "}
          <a href="#/icons">Icons</a>
        </p>
      </section>

      <section className="sc-section" aria-labelledby="start-heading">
        <p className="sc-section__eyebrow">Quick start</p>
        <h2 className="sc-section__title" id="start-heading">
          Install, import, compose, re-theme
        </h2>
        <div className="sc-quickstart sc-section__body">
          <CodeBlock code={usageSnippet} language="tsx" />
          <ol className="sc-steps">
            <li>
              <p className="sc-steps__title">Install the package</p>
              <p className="sc-steps__desc">
                Run <code>npm install inventoryx-ui</code> — React 19 peer; see{" "}
                <a href="#/installation">Installation</a>.
              </p>
            </li>
            <li>
              <p className="sc-steps__title">Import the stylesheet once</p>
              <p className="sc-steps__desc">
                <code>import &quot;inventoryx-ui/styles.css&quot;</code> once at your app entry.
              </p>
            </li>
            <li>
              <p className="sc-steps__title">Compose from the root import</p>
              <p className="sc-steps__desc">
                Import components, hooks, icons and types from <code>inventoryx-ui</code>.
              </p>
            </li>
            <li>
              <p className="sc-steps__title">Re-theme with variables</p>
              <p className="sc-steps__desc">
                Override <code>:root</code> tokens — try the{" "}
                <a href="#/theming/playground">live playground</a>.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}

export const meta = {
  description:
    "InventoryX UI is a standalone React 19 component library with 120 components, 156 icons and 148 design tokens.",
};
