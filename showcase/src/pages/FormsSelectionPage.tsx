import * as React from "react";
import {
  Button,
  Checkbox,
  ChoiceList,
  Filters,
  RadioButton,
  RangeSlider,
  Select,
  Tag,
} from "inventoryx-ui";
import type {
  ChoiceListChoice,
  FiltersAppliedFilter,
  FiltersFilter,
  TagTone,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  FieldGroup,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

const components: ComponentMeta[] = [
  { id: "checkbox", name: "Checkbox" },
  { id: "radio-button", name: "RadioButton" },
  { id: "choice-list", name: "ChoiceList" },
  { id: "range-slider", name: "RangeSlider" },
  { id: "tag", name: "Tag" },
  { id: "filters", name: "Filters" },
];

const readoutStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  color: "var(--color-text-subtle)",
};

/* -------------------------------------------------------------------------- */
/*  Checkbox                                                                  */
/* -------------------------------------------------------------------------- */

const checkboxProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Visible label, associated with the input through htmlFor and id. Required." },
  { name: "checked / defaultChecked", type: "boolean", default: "false", description: "Controlled checked state, or the initial uncontrolled state." },
  { name: "onChange", type: "(checked: boolean, id: string) => void", description: "Called with the next checked state and the resolved input id." },
  { name: "indeterminate", type: "boolean", default: "false", description: "Draws a minus icon; independent of checked." },
  { name: "helpText", type: "ReactNode", description: "Hint shown under the label. Hidden while error has content." },
  { name: "error", type: "ReactNode", description: "Replaces helpText, marks the input invalid and announces the alert." },
  { name: "disabled", type: "boolean", default: "false", description: "Dims the control and blocks interaction." },
];

function CheckboxBasicsDemo() {
  const [notify, setNotify] = React.useState(true);
  const [lastId, setLastId] = React.useState("—");

  return (
    <div className="sc-stack" style={{ gap: 14, maxWidth: 460 }}>
      <Checkbox
        id="notify-low-stock"
        label="Notify me when stock runs low"
        checked={notify}
        onChange={(checked, id) => {
          setNotify(checked);
          setLastId(id);
        }}
      />
      <Checkbox label="Require lot numbers on receiving" defaultChecked />
      <span style={readoutStyle}>last onChange id: {lastId}</span>
    </div>
  );
}

const WAREHOUSES = [
  { value: "east", label: "East warehouse" },
  { value: "west", label: "West warehouse" },
  { value: "central", label: "Central warehouse" },
];

function IndeterminateCheckboxDemo() {
  const [selected, setSelected] = React.useState<string[]>(["east"]);
  const allSelected = selected.length === WAREHOUSES.length;
  const someSelected = selected.length > 0 && !allSelected;

  return (
    <div className="sc-stack" style={{ gap: 10, maxWidth: 420 }}>
      <Checkbox
        label="All warehouses"
        checked={allSelected}
        indeterminate={someSelected}
        onChange={(checked) =>
          setSelected(checked ? WAREHOUSES.map((item) => item.value) : [])
        }
      />
      <div className="sc-stack" style={{ gap: 10, paddingInlineStart: 26 }}>
        {WAREHOUSES.map((item) => (
          <Checkbox
            key={item.value}
            label={item.label}
            checked={selected.includes(item.value)}
            onChange={(checked) =>
              setSelected((current) =>
                checked
                  ? [...current, item.value]
                  : current.filter((value) => value !== item.value),
              )
            }
          />
        ))}
      </div>
      <span style={readoutStyle}>
        {selected.length} of {WAREHOUSES.length} selected
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  RadioButton                                                               */
/* -------------------------------------------------------------------------- */

const radioProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Visible label, associated with the input through htmlFor and id. Required." },
  { name: "checked / defaultChecked", type: "boolean", default: "false", description: "Controlled checked state, or the initially selected radio." },
  { name: "onChange", type: "(checked: boolean, id: string) => void", description: "Called when this radio is selected or deselected." },
  { name: "name", type: "string", description: "Group name shared by the radios." },
  { name: "value", type: "string", description: "Value submitted with the form and used to identify the option." },
  { name: "helpText", type: "ReactNode", description: "Hint shown under this option's label." },
  { name: "error", type: "ReactNode", description: "Replaces helpText and marks this radio invalid." },
  { name: "disabled", type: "boolean", default: "false", description: "Dims the option and blocks selection." },
];

const FULFILMENT_OPTIONS = [
  { value: "standard", label: "Standard delivery", helpText: "3–5 business days." },
  { value: "express", label: "Express delivery", helpText: "Next business day." },
  { value: "pickup", label: "Warehouse pickup", helpText: "Ready in 2 hours." },
];

function ControlledRadioGroupDemo() {
  const [method, setMethod] = React.useState("standard");
  const [lastId, setLastId] = React.useState("—");

  return (
    <div className="sc-stack" style={{ gap: 12, maxWidth: 440 }}>
      {FULFILMENT_OPTIONS.map((option) => (
        <RadioButton
          key={option.value}
          id={`fulfilment-${option.value}`}
          name="fulfilment"
          value={option.value}
          label={option.label}
          helpText={option.helpText}
          checked={method === option.value}
          onChange={(checked, id) => {
            if (checked) {
              setMethod(option.value);
              setLastId(id);
            }
          }}
        />
      ))}
      <span style={readoutStyle}>
        selected: {method} · last onChange id: {lastId}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ChoiceList                                                                */
/* -------------------------------------------------------------------------- */

const choiceListProps: PropRow[] = [
  { name: "choices", type: "ChoiceListChoice[]", description: "{ label, value, helpText?, disabled? } items. Required." },
  { name: "selected", type: "string[]", description: "Selected choice values; always a controlled array. Required." },
  { name: "onChange", type: "(selected: string[], name?: string) => void", description: "Called with the next selection array. Required." },
  { name: "title", type: "ReactNode", description: "Legend for the fieldset." },
  { name: "allowMultiple", type: "boolean", default: "false", description: "Renders checkboxes instead of a single-select radio group." },
  { name: "layout", type: '"stack" | "inline"', default: '"stack"', description: "Stack choices vertically or wrap them in a row." },
  { name: "appearance", type: '"default" | "card"', default: '"default"', description: "card draws each choice as a bordered box." },
  { name: "error", type: "ReactNode", description: "Message below the choices; marks the fieldset invalid." },
];

const SHIPPING_CHOICES: ChoiceListChoice[] = [
  { label: "Ground", value: "ground", helpText: "4–6 business days." },
  { label: "Expedited", value: "expedited", helpText: "2 business days." },
  {
    label: "Freight",
    value: "freight",
    helpText: "Pallet delivery, 5–8 business days.",
    disabled: true,
  },
];

function ChoiceListSingleDemo() {
  const [selected, setSelected] = React.useState(["ground"]);

  return (
    <div style={{ maxWidth: 440 }}>
      <ChoiceList
        title="Shipping speed"
        name="shipping-speed"
        choices={SHIPPING_CHOICES}
        selected={selected}
        onChange={setSelected}
      />
    </div>
  );
}

const CHANNEL_CHOICES: ChoiceListChoice[] = [
  {
    label: "Online store",
    value: "online",
    helpText: "Checkout on your own domain.",
  },
  {
    label: "Marketplace",
    value: "marketplace",
    helpText: "Listings synced to third-party marketplaces.",
  },
  {
    label: "Wholesale",
    value: "wholesale",
    helpText: "B2B price lists and net terms.",
  },
];

function ChoiceListMultipleDemo() {
  const [selected, setSelected] = React.useState(["online", "wholesale"]);

  return (
    <div style={{ maxWidth: 440 }}>
      <ChoiceList
        title="Sales channels"
        name="sales-channels"
        allowMultiple
        appearance="card"
        choices={CHANNEL_CHOICES}
        selected={selected}
        onChange={setSelected}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  RangeSlider                                                               */
/* -------------------------------------------------------------------------- */

const rangeSliderProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Field label, linked to the start input. Required." },
  { name: "value", type: "number | [number, number]", description: "Current number or [start, end] tuple. Fully controlled. Required." },
  { name: "onChange", type: "(value: V) => void", description: "Called with the next number or [start, end] tuple. Required." },
  { name: "min / max", type: "number", default: "0 / 100", description: "Range bounds." },
  { name: "step", type: "number", default: "1", description: "Step increment." },
  { name: "minDistance", type: "number", default: "0", description: "Dual mode only. Minimum gap between the two thumbs." },
  { name: "output", type: "ReactNode", description: "Replaces the readout in an aria-hidden span." },
  { name: "error", type: "ReactNode", description: "Replaces helpText and marks the inputs invalid." },
];

function ReorderPointDemo() {
  const [value, setValue] = React.useState(40);

  return (
    <div style={{ maxWidth: 400 }}>
      <RangeSlider
        label="Reorder point"
        value={value}
        onChange={setValue}
        min={0}
        max={200}
        step={5}
        suffix=" units"
        helpText="Send a purchase order when stock falls below this level."
      />
    </div>
  );
}

function PriceRangeDemo() {
  const [range, setRange] = React.useState<[number, number]>([20, 80]);

  return (
    <div style={{ maxWidth: 400 }}>
      <RangeSlider
        label="Unit price range"
        value={range}
        onChange={setRange}
        min={0}
        max={100}
        step={5}
        minDistance={10}
        prefix="$"
        suffix=" USD"
        output={`$${range[0]} – $${range[1]}`}
        helpText="Thumbs stay at least $10 apart."
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tag                                                                       */
/* -------------------------------------------------------------------------- */

const tagProps: PropRow[] = [
  { name: "children", type: "ReactNode", description: "Tag content. Required." },
  { name: "tone", type: "TagTone", default: '"default"', description: "Colour tone such as default, info, success, warning or critical." },
  { name: "size", type: '"micro" | "slim" | "medium"', default: '"medium"', description: "Padding and font size." },
  { name: "onRemove", type: "() => void", description: "Adds a remove button." },
  { name: "onClick", type: "() => void", description: "Makes the tag interactive as a button." },
  { name: "url", type: "string", description: "Renders the tag as an anchor." },
  { name: "disabled", type: "boolean", default: "false", description: "Blocks clicks, navigation and removal with neutral colours." },
];

const TAG_TONES: TagTone[] = [
  "default",
  "info",
  "success",
  "warning",
  "critical",
  "attention",
  "new",
  "magic",
  "primary",
  "primary-strong",
  "primary-solid",
  "danger",
  "danger-strong",
  "new-strong",
  "info-strong",
  "success-strong",
  "warning-strong",
  "critical-strong",
  "attention-strong",
  "read-only",
  "enabled",
];

const INITIAL_TAGS = ["Apparel", "Footwear", "Accessories", "Headwear"];

const PRIORITIES = [
  { value: "attention", label: "Low" },
  { value: "warning", label: "Medium" },
  { value: "critical", label: "High" },
] as const;

function TagInteractionDemo() {
  const [tags, setTags] = React.useState<string[]>(INITIAL_TAGS);
  const [priority, setPriority] = React.useState<string>("warning");

  return (
    <div className="sc-stack" style={{ gap: 16 }}>
      <FieldGroup label="Removable">
        <div className="sc-row" style={{ gap: 8 }}>
          {tags.map((tag) => (
            <Tag
              key={tag}
              onRemove={() =>
                setTags((current) => current.filter((item) => item !== tag))
              }
            >
              {tag}
            </Tag>
          ))}
          {tags.length === 0 ? (
            <span style={{ fontSize: "0.84rem", color: "var(--color-text-subtle)" }}>
              All tags removed.
            </span>
          ) : null}
        </div>
      </FieldGroup>
      <FieldGroup label="Clickable — select one">
        <div className="sc-row" style={{ gap: 8 }}>
          {PRIORITIES.map((item) => (
            <Tag
              key={item.value}
              tone={priority === item.value ? "primary" : item.value}
              aria-pressed={priority === item.value}
              onClick={() => setPriority(item.value)}
            >
              {item.label}
            </Tag>
          ))}
        </div>
      </FieldGroup>
      <span style={readoutStyle}>selected priority: {priority}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Filters                                                                   */
/* -------------------------------------------------------------------------- */

const filtersProps: PropRow[] = [
  { name: "filters", type: "FiltersFilter[]", description: "{ key, label, filter, shortcut?, pinned? } items. Required." },
  { name: "appliedFilters", type: "FiltersAppliedFilter[]", description: "{ key, label, onRemove } entries shown as removable Tags. Required." },
  { name: "queryValue", type: "string", description: "Controlled value of the search field." },
  { name: "onQueryChange", type: "(value: string) => void", description: "Called as the user types in the search field." },
  { name: "onAddFilterClick", type: "(key: string) => void", description: "Called with the filter key when a panel item or pinned filter is clicked." },
  { name: "onClearAll", type: "() => void", description: "Adds a Clear all button when appliedFilters is not empty." },
  { name: "pinnedFilters", type: "string[]", description: "Extra filter keys shown as pinned buttons." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the search field, buttons and applied-filter controls." },
];

const STATUS_OPTIONS = [
  { value: "in-stock", label: "In stock" },
  { value: "low-stock", label: "Low stock" },
  { value: "out-of-stock", label: "Out of stock" },
];

const CATEGORY_OPTIONS = [
  { value: "apparel", label: "Apparel" },
  { value: "footwear", label: "Footwear" },
  { value: "accessories", label: "Accessories" },
];

function ProductFiltersDemo() {
  const [query, setQuery] = React.useState("");
  const [statuses, setStatuses] = React.useState<string[]>(["in-stock"]);
  const [category, setCategory] = React.useState("apparel");
  const [activeKey, setActiveKey] = React.useState<string | null>(null);
  const [inlineOpen, setInlineOpen] = React.useState(false);

  const statusBody = (
    <div className="sc-stack" style={{ gap: 8 }}>
      {STATUS_OPTIONS.map((option) => (
        <Checkbox
          key={option.value}
          label={option.label}
          checked={statuses.includes(option.value)}
          onChange={(checked) =>
            setStatuses((current) =>
              checked
                ? [...current, option.value]
                : current.filter((item) => item !== option.value),
            )
          }
        />
      ))}
    </div>
  );

  const categoryBody = (
    <Select
      label="Category"
      labelHidden
      size="slim"
      placeholder="Any category"
      options={CATEGORY_OPTIONS}
      value={category}
      onChange={setCategory}
    />
  );

  const bodies: Record<string, React.ReactNode> = {
    status: statusBody,
    category: categoryBody,
  };

  const filters: FiltersFilter[] = [
    {
      key: "status",
      label: "Status",
      shortcut: "S",
      pinned: true,
      filter: statusBody,
    },
    { key: "category", label: "Category", shortcut: "C", filter: categoryBody },
  ];

  const appliedFilters: FiltersAppliedFilter[] = [];
  if (statuses.length > 0) {
    appliedFilters.push({
      key: "status",
      label: `Status: ${statuses
        .map(
          (value) =>
            STATUS_OPTIONS.find((option) => option.value === value)?.label ??
            value,
        )
        .join(", ")}`,
      onRemove: () => setStatuses([]),
    });
  }
  if (category) {
    appliedFilters.push({
      key: "category",
      label: `Category: ${
        CATEGORY_OPTIONS.find((option) => option.value === category)?.label ??
        category
      }`,
      onRemove: () => setCategory(""),
    });
  }

  const activeLabel = filters.find((filter) => filter.key === activeKey)?.label;
  const activeBody = activeKey ? bodies[activeKey] : null;

  return (
    <div style={{ minHeight: 380, width: "100%" }}>
      <Filters
        queryValue={query}
        onQueryChange={setQuery}
        queryPlaceholder="Search products"
        filters={filters}
        pinnedFilters={["category"]}
        appliedFilters={appliedFilters}
        onAddFilterClick={(key) => {
          setActiveKey((current) => (current === key ? null : key));
          setInlineOpen(true);
        }}
        onClearAll={() => {
          setStatuses([]);
          setCategory("");
        }}
        additionalAction={
          <Button variant="secondary" size="slim">
            Save view
          </Button>
        }
      >
        {inlineOpen && activeKey && activeBody ? (
          <div
            className="sc-panel sc-panel--tint"
            style={{ marginTop: 12, padding: 16 }}
          >
            <div
              className="sc-row"
              style={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <span className="sc-field-group__label">
                {activeLabel} · active filter panel
              </span>
              <Button
                variant="secondary"
                size="slim"
                onClick={() => {
                  setInlineOpen(false);
                  setActiveKey(null);
                }}
              >
                Done
              </Button>
            </div>
            <div style={{ marginTop: 12 }}>{activeBody}</div>
          </div>
        ) : null}
      </Filters>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function FormsSelectionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Forms — selection & filters"
        lead="Selection controls: checkboxes, radios, choice lists, range sliders, tags and a filter toolbar."
      />

      <ComponentCard
        id="checkbox"
        name="Checkbox"
        summary="A labelled checkbox with controlled, uncontrolled and indeterminate states."
      >
        <Example
          label="Controlled and uncontrolled"
          layout="plain"
          code={`function NotifyCheckbox() {
  const [notify, setNotify] = React.useState(true);
  const [lastId, setLastId] = React.useState("");

  return (
    <>
      <Checkbox
        id="notify-low-stock"
        label="Notify me when stock runs low"
        checked={notify}
        onChange={(checked, id) => {
          setNotify(checked);
          setLastId(id);
        }}
      />
      <Checkbox label="Require lot numbers on receiving" defaultChecked />
    </>
  );
}`}
        >
          <CheckboxBasicsDemo />
        </Example>

        <Example
          label="Indeterminate"
          layout="plain"
          code={`const WAREHOUSES = [
  { value: "east", label: "East warehouse" },
  { value: "west", label: "West warehouse" },
  { value: "central", label: "Central warehouse" },
];

function AllWarehouses() {
  const [selected, setSelected] = React.useState(["east"]);
  const allSelected = selected.length === WAREHOUSES.length;
  const someSelected = selected.length > 0 && !allSelected;

  return (
    <>
      <Checkbox
        label="All warehouses"
        checked={allSelected}
        indeterminate={someSelected}
        onChange={(checked) =>
          setSelected(checked ? WAREHOUSES.map((item) => item.value) : [])
        }
      />
      {WAREHOUSES.map((item) => (
        <Checkbox
          key={item.value}
          label={item.label}
          checked={selected.includes(item.value)}
          onChange={(checked) =>
            setSelected((current) =>
              checked
                ? [...current, item.value]
                : current.filter((value) => value !== item.value),
            )
          }
        />
      ))}
    </>
  );
}`}
        >
          <IndeterminateCheckboxDemo />
        </Example>

        <PropsTable rows={checkboxProps} />
      </ComponentCard>

      <ComponentCard
        id="radio-button"
        name="RadioButton"
        summary="A single radio option grouped by shared name, controlled or uncontrolled."
      >
        <Example
          label="Controlled group"
          layout="plain"
          code={`const OPTIONS = [
  { value: "standard", label: "Standard delivery", helpText: "3–5 business days." },
  { value: "express", label: "Express delivery", helpText: "Next business day." },
  { value: "pickup", label: "Warehouse pickup", helpText: "Ready in 2 hours." },
];

function FulfilmentMethod() {
  const [method, setMethod] = React.useState("standard");
  const [lastId, setLastId] = React.useState("");

  return (
    <>
      {OPTIONS.map((option) => (
        <RadioButton
          key={option.value}
          id={\`fulfilment-\${option.value}\`}
          name="fulfilment"
          value={option.value}
          label={option.label}
          helpText={option.helpText}
          checked={method === option.value}
          onChange={(checked, id) => {
            if (checked) {
              setMethod(option.value);
              setLastId(id);
            }
          }}
        />
      ))}
      <span>selected: {method}</span>
    </>
  );
}`}
        >
          <ControlledRadioGroupDemo />
        </Example>

        <PropsTable rows={radioProps} />
      </ComponentCard>

      <ComponentCard
        id="choice-list"
        name="ChoiceList"
        summary="A fieldset of radio or checkbox choices with title, layout and card styling."
      >
        <Example
          label="Single choice"
          layout="plain"
          code={`const CHOICES = [
  { label: "Ground", value: "ground", helpText: "4–6 business days." },
  { label: "Expedited", value: "expedited", helpText: "2 business days." },
  {
    label: "Freight",
    value: "freight",
    helpText: "Pallet delivery, 5–8 business days.",
    disabled: true,
  },
];

function ShippingSpeed() {
  const [selected, setSelected] = React.useState(["ground"]);
  return (
    <ChoiceList
      title="Shipping speed"
      name="shipping-speed"
      choices={CHOICES}
      selected={selected}
      onChange={setSelected}
    />
  );
}`}
        >
          <ChoiceListSingleDemo />
        </Example>

        <Example
          label="Multiple choices as cards"
          layout="plain"
          code={`const CHANNELS = [
  { label: "Online store", value: "online", helpText: "Checkout on your own domain." },
  { label: "Marketplace", value: "marketplace", helpText: "Listings synced to third-party marketplaces." },
  { label: "Wholesale", value: "wholesale", helpText: "B2B price lists and net terms." },
];

function SalesChannels() {
  const [selected, setSelected] = React.useState(["online", "wholesale"]);
  return (
    <ChoiceList
      title="Sales channels"
      name="sales-channels"
      allowMultiple
      appearance="card"
      choices={CHANNELS}
      selected={selected}
      onChange={setSelected}
    />
  );
}`}
        >
          <ChoiceListMultipleDemo />
        </Example>

        <PropsTable rows={choiceListProps} />
      </ComponentCard>

      <ComponentCard
        id="range-slider"
        name="RangeSlider"
        summary="A fully controlled slider for one value or a dual start–end range."
      >
        <Example
          label="Single value"
          layout="plain"
          code={`function ReorderPoint() {
  const [value, setValue] = React.useState(40);

  return (
    <RangeSlider
      label="Reorder point"
      value={value}
      onChange={setValue}
      min={0}
      max={200}
      step={5}
      suffix=" units"
      helpText="Send a purchase order when stock falls below this level."
    />
  );
}`}
        >
          <ReorderPointDemo />
        </Example>

        <Example
          label="Dual range"
          layout="plain"
          code={`function PriceRange() {
  const [range, setRange] = React.useState<[number, number]>([20, 80]);

  return (
    <RangeSlider
      label="Unit price range"
      value={range}
      onChange={setRange}
      min={0}
      max={100}
      step={5}
      minDistance={10}
      prefix="$"
      suffix=" USD"
      output={\`$\${range[0]} – $\${range[1]}\`}
      helpText="Thumbs stay at least $10 apart."
    />
  );
}`}
        >
          <PriceRangeDemo />
        </Example>

        <PropsTable rows={rangeSliderProps} />
      </ComponentCard>

      <ComponentCard
        id="tag"
        name="Tag"
        summary="A compact pill for statuses and selections, with tones, links and removal."
      >
        <Example
          label="Tones"
          layout="wrap"
          code={`const TONES: TagTone[] = [
  "default", "info", "success", "warning", "critical", "attention", "new", "magic",
  "primary", "primary-strong", "primary-solid", "danger", "danger-strong",
  "new-strong", "info-strong", "success-strong", "warning-strong",
  "critical-strong", "attention-strong", "read-only", "enabled",
];

{TONES.map((tone) => (
  <Tag key={tone} tone={tone}>
    {tone}
  </Tag>
))}`}
        >
          {TAG_TONES.map((tone) => (
            <Tag key={tone} tone={tone}>
              {tone}
            </Tag>
          ))}
        </Example>

        <Example
          label="Removable and clickable"
          layout="plain"
          code={`const INITIAL_TAGS = ["Apparel", "Footwear", "Accessories", "Headwear"];
const PRIORITIES = [
  { value: "attention", label: "Low" },
  { value: "warning", label: "Medium" },
  { value: "critical", label: "High" },
] as const;

function TagSelection() {
  const [tags, setTags] = React.useState(INITIAL_TAGS);
  const [priority, setPriority] = React.useState("warning");

  return (
    <>
      {tags.map((tag) => (
        <Tag
          key={tag}
          onRemove={() =>
            setTags((current) => current.filter((item) => item !== tag))
          }
        >
          {tag}
        </Tag>
      ))}
      {PRIORITIES.map((item) => (
        <Tag
          key={item.value}
          tone={priority === item.value ? "primary" : item.value}
          aria-pressed={priority === item.value}
          onClick={() => setPriority(item.value)}
        >
          {item.label}
        </Tag>
      ))}
    </>
  );
}`}
        >
          <TagInteractionDemo />
        </Example>

        <PropsTable rows={tagProps} />
      </ComponentCard>

      <ComponentCard
        id="filters"
        name="Filters"
        summary="A search-and-filter toolbar with an Add filter popover and removable applied filters."
      >
        <Example
          label="Stateful toolbar"
          layout="plain"
          code={`const STATUS_OPTIONS = [
  { value: "in-stock", label: "In stock" },
  { value: "low-stock", label: "Low stock" },
  { value: "out-of-stock", label: "Out of stock" },
];

const CATEGORY_OPTIONS = [
  { value: "apparel", label: "Apparel" },
  { value: "footwear", label: "Footwear" },
  { value: "accessories", label: "Accessories" },
];

function ProductFilters() {
  const [query, setQuery] = React.useState("");
  const [statuses, setStatuses] = React.useState(["in-stock"]);
  const [category, setCategory] = React.useState("apparel");
  const [activeKey, setActiveKey] = React.useState<string | null>(null);
  const [inlineOpen, setInlineOpen] = React.useState(false);

  const bodies: Record<string, React.ReactNode> = {
    status: (
      <div className="sc-stack" style={{ gap: 8 }}>
        {STATUS_OPTIONS.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={statuses.includes(option.value)}
            onChange={(checked) =>
              setStatuses((current) =>
                checked
                  ? [...current, option.value]
                  : current.filter((item) => item !== option.value),
              )
            }
          />
        ))}
      </div>
    ),
    category: (
      <Select
        label="Category"
        labelHidden
        size="slim"
        placeholder="Any category"
        options={CATEGORY_OPTIONS}
        value={category}
        onChange={setCategory}
      />
    ),
  };

  const filters: FiltersFilter[] = [
    { key: "status", label: "Status", shortcut: "S", pinned: true, filter: bodies.status },
    { key: "category", label: "Category", shortcut: "C", filter: bodies.category },
  ];

  const appliedFilters: FiltersAppliedFilter[] = [];
  if (statuses.length > 0) {
    appliedFilters.push({
      key: "status",
      label: \`Status: \${statuses
        .map((value) => STATUS_OPTIONS.find((option) => option.value === value)?.label ?? value)
        .join(", ")}\`,
      onRemove: () => setStatuses([]),
    });
  }
  if (category) {
    appliedFilters.push({
      key: "category",
      label: \`Category: \${CATEGORY_OPTIONS.find((option) => option.value === category)?.label ?? category}\`,
      onRemove: () => setCategory(""),
    });
  }

  const activeLabel = filters.find((filter) => filter.key === activeKey)?.label;

  return (
    <Filters
      queryValue={query}
      onQueryChange={setQuery}
      queryPlaceholder="Search products"
      filters={filters}
      pinnedFilters={["category"]}
      appliedFilters={appliedFilters}
      onAddFilterClick={(key) => {
        setActiveKey((current) => (current === key ? null : key));
        setInlineOpen(true);
      }}
      onClearAll={() => {
        setStatuses([]);
        setCategory("");
      }}
      additionalAction={
        <Button variant="secondary" size="slim">Save view</Button>
      }
    >
      {inlineOpen && activeKey ? (
        <div className="sc-panel sc-panel--tint">
          <div className="sc-row" style={{ justifyContent: "space-between" }}>
            <span>{activeLabel} · active filter panel</span>
            <Button
              variant="secondary"
              size="slim"
              onClick={() => {
                setInlineOpen(false);
                setActiveKey(null);
              }}
            >
              Done
            </Button>
          </div>
          {bodies[activeKey]}
        </div>
      ) : null}
    </Filters>
  );
}`}
        >
          <ProductFiltersDemo />
        </Example>

        <PropsTable rows={filtersProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Checkbox, RadioButton, ChoiceList, RangeSlider, Tag and Filters selection components.",
  components,
};
