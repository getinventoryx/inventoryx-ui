import * as React from "react";
import {
  Button,
  FilterBar,
  LoadingState,
  PlusIcon,
  ProductCell,
  SegmentedControl,
  Spinner,
  Stat,
  StatGrid,
  StatusBadge,
  TagInput,
  UsageMeter,
  type FilterBarActiveFilter,
  type StatusMap,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

const components: ComponentMeta[] = [
  { id: "stat", name: "Stat" },
  { id: "usage-meter", name: "UsageMeter" },
  { id: "product-cell", name: "ProductCell" },
  { id: "status-badge", name: "StatusBadge" },
  { id: "segmented-control", name: "SegmentedControl" },
  { id: "tag-input", name: "TagInput" },
  { id: "loading-state", name: "LoadingState" },
  { id: "filter-bar", name: "FilterBar" },
];

/* -------------------------------------------------------------------------- */
/*  Props tables                                                              */
/* -------------------------------------------------------------------------- */

const statProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Required. Short metric name." },
  { name: "value", type: "ReactNode", description: "Required. Headline figure." },
  { name: "trend", type: "ReactNode", description: "Optional delta text beside the value." },
  { name: "trendDirection", type: '"positive" | "negative" | "neutral"', description: "Colours the trend and adds a screen-reader prefix." },
  { name: "hint", type: "ReactNode", description: "Supporting line under the value." },
  { name: "tone", type: "StatTone", default: '"default"', description: "Semantic accent colour." },
  { name: "appearance", type: '"rail" | "tinted" | "accent"', default: '"rail"', description: "Leading colour bar, tinted fill or accent border." },
];

const statGridProps: PropRow[] = [
  { name: "children", type: "ReactNode", description: "Required. Usually Stat elements." },
];

const usageMeterProps: PropRow[] = [
  { name: "percent", type: "number", description: "Required. Clamped to 0–100." },
  { name: "label", type: "ReactNode", description: "Required. Name of the measured resource." },
  { name: "valueLabel", type: "ReactNode", default: "`${Math.round(clamped)}%`", description: "Right-aligned readout beside the label." },
  { name: "hint", type: "ReactNode", description: "Small explanatory line below the bar." },
  { name: "tone", type: 'UsageMeterTone | "auto"', default: '"auto"', description: "Accent colour; auto moves to warning at 80 and critical at 100." },
];

const productCellProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Required. Product name, truncated with a tooltip." },
  { name: "subtitle", type: "ReactNode", description: "Secondary line such as SKU or stock count." },
  { name: "media", type: "ReactNode", description: "Replaces the default Thumbnail; pass null for no media." },
  { name: "imageUrl", type: "string | null", description: "Thumbnail source when media is omitted." },
  { name: "imageAlt", type: "string", description: "Alt text for the thumbnail image." },
  { name: "initials", type: "string", description: "Thumbnail fallback initials, derived from title when omitted." },
  { name: "actions", type: "ReactNode", description: "Trailing actions slot." },
];

const statusBadgeProps: PropRow[] = [
  { name: "status", type: "string", description: "Required. Trimmed and lowercased before lookup." },
  { name: "statusMap", type: "StatusMap", description: "Custom Record<string, { label, tone }> overrides." },
  { name: "label", type: "ReactNode", description: "Overrides the mapped label." },
  { name: "tone", type: "BadgeTone", description: "Overrides the mapped tone." },
];

const segmentedControlProps: PropRow[] = [
  { name: "options", type: "SegmentedOption[]", description: "Required. Each option has a value and label or icon plus accessibilityLabel." },
  { name: "value", type: "string", description: "Required. Value of the active option." },
  { name: "onChange", type: "(value: string) => void", description: "Called with the newly selected value." },
  { name: "fitted", type: "boolean", default: "false", description: "Stretches options equally across the container." },
  { name: "size", type: '"slim" | "medium" | "large"', default: '"medium"', description: "Option height and font size." },
  { name: "accessibilityLabel", type: "string", default: '"View"', description: "aria-label for the radiogroup." },
];

const tagInputProps: PropRow[] = [
  { name: "values", type: "string[]", description: "Required. Controlled list of committed tags." },
  { name: "onChange", type: "(values: string[]) => void", description: "Called when a tag is added or removed." },
  { name: "max", type: "number", description: "Maximum number of tags." },
  { name: "placeholder", type: "string", default: '"Type and press Enter"', description: "Shown while there are no tags." },
  { name: "suggestions", type: "string[]", default: "[]", description: "Datalist suggestions for the input." },
  { name: "label", type: "ReactNode", description: "Field label." },
  { name: "error", type: "ReactNode", description: "Marks the field invalid and renders an InlineError." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the input and tag removal." },
];

const loadingStateProps: PropRow[] = [
  { name: "title", type: "ReactNode", default: '"Loading"', description: "Headline text and default spinner label." },
  { name: "description", type: "ReactNode", description: "Supporting explanation under the title." },
  { name: "spinner", type: "ReactNode", description: "Custom indicator replacing the default Spinner." },
  { name: "action", type: "ReactNode", description: "Optional action such as a retry Button." },
  { name: "card", type: "boolean", default: "true", description: "Wraps the content in a Card; false renders a plain div." },
];

const filterBarProps: PropRow[] = [
  { name: "search", type: "FilterBarSearch", description: "{ value, onChange, placeholder?, label? } rendering a slim search field." },
  { name: "filters", type: "FilterBarSelect[]", default: "[]", description: "{ key, label, value, options, onChange } rendering slim Selects." },
  { name: "activeFilters", type: "FilterBarActiveFilter[]", default: "[]", description: "{ key, label, onRemove } tags under the Active heading." },
  { name: "onClearAll", type: "() => void", description: "Shows a Clear all button when active filters exist." },
  { name: "actions", type: "ReactNode", description: "Trailing actions aligned to the end of the main row." },
  { name: "children", type: "ReactNode", description: "Extra content rendered in its own row below the controls." },
];

/* -------------------------------------------------------------------------- */
/*  Stat                                                                      */
/* -------------------------------------------------------------------------- */

function StatTonesDemo() {
  return (
    <div style={{ width: "100%" }}>
      <StatGrid>
        <Stat label="Default" value="1,284" tone="default" />
        <Stat label="Primary" value="1,284" tone="primary" />
        <Stat label="Info" value="1,284" tone="info" />
        <Stat label="Success" value="1,284" tone="success" />
        <Stat label="Warning" value="1,284" tone="warning" />
        <Stat label="Critical" value="1,284" tone="critical" />
        <Stat label="Attention" value="1,284" tone="attention" />
        <Stat label="New" value="1,284" tone="new" />
      </StatGrid>
    </div>
  );
}

function StatMetricsDemo() {
  return (
    <div style={{ width: "100%" }}>
      <StatGrid>
        <Stat label="Inventory value" value="$482,900" trend="+3.8%" trendDirection="positive" hint="Across 3 locations." />
        <Stat label="Sell-through" value="68%" hint="Last 30 days." />
        <Stat label="Weeks of cover" value="6.2" hint="Based on average weekly units." />
        <Stat label="Dead stock" value="42" tone="warning" hint="SKUs with no sales in 90 days." />
      </StatGrid>
    </div>
  );
}

function UsageMeterAutoDemo() {
  const [percent, setPercent] = React.useState(72);
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 460 }}>
      <UsageMeter
        percent={percent}
        label="Monthly order volume"
        hint="Auto tone turns warning at 80% and critical at 100%. Values above 100% are clamped."
      />
      <label className="sc-field-group">
        <span className="sc-field-group__label">Percent: {percent}%</span>
        <input type="range" min={0} max={120} step={1} value={percent} onChange={(event) => setPercent(Number(event.currentTarget.value))} />
      </label>
    </div>
  );
}

function UsageMeterTonesDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 16, width: "100%" }}>
      <UsageMeter percent={50} label="Default" tone="default" />
      <UsageMeter percent={50} label="Primary" tone="primary" />
      <UsageMeter percent={50} label="Info" tone="info" />
      <UsageMeter percent={50} label="Success" tone="success" />
      <UsageMeter percent={86} label="Warning" tone="warning" />
      <UsageMeter percent={100} label="Critical" tone="critical" />
      <UsageMeter percent={50} label="Attention" tone="attention" />
      <UsageMeter percent={50} label="New" tone="new" />
    </div>
  );
}

const PRODUCT_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='#dbeafe'/><path d='M16 42l10-14 8 10 6-8 8 12z' fill='#2563eb'/><circle cx='22' cy='20' r='5' fill='#60a5fa'/></svg>",
  );

function ProductListDemo() {
  return (
    <div className="sc-panel" style={{ width: "100%", maxWidth: 420, padding: 16, display: "grid", gap: 14 }}>
      <ProductCell
        title="Trail Runner"
        subtitle="SKU TR-1042 · 42 in stock"
        imageUrl={PRODUCT_IMAGE}
        imageAlt="Trail Runner"
        actions={<Button size="slim" variant="secondary">Edit</Button>}
      />
      <ProductCell
        title="Alpine Sock"
        subtitle="SKU AS-2201 · 0 in stock"
        actions={<Button size="slim" variant="secondary">Edit</Button>}
      />
      <ProductCell
        title="Camp Mug"
        subtitle="SKU CM-3308 · 17 in stock"
        initials="MUG"
        actions={<Button size="slim" variant="secondary">Edit</Button>}
      />
    </div>
  );
}

function ProductCustomMediaDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 420, display: "grid", gap: 14 }}>
      <ProductCell
        media={<span aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 6, background: "linear-gradient(135deg, #f59e0b, #ef4444)" }} />}
        title="Limited edition bundle"
        subtitle="Bundle of 4 items"
      />
      <ProductCell
        title="Heavyweight Merino Crew Neck Sweater"
        subtitle="SKU HM-9014 · Portland store · 8 in stock"
        imageUrl={null}
      />
    </div>
  );
}

const INVENTORY_STATUSES = [
  "moving", "fastmoving", "slowing", "stuck", "dead", "oversold", "new",
  "zerostock", "active", "paused", "pending", "failed", "high", "medium", "low",
];

const ORDER_STATUS_MAP: StatusMap = {
  "awaiting-pick": { label: "Awaiting pick", tone: "warning-strong" },
  packed: { label: "Packed", tone: "info-strong" },
  shipped: { label: "Shipped", tone: "success-strong" },
  backordered: { label: "Backordered", tone: "attention-strong" },
};

function DefaultStatusesDemo() {
  return (
    <div className="sc-row" style={{ gap: 8 }}>
      {INVENTORY_STATUSES.map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  );
}

function CustomStatusesDemo() {
  return (
    <div className="sc-row" style={{ gap: 8 }}>
      {["awaiting-pick", "packed", "shipped", "backordered"].map((status) => (
        <StatusBadge key={status} status={status} statusMap={ORDER_STATUS_MAP} />
      ))}
      <StatusBadge status="moving" statusMap={{ moving: { label: "In transit", tone: "info-strong" } }} />
    </div>
  );
}

function RangeSegmentedDemo() {
  const [range, setRange] = React.useState("week");
  return (
    <>
      <SegmentedControl
        accessibilityLabel="Date range"
        value={range}
        onChange={setRange}
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
      <span style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>Selected: {range}</span>
    </>
  );
}

function TicketStatusSegmentedDemo() {
  const [status, setStatus] = React.useState("open");
  const options = [
    { value: "open", label: "Open" },
    { value: "pending", label: "Pending" },
    { value: "archived", label: "Archived", disabled: true },
  ];
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", justifyItems: "start" }}>
      <SegmentedControl accessibilityLabel="Ticket status (slim)" size="slim" value={status} onChange={setStatus} options={options} />
      <div style={{ width: 360, maxWidth: "100%" }}>
        <SegmentedControl accessibilityLabel="Ticket status (fitted)" size="medium" fitted value={status} onChange={setStatus} options={options} />
      </div>
      <SegmentedControl accessibilityLabel="Ticket status (large)" size="large" value={status} onChange={setStatus} options={options} />
    </div>
  );
}

function RegionsTagInputDemo() {
  const [values, setValues] = React.useState(["North", "South"]);
  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <TagInput
        label="Regions"
        values={values}
        onChange={setValues}
        placeholder="Type a region and press Enter"
        suggestions={["North", "South", "East", "West", "Central"]}
        helpText="Press Enter or comma to add. Backspace removes the last tag."
      />
    </div>
  );
}

function ChannelsTagInputDemo() {
  const [values, setValues] = React.useState(["Email", "SMS"]);
  return (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <TagInput
        label="Notification channels"
        labelHidden
        required
        values={values}
        onChange={setValues}
        max={3}
        placeholder="Add channel"
        suggestions={["Email", "SMS", "Push", "Webhook"]}
        helpText={`${values.length} of 3 tags used.`}
      />
    </div>
  );
}

function LoadingCardDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <LoadingState
        title="Loading purchase orders"
        description="Fetching open orders and supplier confirmations."
        action={<Button size="slim" variant="secondary">Cancel</Button>}
      />
    </div>
  );
}

function LoadingInlineDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <LoadingState
        card={false}
        spinner={<Spinner size="large" accessibilityLabel="Loading stock levels" />}
        title="Loading stock levels"
        description="Checking on-hand quantities across all locations."
      />
    </div>
  );
}

const STATUS_FILTER_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "moving", label: "Moving" },
  { value: "fastmoving", label: "Fast moving" },
  { value: "slowing", label: "Slowing" },
  { value: "stuck", label: "Stuck" },
  { value: "dead", label: "Dead" },
];

const LOCATION_FILTER_OPTIONS = [
  { value: "", label: "All locations" },
  { value: "austin", label: "Austin warehouse" },
  { value: "portland", label: "Portland store" },
  { value: "brooklyn", label: "Brooklyn store" },
];

function InventoryFilterBarDemo() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [location, setLocation] = React.useState("");
  const statusLabel = STATUS_FILTER_OPTIONS.find((option) => option.value === status)?.label ?? status;
  const locationLabel = LOCATION_FILTER_OPTIONS.find((option) => option.value === location)?.label ?? location;
  const activeFilters: FilterBarActiveFilter[] = [];
  if (status !== "") {
    activeFilters.push({ key: "status", label: `Status: ${statusLabel}`, onRemove: () => setStatus("") });
  }
  if (location !== "") {
    activeFilters.push({ key: "location", label: `Location: ${locationLabel}`, onRemove: () => setLocation("") });
  }
  return (
    <FilterBar
      search={{ value: query, onChange: setQuery, placeholder: "Search products, SKUs, or barcodes" }}
      filters={[
        { key: "status", label: "Status", value: status, options: STATUS_FILTER_OPTIONS, onChange: setStatus },
        { key: "location", label: "Location", value: location, options: LOCATION_FILTER_OPTIONS, onChange: setLocation },
      ]}
      activeFilters={activeFilters}
      onClearAll={() => {
        setQuery("");
        setStatus("");
        setLocation("");
      }}
      actions={<Button size="slim" variant="secondary" leadingIcon={<PlusIcon size={16} />}>Save view</Button>}
    >
      <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>
        Query: {query || "—"} · Status: {status || "any"} · Location: {location || "any"}
      </p>
    </FilterBar>
  );
}

function SearchOnlyFilterBarDemo() {
  const [query, setQuery] = React.useState("");
  return (
    <FilterBar
      search={{ value: query, onChange: setQuery, label: "Search orders", placeholder: "Order number or customer" }}
      actions={<Button size="slim" variant="secondary" onClick={() => setQuery("")}>Reset</Button>}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function PatternsPage() {
  return (
    <div>
      <PageHeader eyebrow="Components" title="Patterns" lead="Inventory-specific compositions built from the core components." />

      <ComponentCard id="stat" name="Stat" summary="A metric tile with optional trend, hint and tone; StatGrid lays tiles out responsively.">
        <Example
          label="StatGrid"
          layout="plain"
          code={`<StatGrid>
  <Stat label="Inventory value" value="$482,900" trend="+3.8%" trendDirection="positive" hint="Across 3 locations." />
  <Stat label="Sell-through" value="68%" hint="Last 30 days." />
  <Stat label="Weeks of cover" value="6.2" hint="Based on average weekly units." />
  <Stat label="Dead stock" value="42" tone="warning" hint="SKUs with no sales in 90 days." />
</StatGrid>`}
        >
          <StatMetricsDemo />
        </Example>
        <Example
          label="Tones"
          layout="plain"
          code={`<StatGrid>
  <Stat label="Default" value="1,284" tone="default" />
  <Stat label="Primary" value="1,284" tone="primary" />
  <Stat label="Info" value="1,284" tone="info" />
  <Stat label="Success" value="1,284" tone="success" />
  <Stat label="Warning" value="1,284" tone="warning" />
  <Stat label="Critical" value="1,284" tone="critical" />
  <Stat label="Attention" value="1,284" tone="attention" />
  <Stat label="New" value="1,284" tone="new" />
</StatGrid>`}
        >
          <StatTonesDemo />
        </Example>
        <PropsTable rows={statProps} />
        <PropsTable rows={statGridProps} title="StatGrid props" />
      </ComponentCard>

      <ComponentCard id="usage-meter" name="UsageMeter" summary="A labelled progress bar with a readout and automatic or fixed tone thresholds.">
        <Example
          label="Auto tone"
          layout="plain"
          code={`function UsageDemo() {
  const [percent, setPercent] = React.useState(72);
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 460 }}>
      <UsageMeter percent={percent} label="Monthly order volume" hint="Auto tone warns at 80% and is critical at 100%." />
      <label className="sc-field-group">
        <span className="sc-field-group__label">Percent: {percent}%</span>
        <input type="range" min={0} max={120} step={1} value={percent}
          onChange={(event) => setPercent(Number(event.currentTarget.value))} />
      </label>
    </div>
  );
}`}
        >
          <UsageMeterAutoDemo />
        </Example>
        <Example
          label="Fixed tones"
          layout="plain"
          code={`<UsageMeter percent={50} label="Default" tone="default" />
<UsageMeter percent={50} label="Primary" tone="primary" />
<UsageMeter percent={50} label="Info" tone="info" />
<UsageMeter percent={50} label="Success" tone="success" />
<UsageMeter percent={86} label="Warning" tone="warning" />
<UsageMeter percent={100} label="Critical" tone="critical" />
<UsageMeter percent={50} label="Attention" tone="attention" />
<UsageMeter percent={50} label="New" tone="new" />`}
        >
          <UsageMeterTonesDemo />
        </Example>
        <PropsTable rows={usageMeterProps} />
      </ComponentCard>

      <ComponentCard id="product-cell" name="ProductCell" summary="A compact product row with thumbnail, title, subtitle and optional actions.">
        <Example
          label="Thumbnails and initials"
          layout="plain"
          code={`const productImage = "data:image/svg+xml,...";

<div className="sc-panel" style={{ width: "100%", maxWidth: 420, padding: 16, display: "grid", gap: 14 }}>
  <ProductCell title="Trail Runner" subtitle="SKU TR-1042 · 42 in stock" imageUrl={productImage} imageAlt="Trail Runner"
    actions={<Button size="slim" variant="secondary">Edit</Button>} />
  <ProductCell title="Alpine Sock" subtitle="SKU AS-2201 · 0 in stock"
    actions={<Button size="slim" variant="secondary">Edit</Button>} />
  <ProductCell title="Camp Mug" subtitle="SKU CM-3308 · 17 in stock" initials="MUG"
    actions={<Button size="slim" variant="secondary">Edit</Button>} />
</div>`}
        >
          <ProductListDemo />
        </Example>
        <Example
          label="Custom media"
          layout="plain"
          code={`<ProductCell
  media={<span aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 6, background: "linear-gradient(135deg, #f59e0b, #ef4444)" }} />}
  title="Limited edition bundle"
  subtitle="Bundle of 4 items"
/>
<ProductCell
  title="Heavyweight Merino Crew Neck Sweater"
  subtitle="SKU HM-9014 · Portland store · 8 in stock"
  imageUrl={null}
/>`}
        >
          <ProductCustomMediaDemo />
        </Example>
        <PropsTable rows={productCellProps} />
      </ComponentCard>

      <ComponentCard id="status-badge" name="StatusBadge" summary="A Badge resolved from a status string and lookup map.">
        <Example
          label="Default statuses"
          code={`{["moving", "fastmoving", "slowing", "stuck", "dead", "oversold", "new",
  "zerostock", "active", "paused", "pending", "failed", "high", "medium", "low"].map((status) => (
  <StatusBadge key={status} status={status} />
))}`}
        >
          <DefaultStatusesDemo />
        </Example>
        <Example
          label="Custom status map"
          code={`const orderStatusMap = {
  "awaiting-pick": { label: "Awaiting pick", tone: "warning-strong" },
  packed: { label: "Packed", tone: "info-strong" },
  shipped: { label: "Shipped", tone: "success-strong" },
  backordered: { label: "Backordered", tone: "attention-strong" },
} as const;

<StatusBadge status="awaiting-pick" statusMap={orderStatusMap} />
<StatusBadge status="moving" statusMap={{ moving: { label: "In transit", tone: "info-strong" } }} />`}
        >
          <CustomStatusesDemo />
        </Example>
        <PropsTable rows={statusBadgeProps} />
      </ComponentCard>

      <ComponentCard id="segmented-control" name="SegmentedControl" summary="A single-choice radiogroup of buttons with roving focus and arrow-key navigation.">
        <Example
          label="Controlled value"
          code={`function RangePicker() {
  const [range, setRange] = React.useState("week");
  return (
    <>
      <SegmentedControl
        accessibilityLabel="Date range"
        value={range}
        onChange={setRange}
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
      <span>Selected: {range}</span>
    </>
  );
}`}
        >
          <RangeSegmentedDemo />
        </Example>
        <Example
          label="Sizes and fitted"
          layout="plain"
          code={`function TicketStatusPicker() {
  const [status, setStatus] = React.useState("open");
  const options = [
    { value: "open", label: "Open" },
    { value: "pending", label: "Pending" },
    { value: "archived", label: "Archived", disabled: true },
  ];
  return (
    <div style={{ display: "grid", gap: 12, width: "100%", justifyItems: "start" }}>
      <SegmentedControl accessibilityLabel="Ticket status (slim)" size="slim" value={status} onChange={setStatus} options={options} />
      <div style={{ width: 360, maxWidth: "100%" }}>
        <SegmentedControl accessibilityLabel="Ticket status (fitted)" size="medium" fitted value={status} onChange={setStatus} options={options} />
      </div>
      <SegmentedControl accessibilityLabel="Ticket status (large)" size="large" value={status} onChange={setStatus} options={options} />
    </div>
  );
}`}
        >
          <TicketStatusSegmentedDemo />
        </Example>
        <PropsTable rows={segmentedControlProps} />
      </ComponentCard>

      <ComponentCard id="tag-input" name="TagInput" summary="A controlled tag field that commits tags on Enter, comma or blur.">
        <Example
          label="Suggestions"
          layout="plain"
          code={`function RegionsField() {
  const [values, setValues] = React.useState(["North", "South"]);
  return (
    <TagInput
      label="Regions"
      values={values}
      onChange={setValues}
      placeholder="Type a region and press Enter"
      suggestions={["North", "South", "East", "West", "Central"]}
      helpText="Press Enter or comma to add. Backspace removes the last tag."
    />
  );
}`}
        >
          <RegionsTagInputDemo />
        </Example>
        <Example
          label="Maximum tags"
          layout="plain"
          code={`function ChannelsField() {
  const [values, setValues] = React.useState(["Email", "SMS"]);
  return (
    <TagInput label="Notification channels" labelHidden required max={3}
      values={values} onChange={setValues} placeholder="Add channel"
      suggestions={["Email", "SMS", "Push", "Webhook"]}
      helpText={\`\${values.length} of 3 tags used.\`} />
  );
}`}
        >
          <ChannelsTagInputDemo />
        </Example>
        <PropsTable rows={tagInputProps} />
      </ComponentCard>

      <ComponentCard id="loading-state" name="LoadingState" summary="A centred loading placeholder with spinner, title and optional action.">
        <Example
          label="Card"
          layout="plain"
          code={`<LoadingState
  title="Loading purchase orders"
  description="Fetching open orders and supplier confirmations."
  action={<Button size="slim" variant="secondary">Cancel</Button>}
/>`}
        >
          <LoadingCardDemo />
        </Example>
        <Example
          label="Inline with spinner"
          layout="plain"
          code={`<LoadingState
  card={false}
  spinner={<Spinner size="large" accessibilityLabel="Loading stock levels" />}
  title="Loading stock levels"
  description="Checking on-hand quantities across all locations."
/>`}
        >
          <LoadingInlineDemo />
        </Example>
        <PropsTable rows={loadingStateProps} />
      </ComponentCard>

      <ComponentCard id="filter-bar" name="FilterBar" summary="A composable filter header with search, selects, active filters and actions.">
        <Example
          label="Full filter bar"
          layout="plain"
          code={`function InventoryFilterBar() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [location, setLocation] = React.useState("");
  const activeFilters: FilterBarActiveFilter[] = [];
  if (status !== "") activeFilters.push({ key: "status", label: "Status: " + status, onRemove: () => setStatus("") });
  if (location !== "") activeFilters.push({ key: "location", label: "Location: " + location, onRemove: () => setLocation("") });

  return (
    <FilterBar
      search={{ value: query, onChange: setQuery, placeholder: "Search products, SKUs, or barcodes" }}
      filters={[
        { key: "status", label: "Status", value: status, options: STATUS_FILTER_OPTIONS, onChange: setStatus },
        { key: "location", label: "Location", value: location, options: LOCATION_FILTER_OPTIONS, onChange: setLocation },
      ]}
      activeFilters={activeFilters}
      onClearAll={() => { setQuery(""); setStatus(""); setLocation(""); }}
      actions={<Button size="slim" variant="secondary" leadingIcon={<PlusIcon size={16} />}>Save view</Button>}
    />
  );
}`}
        >
          <InventoryFilterBarDemo />
        </Example>
        <Example
          label="Search only"
          layout="plain"
          code={`function OrderSearchBar() {
  const [query, setQuery] = React.useState("");
  return (
    <FilterBar
      search={{ value: query, onChange: setQuery, label: "Search orders", placeholder: "Order number or customer" }}
      actions={<Button size="slim" variant="secondary" onClick={() => setQuery("")}>Reset</Button>}
    />
  );
}`}
        >
          <SearchOnlyFilterBarDemo />
        </Example>
        <PropsTable rows={filterBarProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description: "Inventory metrics, usage meters, product rows, status badges and filter patterns.",
  components,
};
