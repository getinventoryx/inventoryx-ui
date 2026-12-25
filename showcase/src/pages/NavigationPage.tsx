import * as React from "react";
import {
  ActionMenu,
  AnalyticsIcon,
  AppProvider,
  ArrowLeftIcon,
  Badge,
  BellIcon,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Frame,
  HomeIcon,
  MenuBar,
  Navigation,
  NavigationSection,
  OrderIcon,
  PlusIcon,
  ProductIcon,
  SettingsIcon,
  ShipmentIcon,
  Tabs,
  TabsPanel,
  TextField,
  TopBar,
  useAppFrame,
  type MenuBarItem,
  type TabDescriptor,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

const HREF = "#/navigation";

const components: ComponentMeta[] = [
  { id: "app-provider", name: "AppProvider" },
  { id: "frame", name: "Frame" },
  { id: "navigation", name: "Navigation" },
  { id: "top-bar", name: "TopBar" },
  { id: "menu-bar", name: "MenuBar" },
  { id: "tabs", name: "Tabs" },
  { id: "breadcrumbs", name: "Breadcrumbs" },
];

const eyebrowStyle: React.CSSProperties = { margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.66rem", fontWeight: 600, letterSpacing: "0.09em", textTransform: "uppercase", color: "var(--color-text-subtle)" };
const headingStyle: React.CSSProperties = { margin: "2px 0 0", fontSize: "1.25rem", fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.25, color: "var(--color-text-strong)" };
const bodyStyle: React.CSSProperties = { margin: 0, fontSize: "0.86rem", lineHeight: 1.55, color: "var(--color-text-subtle)" };
const codeStyle: React.CSSProperties = { padding: "1px 5px", borderRadius: 5, background: "var(--color-canvas-subdued)", fontFamily: "var(--font-mono)", fontSize: "0.8em", color: "var(--color-text-strong)", whiteSpace: "nowrap" };
const shellBoxStyle: React.CSSProperties = { height: 520, border: "1px solid var(--color-border)", borderRadius: 14, overflow: "hidden", background: "var(--color-canvas)" };
const barFrameStyle: React.CSSProperties = { border: "1px solid var(--color-border)", borderRadius: 12, overflow: "hidden", background: "var(--color-surface)" };
const navPanelStyle: React.CSSProperties = { width: 264, maxWidth: "100%", border: "1px solid var(--color-border)", borderRadius: 12, overflow: "hidden", background: "var(--color-surface)" };

const accountActions = [
  { content: "Account settings" },
  { content: "Sign out", destructive: true },
];

const menuBarItems: MenuBarItem[] = [
  {
    id: "inventory",
    label: "Inventory",
    sections: [
      {
        id: "stock",
        title: "Stock",
        description: "Quantities across every location.",
        links: [
          { id: "products", label: "Products", description: "Catalogue and variants", url: HREF, selected: true },
          { id: "locations", label: "Locations", description: "Warehouses and bins", url: HREF },
          { id: "transfers", label: "Transfers", description: "Move stock between sites", url: HREF, badge: <Badge tone="attention" size="small">3</Badge> },
          { id: "counts", label: "Cycle counts", description: "Scheduled recounts", url: HREF, disabled: true },
        ],
      },
      {
        id: "purchasing",
        title: "Purchasing",
        links: [
          { id: "suppliers", label: "Suppliers", description: "Vendors and lead times", url: HREF },
          { id: "purchase-orders", label: "Purchase orders", description: "Inbound stock", url: HREF, badge: <Badge tone="info" size="small">6</Badge> },
        ],
      },
    ],
  },
  {
    id: "orders",
    label: "Orders",
    sections: [
      {
        id: "sales",
        title: "Sales",
        links: [
          { id: "all-orders", label: "All orders", description: "Every channel", url: HREF },
          { id: "drafts", label: "Drafts", description: "Unpaid and abandoned", url: HREF, badge: <Badge size="small">12</Badge> },
          { id: "returns", label: "Returns", description: "Refunds and exchanges", url: HREF },
        ],
      },
    ],
  },
  { id: "analytics", label: "Analytics", url: HREF },
  { id: "settings", label: "Settings", url: HREF },
];

/* Prop tables */
const appProviderProps: PropRow[] = [
  { name: "config", type: '{ dir?: "ltr" | "rtl"; maxWidth?: string }', description: "Direction and maximum content width read by Frame inside the provider." },
  { name: "children", type: "ReactNode", description: "Usually a single Frame, whose descendants can call useAppFrame()." },
];

const useAppFrameProps: PropRow[] = [
  { name: "useAppFrame()", type: "{ dir, maxWidth, navigationOpen, setNavigationOpen, toggleNavigation }", description: "Reads the nearest provider; falls back to local drawer state outside one." },
];

const frameProps: PropRow[] = [
  { name: "navigation", type: "ReactNode", description: "Sidebar content, usually a Navigation. Becomes an off-canvas drawer below 920px." },
  { name: "topBar", type: "ReactNode", description: "Rendered above main. A custom element is cloned with navigation toggle props." },
  { name: "children", type: "ReactNode", description: "Page content rendered inside main within the maxWidth-limited container." },
  { name: "contained", type: "boolean", default: "false", description: "Uses height: 100% and anchors the sidebar and backdrop to the frame." },
];

const navigationProps: PropRow[] = [
  { name: "accessibilityLabel", type: "string", default: '"Main"', description: "aria-label for the nav landmark." },
  { name: "children", type: "ReactNode", description: "NavigationSection elements, or NavigationItem elements directly." },
];

const navigationSectionProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Section heading rendered with titleAs." },
  { name: "items", type: "NavigationItemProps[]", description: "Rows: label, url?, icon?, badge?, disabled?, selected?, onAction?, items?." },
  { name: "titleAs", type: '"h2" | "h3"', default: '"h2"', description: "Heading element for the section title." },
];

const topBarProps: PropRow[] = [
  { name: "searchField", type: "ReactNode", description: "Rendered inside a search landmark, centered between start and actions." },
  { name: "secondaryMenu", type: "ReactNode", description: "Actions placed before the user menu. Hidden below 720px." },
  { name: "userMenu", type: "ReactNode", description: "Trailing account area." },
  { name: "children", type: "ReactNode", description: "Leading content after the navigation toggle." },
  { name: "onNavigationToggle", type: "() => void", description: "Shows the toggle button and handles its clicks." },
  { name: "navigationExpanded", type: "boolean", default: "false", description: "Sets aria-expanded and switches the toggle label." },
  { name: "navigationId", type: "string", description: "id of the element the toggle controls (aria-controls)." },
];

const menuBarProps: PropRow[] = [
  { name: "items", type: "MenuBarItem[]", description: "Top-level entries: { id, label, url?, disabled?, selected?, sections? }." },
  { name: "accessibilityLabel", type: "string", default: '"Main"', description: "aria-label for the nav landmark." },
  { name: "renderLink", type: "(props: MenuBarLinkRenderProps) => ReactNode", default: "<a {...props} />", description: "Replaces the anchor for direct items and panel links, e.g. with a router Link." },
  { name: "item.sections", type: "MenuBarSection[]", description: "Panel content: { id, title?, description?, links }, shown side by side." },
  { name: "section.links", type: "MenuBarLink[]", description: "Links: { id, label, url?, description?, badge?, disabled?, selected? }." },
];

const tabsProps: PropRow[] = [
  { name: "tabs", type: "TabDescriptor[]", default: "[]", description: "Tabs to render: { id, content, panelId?, accessibilityLabel? }." },
  { name: "selected", type: "string", description: "id of the active tab. Controlled: Tabs keeps no selection state." },
  { name: "onSelect", type: "(id: string) => void", description: "Called with the tab id on click and on keyboard navigation." },
  { name: "fitted", type: "boolean", default: "false", description: "Tabs share the available width equally instead of sizing to labels." },
  { name: "accessibilityLabel", type: "string", description: "Names the tablist (aria-label)." },
  { name: "children", type: "ReactNode", description: "TabsPanel elements. Each panel id must match tab.panelId ?? tab.id." },
  { name: "TabDescriptor.panelId", type: "string", description: "Panel id when it differs from the tab id. Sets aria-controls on the tab." },
];

const tabsPanelProps: PropRow[] = [
  { name: "id", type: "string", description: "DOM id of the panel and the key used to link it to its tab." },
  { name: "active", type: "boolean", description: "Shows the panel; inactive panels stay hidden in the DOM." },
  { name: "children", type: "ReactNode", description: "Panel content." },
];

const breadcrumbsProps: PropRow[] = [
  { name: "breadcrumbs", type: "Breadcrumb[]", description: "Trail items: { content, url? }. The last item always renders as the current page." },
  { name: "backAction", type: "ReactNode", description: "Optional control rendered before the trail inside the nav." },
];
/* AppProvider demo */
function FrameReadout() {
  const { dir, maxWidth, navigationOpen, toggleNavigation } = useAppFrame();
  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div>
        <p style={eyebrowStyle}>useAppFrame()</p>
        <h3 style={headingStyle}>Frame context</h3>
      </div>
      <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "6px 14px", margin: 0, fontSize: "0.84rem", lineHeight: 1.5 }}>
        <dt style={{ color: "var(--color-text-subtle)" }}>dir</dt>
        <dd style={{ margin: 0 }}><code style={codeStyle}>{dir}</code></dd>
        <dt style={{ color: "var(--color-text-subtle)" }}>maxWidth</dt>
        <dd style={{ margin: 0 }}><code style={codeStyle}>{maxWidth ?? "undefined"}</code></dd>
        <dt style={{ color: "var(--color-text-subtle)" }}>navigationOpen</dt>
        <dd style={{ margin: 0 }}><code style={codeStyle}>{String(navigationOpen)}</code></dd>
      </dl>
      <div>
        <Button variant="secondary" size="slim" onClick={toggleNavigation}>Toggle navigation</Button>
      </div>
    </div>
  );
}

function AppProviderDemo() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <div className="sc-row" style={{ gap: 12 }}>
        <ButtonGroup segmented size="slim" aria-label="Direction">
          <Button variant={dir === "ltr" ? "primary" : "secondary"} pressed={dir === "ltr"} onClick={() => setDir("ltr")}>ltr</Button>
          <Button variant={dir === "rtl" ? "primary" : "secondary"} pressed={dir === "rtl"} onClick={() => setDir("rtl")}>rtl</Button>
        </ButtonGroup>
        <span style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>Switches <code>config.dir</code> for the provider and frame.</span>
      </div>
      <div style={{ height: 400, display: "grid", border: "1px solid var(--color-border)", borderRadius: 14, overflow: "hidden", background: "var(--color-canvas)" }}>
        <AppProvider className="sc-navpage-provider" config={{ dir, maxWidth: "560px" }}>
          <Frame
            contained
            navigation={
              <Navigation accessibilityLabel="Main">
                <NavigationSection
                  title="Overview"
                  items={[
                    { label: "Dashboard", url: HREF, icon: <HomeIcon size={16} />, selected: true },
                    { label: "Orders", url: HREF, icon: <OrderIcon size={16} /> },
                    { label: "Products", url: HREF, icon: <ProductIcon size={16} /> },
                  ]}
                />
              </Navigation>
            }
            topBar={<TopBar searchField={<TextField label="Search" labelHidden type="search" size="slim" placeholder="Search…" />} />}
          >
            <FrameReadout />
          </Frame>
        </AppProvider>
      </div>
    </div>
  );
}
/* Frame demo */
function FrameDemo() {
  const [selected, setSelected] = React.useState("products");
  const [query, setQuery] = React.useState("");
  const heading = selected === "low-stock" ? "Low stock" : "All products";
  const select = (id: string) => ({ selected: selected === id, onAction: () => setSelected(id) });

  return (
    <div style={shellBoxStyle}>
      <Frame
        contained
        navigation={
          <Navigation accessibilityLabel="Main">
            <NavigationSection
              title="Stock"
              items={[
                { label: "Dashboard", url: HREF, icon: <HomeIcon size={16} /> },
                {
                  label: "Products",
                  icon: <ProductIcon size={16} />,
                  items: [
                    { label: "All products", ...select("products") },
                    { label: "Low stock", badge: <Badge tone="warning" size="small">8</Badge>, ...select("low-stock") },
                  ],
                },
                { label: "Orders", url: HREF, icon: <OrderIcon size={16} />, badge: <Badge size="small">12</Badge> },
                { label: "Shipments", url: HREF, icon: <ShipmentIcon size={16} /> },
              ]}
            />
            <NavigationSection
              title="Workspace"
              items={[
                { label: "Analytics", url: HREF, icon: <AnalyticsIcon size={16} /> },
                { label: "Settings", url: HREF, icon: <SettingsIcon size={16} /> },
              ]}
            />
          </Navigation>
        }
        topBar={
          <TopBar
            searchField={
              <TextField label="Search" labelHidden type="search" size="slim" placeholder="Search products, orders…" value={query} onChange={setQuery} />
            }
            userMenu={<ActionMenu rollup={false} accessibilityLabel="Account" actions={accountActions} />}
          />
        }
      >
        <div className="sc-stack" style={{ gap: 16 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
            <div>
              <p style={eyebrowStyle}>Catalogue</p>
              <h3 style={headingStyle}>{heading}</h3>
            </div>
            <Button leadingIcon={<PlusIcon size={16} />}>Add product</Button>
          </div>
          <p style={bodyStyle}>
            {query ? `Showing results for “${query}”.` : "248 active products across 4 locations. 8 items are below their reorder point."}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
            {[
              { label: "On hand", value: "4,210" },
              { label: "Available", value: "3,864" },
              { label: "Committed", value: "346" },
            ].map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 2, padding: "10px 12px", border: "1px solid var(--color-border)", borderRadius: 10, background: "var(--color-surface)" }}>
                <span style={{ fontSize: "0.76rem", color: "var(--color-text-subtle)" }}>{stat.label}</span>
                <span style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--color-text-strong)" }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    </div>
  );
}
/* Navigation demo */
function NestedNavigationDemo() {
  const [selected, setSelected] = React.useState("low-stock");
  const select = (id: string) => ({ selected: selected === id, onAction: () => setSelected(id) });

  return (
    <div style={navPanelStyle}>
      <Navigation accessibilityLabel="Stock">
        <NavigationSection
          title="Catalogue"
          items={[
            { label: "Dashboard", icon: <HomeIcon size={16} />, ...select("dashboard") },
            {
              label: "Products",
              icon: <ProductIcon size={16} />,
              items: [
                { label: "All products", ...select("all-products") },
                { label: "Low stock", badge: <Badge tone="warning" size="small">8</Badge>, ...select("low-stock") },
                { label: "Categories", ...select("categories"), disabled: true },
              ],
            },
            {
              label: "Orders",
              icon: <OrderIcon size={16} />,
              items: [
                { label: "Open orders", ...select("open-orders") },
                { label: "Returns", ...select("returns") },
              ],
            },
            { label: "Settings", icon: <SettingsIcon size={16} />, ...select("settings") },
          ]}
        />
      </Navigation>
    </div>
  );
}

/* TopBar demo */
function brandText(): React.ReactNode {
  return (
    <span style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--color-text-strong)", whiteSpace: "nowrap" }}>
      Acme Supply
    </span>
  );
}

function TopBarSearchDemo() {
  const [query, setQuery] = React.useState("");
  return (
    <div style={barFrameStyle}>
      <TopBar
        searchField={
          <TextField label="Search" labelHidden type="search" size="slim" placeholder="Search products, orders…" value={query} onChange={setQuery} />
        }
        secondaryMenu={<Button variant="tertiary" size="slim" accessibilityLabel="Notifications" leadingIcon={<BellIcon size={16} />} />}
        userMenu={<ActionMenu rollup={false} accessibilityLabel="Account" actions={accountActions} />}
      >
        {brandText()}
      </TopBar>
    </div>
  );
}

/* Tabs demos */
function ProductTabsDemo() {
  const [selected, setSelected] = React.useState("overview");
  return (
    <Tabs
      selected={selected}
      onSelect={setSelected}
      accessibilityLabel="Product details"
      tabs={[
        { id: "overview", content: "Overview" },
        { id: "inventory", content: "Inventory" },
        { id: "shipping", content: "Shipping" },
        { id: "variants", content: "Variants" },
      ]}
    >
      <TabsPanel id="overview" active={selected === "overview"}><p style={bodyStyle}>Blue cotton t-shirt · 6 variants · SKU TS-BLU</p></TabsPanel>
      <TabsPanel id="inventory" active={selected === "inventory"}><p style={bodyStyle}>On hand: 248 units. Available: 231. Committed: 17.</p></TabsPanel>
      <TabsPanel id="shipping" active={selected === "shipping"}><p style={bodyStyle}>Parcel 0.2 kg · 18 × 12 × 4 cm · Ships from Bristol.</p></TabsPanel>
      <TabsPanel id="variants" active={selected === "variants"}><p style={bodyStyle}>XS–XXL in blue, black and sand.</p></TabsPanel>
    </Tabs>
  );
}

function StockTabsDemo() {
  const [selected, setSelected] = React.useState("all");
  const tabs: TabDescriptor[] = [
    { id: "all", content: "All (248)" },
    { id: "low", content: "Low stock (8)" },
    { id: "out", content: "Out of stock (3)", panelId: "out-of-stock-panel" },
  ];

  return (
    <Tabs fitted selected={selected} onSelect={setSelected} accessibilityLabel="Stock status" tabs={tabs}>
      <TabsPanel id="all" active={selected === "all"}><p style={bodyStyle}>248 products are active in the catalogue.</p></TabsPanel>
      <TabsPanel id="low" active={selected === "low"}><p style={bodyStyle}>8 products are at or below their reorder point.</p></TabsPanel>
      <TabsPanel id="out-of-stock-panel" active={selected === "out"}><p style={bodyStyle}>3 products have zero available stock and are hidden from the storefront.</p></TabsPanel>
    </Tabs>
  );
}

export default function NavigationPage() {
  return (
    <div>

      <PageHeader
        eyebrow="Components"
        title="Navigation & shell"
        lead="The shell and wayfinding components: Frame, Navigation, TopBar, MenuBar, Tabs and Breadcrumbs."
      />

      <ComponentCard
        id="app-provider"
        name="AppProvider"
        summary="Shares direction, content max width and drawer state with Frame and useAppFrame."
      >
        <Example
          label="Provider configuration"
          code={`function FrameReadout() {
  const { dir, maxWidth, navigationOpen, toggleNavigation } = useAppFrame();
  return (
    <div>
      <p>dir: {dir} · maxWidth: {maxWidth} · navigationOpen: {String(navigationOpen)}</p>
      <Button variant="secondary" size="slim" onClick={toggleNavigation}>Toggle navigation</Button>
    </div>
  );
}

<AppProvider config={{ dir: "ltr", maxWidth: "560px" }}>
  <Frame contained navigation={navigation} topBar={<TopBar searchField={searchField} />}>
    <FrameReadout />
  </Frame>
</AppProvider>`}
        >
          <AppProviderDemo />
        </Example>

        <PropsTable rows={appProviderProps} title="AppProvider props" />
        <PropsTable rows={useAppFrameProps} title="useAppFrame()" />
      </ComponentCard>

      <ComponentCard
        id="frame"
        name="Frame"
        summary="The application shell with a skip link, optional sidebar, top bar slot and main content landmark."
      >
        <Example
          label="Contained application shell"
          layout="plain"
          code={`function Shell() {
  const [selected, setSelected] = React.useState("products");
  const [query, setQuery] = React.useState("");
  const navItem = (id: string) => ({ selected: selected === id, onAction: () => setSelected(id) });
  return (
    <Frame
      contained
      navigation={
        <Navigation accessibilityLabel="Main">
          <NavigationSection
            title="Stock"
            items={[
              { label: "Dashboard", url: "#/navigation", icon: <HomeIcon size={16} /> },
              {
                label: "Products",
                icon: <ProductIcon size={16} />,
                items: [
                  { label: "All products", ...navItem("products") },
                  { label: "Low stock", badge: <Badge tone="warning" size="small">8</Badge>, ...navItem("low-stock") },
                ],
              },
              { label: "Orders", url: "#/navigation", icon: <OrderIcon size={16} /> },
              { label: "Shipments", url: "#/navigation", icon: <ShipmentIcon size={16} /> },
            ]}
          />
          <NavigationSection title="Workspace" items={[
            { label: "Analytics", url: "#/navigation", icon: <AnalyticsIcon size={16} /> },
            { label: "Settings", url: "#/navigation", icon: <SettingsIcon size={16} /> },
          ]} />
        </Navigation>
      }
      topBar={
        <TopBar
          searchField={<TextField label="Search" labelHidden type="search" size="slim" value={query} onChange={setQuery} />}
          userMenu={<ActionMenu rollup={false} accessibilityLabel="Account" actions={[{ content: "Account settings" }, { content: "Sign out", destructive: true }]} />}
        />
      }
    >
      {/* page content for the selected item */}
    </Frame>
  );
}`}
        >
          <FrameDemo />
        </Example>

        <PropsTable rows={frameProps} />
      </ComponentCard>

      <ComponentCard
        id="navigation"
        name="Navigation"
        summary="Sectioned sidebar navigation with links, buttons, icons, badges and collapsible nested sublists."
      >
        <Example
          label="Sections, icons and states"
          code={`<Navigation accessibilityLabel="Main">
  <NavigationSection
    title="Overview"
    items={[
      { label: "Dashboard", url: "#/navigation", icon: <HomeIcon size={16} /> },
      { label: "Orders", url: "#/navigation", icon: <OrderIcon size={16} />, badge: <Badge size="small">12</Badge> },
      { label: "Products", url: "#/navigation", icon: <ProductIcon size={16} />, selected: true, badge: <Badge size="small">3 new</Badge> },
    ]}
  />
  <NavigationSection
    title="Insights"
    items={[
      { label: "Analytics", url: "#/navigation", icon: <AnalyticsIcon size={16} /> },
      { label: "Shipments", url: "#/navigation", icon: <ShipmentIcon size={16} />, disabled: true },
    ]}
  />
</Navigation>`}
        >
          <div style={navPanelStyle}>
            <Navigation accessibilityLabel="Main">
              <NavigationSection
                title="Overview"
                items={[
                  { label: "Dashboard", url: HREF, icon: <HomeIcon size={16} /> },
                  { label: "Orders", url: HREF, icon: <OrderIcon size={16} />, badge: <Badge size="small">12</Badge> },
                  { label: "Products", url: HREF, icon: <ProductIcon size={16} />, selected: true, badge: <Badge size="small">3 new</Badge> },
                ]}
              />
              <NavigationSection
                title="Insights"
                items={[
                  { label: "Analytics", url: HREF, icon: <AnalyticsIcon size={16} /> },
                  { label: "Shipments", url: HREF, icon: <ShipmentIcon size={16} />, disabled: true },
                ]}
              />
            </Navigation>
          </div>
        </Example>

        <Example
          label="Nested items as buttons"
          layout="plain"
          code={`function StockNavigation() {
  const [selected, setSelected] = React.useState("low-stock");
  const select = (id: string) => ({ selected: selected === id, onAction: () => setSelected(id) });
  return (
    <Navigation accessibilityLabel="Stock">
      <NavigationSection
        title="Catalogue"
        items={[
          { label: "Dashboard", icon: <HomeIcon size={16} />, ...select("dashboard") },
          {
            label: "Products",
            icon: <ProductIcon size={16} />,
            items: [
              { label: "All products", ...select("all-products") },
              { label: "Low stock", badge: <Badge tone="warning" size="small">8</Badge>, ...select("low-stock") },
              { label: "Categories", ...select("categories"), disabled: true },
            ],
          },
          {
            label: "Orders",
            icon: <OrderIcon size={16} />,
            items: [
              { label: "Open orders", ...select("open-orders") },
              { label: "Returns", ...select("returns") },
            ],
          },
          { label: "Settings", icon: <SettingsIcon size={16} />, ...select("settings") },
        ]}
      />
    </Navigation>
  );
}`}
        >
          <NestedNavigationDemo />
        </Example>

        <PropsTable rows={navigationProps} title="Navigation props" />
        <PropsTable rows={navigationSectionProps} title="NavigationSection props" />
      </ComponentCard>

      <ComponentCard
        id="top-bar"
        name="TopBar"
        summary="The application header with leading content, a centered search landmark and trailing menus."
      >
        <Example
          label="Search and menus"
          layout="plain"
          code={`<TopBar
  searchField={<TextField label="Search" labelHidden type="search" size="slim" placeholder="Search products, orders…" value={query} onChange={setQuery} />}
  secondaryMenu={<Button variant="tertiary" size="slim" accessibilityLabel="Notifications" leadingIcon={<BellIcon size={16} />} />}
  userMenu={
    <ActionMenu
      rollup={false}
      accessibilityLabel="Account"
      actions={[{ content: "Account settings" }, { content: "Sign out", destructive: true }]}
    />
  }
>
  <span style={{ fontWeight: 600 }}>Acme Supply</span>
</TopBar>`}
        >
          <TopBarSearchDemo />
        </Example>

        <PropsTable rows={topBarProps} />
      </ComponentCard>

      <ComponentCard
        id="menu-bar"
        name="MenuBar"
        summary="A horizontal menu whose items link directly or open a full-width panel of grouped links."
      >
        <Example
          label="Links and section panels"
          layout="plain"
          code={`const items: MenuBarItem[] = [
  {
    id: "inventory",
    label: "Inventory",
    sections: [
      {
        id: "stock",
        title: "Stock",
        description: "Quantities across every location.",
        links: [
          { id: "products", label: "Products", description: "Catalogue and variants", url: "#/navigation", selected: true },
          { id: "locations", label: "Locations", description: "Warehouses and bins", url: "#/navigation" },
          { id: "transfers", label: "Transfers", url: "#/navigation", badge: <Badge tone="attention" size="small">3</Badge> },
          { id: "counts", label: "Cycle counts", url: "#/navigation", disabled: true },
        ],
      },
    ],
  },
  { id: "analytics", label: "Analytics", url: "#/navigation" },
  { id: "settings", label: "Settings", url: "#/navigation" },
];

<MenuBar items={items} accessibilityLabel="Store sections" />`}
        >
          <div style={{ minHeight: 380 }}>
            <MenuBar items={menuBarItems} accessibilityLabel="Store sections" />
          </div>
        </Example>

        <PropsTable rows={menuBarProps} />
      </ComponentCard>

      <ComponentCard
        id="tabs"
        name="Tabs"
        summary="Controlled tabs with an animated indicator and panels that stay mounted while hidden."
      >
        <Example
          label="Controlled tabs"
          layout="stack"
          code={`function ProductTabs() {
  const [selected, setSelected] = React.useState("overview");
  return (
    <Tabs
      selected={selected}
      onSelect={setSelected}
      accessibilityLabel="Product details"
      tabs={[
        { id: "overview", content: "Overview" },
        { id: "inventory", content: "Inventory" },
        { id: "shipping", content: "Shipping" },
        { id: "variants", content: "Variants" },
      ]}
    >
      <TabsPanel id="overview" active={selected === "overview"}>Blue cotton t-shirt · 6 variants · SKU TS-BLU</TabsPanel>
      <TabsPanel id="inventory" active={selected === "inventory"}>On hand: 248 units. Available: 231. Committed: 17.</TabsPanel>
      <TabsPanel id="shipping" active={selected === "shipping"}>Parcel 0.2 kg · 18 × 12 × 4 cm · Ships from Bristol.</TabsPanel>
      <TabsPanel id="variants" active={selected === "variants"}>XS–XXL in blue, black and sand.</TabsPanel>
    </Tabs>
  );
}`}
        >
          <ProductTabsDemo />
        </Example>

        <Example
          label="Fitted tabs"
          layout="stack"
          code={`function StockTabs() {
  const [selected, setSelected] = React.useState("all");
  const tabs: TabDescriptor[] = [
    { id: "all", content: "All (248)" },
    { id: "low", content: "Low stock (8)" },
    { id: "out", content: "Out of stock (3)", panelId: "out-of-stock-panel" },
  ];
  return (
    <Tabs fitted selected={selected} onSelect={setSelected} accessibilityLabel="Stock status" tabs={tabs}>
      <TabsPanel id="all" active={selected === "all"}>248 products are active in the catalogue.</TabsPanel>
      <TabsPanel id="low" active={selected === "low"}>8 products are at or below their reorder point.</TabsPanel>
      <TabsPanel id="out-of-stock-panel" active={selected === "out"}>
        3 products have zero available stock and are hidden from the storefront.
      </TabsPanel>
    </Tabs>
  );
}`}
        >
          <StockTabsDemo />
        </Example>

        <PropsTable rows={tabsProps} title="Tabs props" />
        <PropsTable rows={tabsPanelProps} title="TabsPanel props" />
      </ComponentCard>

      <ComponentCard
        id="breadcrumbs"
        name="Breadcrumbs"
        summary="A trail of links back through a hierarchy, with an optional back control."
      >
        <Example
          label="Trail"
          code={`<Breadcrumbs
  breadcrumbs={[
    { content: "Dashboard", url: "#/navigation" },
    { content: "Products", url: "#/navigation" },
    { content: "Blue cotton t-shirt", url: "#/navigation" },
  ]}
/>`}
        >
          <Breadcrumbs
            breadcrumbs={[
              { content: "Dashboard", url: HREF },
              { content: "Products", url: HREF },
              { content: "Blue cotton t-shirt", url: HREF },
            ]}
          />
        </Example>

        <Example
          label="Back action and trail"
          layout="stack"
          code={`<Breadcrumbs
  aria-label="Product hierarchy"
  backAction={
    <Button variant="tertiary" size="slim" url="#/navigation" leadingIcon={<ArrowLeftIcon size={16} />}>
      Products
    </Button>
  }
  breadcrumbs={[
    { content: "Dashboard", url: "#/navigation" },
    { content: "Collections", url: "#/navigation" },
    { content: "Summer 2026", url: "#/navigation" },
    { content: "Tops", url: "#/navigation" },
    { content: "Blue cotton t-shirt" },
  ]}
/>`}
        >
          <Breadcrumbs
            aria-label="Product hierarchy"
            backAction={
              <Button variant="tertiary" size="slim" url={HREF} leadingIcon={<ArrowLeftIcon size={16} />}>
                Products
              </Button>
            }
            breadcrumbs={[
              { content: "Dashboard", url: HREF },
              { content: "Collections", url: HREF },
              { content: "Summer 2026", url: HREF },
              { content: "Tops", url: HREF },
              { content: "Blue cotton t-shirt" },
            ]}
          />
        </Example>

        <PropsTable rows={breadcrumbsProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "AppProvider, Frame, Navigation, TopBar, MenuBar, Tabs and Breadcrumbs for application shells and navigation.",
  components,
};
