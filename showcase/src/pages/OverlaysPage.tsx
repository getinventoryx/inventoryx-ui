import * as React from "react";
import {
  ActionList,
  ActionMenu,
  AlertPopup,
  ArchiveIcon,
  Button,
  CheckCircleIcon,
  CheckIcon,
  Checkbox,
  ColorPicker,
  DeleteIcon,
  DuplicateIcon,
  EditIcon,
  IndexFilters,
  InfoTooltip,
  Modal,
  ModalSection,
  Popover,
  PopoverSection,
  PrintIcon,
  RefundIcon,
  Sheet,
  TextField,
  Tooltip,
  type ActionListSection,
  type IndexFiltersMode,
  type IndexFiltersSortOption,
  type IndexFiltersView,
  type PopoverCloseReason,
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
  { id: "modal", name: "Modal" },
  { id: "sheet", name: "Sheet" },
  { id: "popover", name: "Popover" },
  { id: "tooltip", name: "Tooltip" },
  { id: "info-tooltip", name: "InfoTooltip" },
  { id: "alert-popup", name: "AlertPopup" },
  { id: "action-list", name: "ActionList" },
  { id: "action-menu", name: "ActionMenu" },
  { id: "index-filters", name: "IndexFilters" },
  { id: "color-picker", name: "ColorPicker" },
];

const noteStyle: React.CSSProperties = {
  fontSize: "0.84rem",
  color: "var(--color-text-subtle)",
};

const monoStyle: React.CSSProperties = {
  padding: "2px 8px",
  borderRadius: 6,
  background: "var(--color-canvas-subdued)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
};

const modalProps: PropRow[] = [
  { name: "open", type: "boolean", description: "Controls visibility." },
  { name: "onClose", type: "() => void", description: "Called by close button, Escape and outside clicks." },
  { name: "title", type: "ReactNode", description: "Dialog heading, also used for aria-labelledby." },
  { name: "primaryAction", type: "ReactNode", description: "Footer primary action." },
  { name: "secondaryActions", type: "ReactNode", description: "Footer actions rendered before the primary action." },
  { name: "sectioned", type: "boolean", default: "false", description: "Removes padding so ModalSection children supply it." },
  { name: "size", type: '"small" | "medium" | "large" | "max" | "full-screen"', default: '"medium"', description: "Dialog max-width; fills the viewport below 640px." },
  { name: "initialFocus", type: '"first" | "container"', default: '"container"', description: "Focus the panel or its first focusable element." },
];

const sheetProps: PropRow[] = [
  { name: "open", type: "boolean", description: "Controls visibility." },
  { name: "onClose", type: "() => void", description: "Called by close button, Escape and outside clicks." },
  { name: "title", type: "ReactNode", description: "Sheet heading." },
  { name: "children", type: "ReactNode", description: "Scrollable body content." },
  { name: "primaryAction", type: "ReactNode", description: "Footer primary action." },
  { name: "secondaryActions", type: "ReactNode", description: "Footer actions rendered before the primary action." },
  { name: "accessibilityLabel", type: "string", description: "aria-label used when no title is given." },
];

const popoverProps: PropRow[] = [
  { name: "active", type: "boolean", description: "Controls visibility." },
  { name: "onClose", type: "(reason: PopoverCloseReason) => void", description: 'Called with "escape", "outside", "scroll" or "blur".' },
  { name: "activator", type: "ReactElement", description: "Single trigger element cloned with aria attributes." },
  { name: "preferredPosition", type: '"above" | "below" | "mostSpace"', default: '"below"', description: "Preferred side; flips when it does not fit." },
  { name: "preferredAlignment", type: '"start" | "center" | "end"', default: '"start"', description: "Horizontal alignment to the activator." },
  { name: "sectioned", type: "boolean", default: "false", description: "Lets PopoverSection children supply padding and dividers." },
  { name: "fluidContent", type: "boolean", default: "false", description: "Gives the pane a fixed 28rem width." },
  { name: "autoFocus", type: "boolean", default: "false", description: "Focuses the first focusable element when opened." },
];

const tooltipProps: PropRow[] = [
  { name: "content", type: "ReactNode", description: "Content shown in the bubble." },
  { name: "children", type: "ReactNode", description: "Trigger element or text." },
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Requested side; flips near the viewport edge." },
  { name: "hasUnderline", type: "boolean", default: "false", description: "Adds a dotted underline to the trigger." },
  { name: "delay", type: "number", default: "300", description: "Hover delay in milliseconds." },
  { name: "focusDelay", type: "number", description: "Focus delay in milliseconds." },
  { name: "accessibilityLabel", type: "string", description: "aria-label for the focusable trigger wrapper." },
];

const infoTooltipProps: PropRow[] = [
  { name: "content", type: "ReactNode", description: "Tooltip content shown by the icon." },
  { name: "accessibilityLabel", type: "string", default: '"More information"', description: "Accessible name of the icon button." },
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Requested tooltip side." },
  { name: "delay", type: "number", description: "Hover delay in milliseconds." },
  { name: "size", type: '"small" | "medium"', default: '"small"', description: "Icon size: 16px or 20px." },
];

const alertPopupProps: PropRow[] = [
  { name: "open", type: "boolean", description: "Controls visibility." },
  { name: "onClose", type: "() => void", description: "Called on dismissal." },
  { name: "title", type: "ReactNode", description: "Dialog title." },
  { name: "children", type: "ReactNode", description: "Message body." },
  { name: "primaryAction", type: "AlertPopupAction | ReactNode", description: "Primary action descriptor or element." },
  { name: "secondaryAction", type: "AlertPopupAction | ReactNode", description: "Secondary action descriptor or element." },
  { name: "closeOnAction", type: "boolean", default: "true", description: "Calls onClose after an action descriptor runs." },
];

const alertPopupActionProps: PropRow[] = [
  { name: "content", type: "ReactNode", description: "Button label. Defaults to Continue or Cancel." },
  { name: "onAction", type: "() => void", description: "Runs before onClose." },
  { name: "tone", type: '"default" | "critical" | "success"', default: '"default"', description: "Button tone." },
  { name: "loading", type: "boolean", description: "Shows the Button loading state." },
  { name: "disabled", type: "boolean", description: "Disables the action button." },
];

const actionListProps: PropRow[] = [
  { name: "items", type: "ActionListItem[]", description: 'Flat list rendered with role="menu".' },
  { name: "sections", type: "ActionListSection[]", description: 'Grouped list rendered with role="listbox".' },
  { name: "onAction", type: "(id?: string) => void", description: "Called with the activated item's id." },
  { name: "accessibilityLabel", type: "string", default: '"Actions"', description: "aria-label of the list container." },
];

const actionMenuProps: PropRow[] = [
  { name: "actions", type: "ActionMenuAction[]", description: "Inline action buttons that roll up when space runs out." },
  { name: "groups", type: "ActionMenuGroup[]", description: "Extra grouped sections inside the overflow menu." },
  { name: "rollup", type: "boolean", default: "true", description: "Moves actions that do not fit into the overflow menu." },
  { name: "rollupActionsLabel", type: "string", default: '"More actions"', description: "Label of the overflow trigger." },
  { name: "onActionRollup", type: "(hasRolledUp: boolean) => void", description: "Called when actions start or stop being rolled up." },
  { name: "onAction", type: "(id?: string) => void", description: "Called with the action id. The menu closes first." },
];

const indexFiltersProps: PropRow[] = [
  { name: "mode", type: '"DEFAULT" | "FILTERING" | "EDITING_COLUMNS"', description: "Current mode." },
  { name: "setMode", type: "(mode: IndexFiltersMode) => void", description: "Changes mode." },
  { name: "sortOptions", type: "IndexFiltersSortOption[]", description: "Populates the Sort popover." },
  { name: "sortSelected", type: "string[]", default: "[]", description: "Values marked selected in the sort list." },
  { name: "onSort", type: "(value: string[]) => void", description: "Called with a single-item array when a sort option is chosen." },
  { name: "primaryAction", type: "IndexFiltersAction", description: "Primary Button in the edit actions." },
  { name: "onAddFilterClick", type: "() => void", description: "Shows and handles the Filter button." },
  { name: "children", type: "ReactNode", description: "Filter panel rendered in FILTERING mode." },
];

const indexFiltersShapeProps: PropRow[] = [
  { name: "IndexFiltersSortOption", type: "{ label, value, directionLabel?, disabled? }", description: "value is passed to onSort." },
  { name: "IndexFiltersView", type: "{ id, content, accessibilityLabel? }", description: "Tab descriptor for saved views." },
  { name: "IndexFiltersAction", type: "{ content?, onAction, disabled?, loading? }", description: "content defaults to Apply or Cancel." },
];

const colorPickerProps: PropRow[] = [
  { name: "value", type: "string", description: "Controlled colour as a hex string." },
  { name: "onChange", type: "(hex: string) => void", description: "Called with a normalised hex value." },
  { name: "presets", type: "ColorPickerPreset[]", description: "Token names or { token, label? } objects." },
  { name: "allowAlpha", type: "boolean", default: "false", description: "Shows the alpha slider and emits #rrggbbaa." },
  { name: "label", type: "string", default: '"Colour"', description: "Visible label." },
  { name: "accessibilityLabel", type: "string", description: "Overrides the swatch button's aria-label." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the swatch and popover controls." },
];

function ModalDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit shipping address</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit shipping address"
        closeLabel="Close shipping address"
        sectioned
        primaryAction={<Button onClick={() => setOpen(false)}>Save address</Button>}
        secondaryActions={<Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>}
      >
        <ModalSection><TextField label="Recipient" defaultValue="Dana Whitfield" /></ModalSection>
        <ModalSection><TextField label="Street" defaultValue="410 Market Street" helpText="Include apartment or unit number." /></ModalSection>
        <ModalSection><TextField label="City" defaultValue="San Francisco" /></ModalSection>
      </Modal>
    </>
  );
}

function SheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>View order #1042</Button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Order #1042"
        primaryAction={<Button onClick={() => setOpen(false)}>Fulfil order</Button>}
        secondaryActions={<Button variant="secondary" onClick={() => setOpen(false)}>Print packing slip</Button>}
      >
        <p style={{ marginTop: 0, fontWeight: 600 }}>3 line items · $184.00</p>
        <ul className="sc-bullets">
          <li>Trail Runner Cap, Sand, quantity 2</li>
          <li>Merino Crew Sock, Grey, quantity 4</li>
          <li>Canvas Tote, Natural, quantity 1</li>
        </ul>
      </Sheet>
    </>
  );
}

function PopoverFormDemo() {
  const [active, setActive] = React.useState(false);
  const [reason, setReason] = React.useState<PopoverCloseReason | null>(null);
  const close = (nextReason?: PopoverCloseReason) => {
    setActive(false);
    if (nextReason) setReason(nextReason);
  };

  return (
    <div className="sc-row" style={{ gap: 12, flexWrap: "wrap" }}>
      <Popover
        active={active}
        onClose={(nextReason) => close(nextReason)}
        sectioned
        fluidContent
        autoFocus
        activator={
          <Button variant="secondary" onClick={() => setActive((current) => !current)}>
            Apply discount
          </Button>
        }
      >
        <PopoverSection>
          <TextField label="Discount code" defaultValue="WELCOME10" />
        </PopoverSection>
        <PopoverSection>
          <div className="sc-row" style={{ gap: 8 }}>
            <Button size="slim" onClick={() => close()}>Apply code</Button>
            <Button size="slim" variant="secondary" onClick={() => close()}>Cancel</Button>
          </div>
        </PopoverSection>
      </Popover>
      <span style={noteStyle}>last close reason: {reason ?? "—"}</span>
    </div>
  );
}

function AlertDeleteDemo() {
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState("No product deleted.");
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const handleDelete = () => {
    setBusy(true);
    timer.current = setTimeout(() => {
      setBusy(false);
      setOpen(false);
      setStatus('Deleted "Trail Runner Cap".');
    }, 1100);
  };

  return (
    <div className="sc-stack" style={{ gap: 10 }}>
      <div className="sc-row" style={{ gap: 12, flexWrap: "wrap" }}>
        <Button tone="critical" onClick={() => setOpen(true)}>Delete product</Button>
        <span style={noteStyle}>{status}</span>
      </div>
      <AlertPopup
        open={open}
        onClose={() => { if (!busy) setOpen(false); }}
        title='Delete "Trail Runner Cap"?'
        closeOnAction={false}
        primaryAction={{ content: "Delete product", tone: "critical", loading: busy, onAction: handleDelete }}
        secondaryAction={{ content: "Cancel", disabled: busy, onAction: () => setOpen(false) }}
      >
        <p style={{ margin: 0 }}>This removes the product from all locations and cannot be undone.</p>
      </AlertPopup>
    </div>
  );
}

const VISIBILITY_IDS = ["published", "draft", "archived"];

function ActionListSectionsDemo() {
  const [selected, setSelected] = React.useState("published");
  const sections: ActionListSection[] = [
    {
      title: "Visibility",
      items: [
        { id: "published", content: "Published", icon: <CheckCircleIcon size={16} />, selected: selected === "published" },
        { id: "draft", content: "Draft", icon: <EditIcon size={16} />, helpText: "Only store staff can see drafts.", selected: selected === "draft" },
        { id: "archived", content: "Archived", icon: <ArchiveIcon size={16} />, badge: "Read-only", selected: selected === "archived" },
      ],
    },
    {
      title: "More",
      items: [
        { id: "duplicate", content: "Duplicate product", icon: <DuplicateIcon size={16} /> },
        { id: "delete", content: "Delete product", icon: <DeleteIcon size={16} />, destructive: true, disabled: true, helpText: "Products with open orders cannot be deleted." },
      ],
    },
  ];

  return (
    <div className="sc-stack" style={{ gap: 10, maxWidth: 380 }}>
      <ActionList
        accessibilityLabel="Product visibility"
        sections={sections}
        onAction={(id) => {
          if (id && VISIBILITY_IDS.includes(id)) setSelected(id);
        }}
      />
      <span style={noteStyle}>
        selected: <code>{selected}</code>
      </span>
    </div>
  );
}

function ActionMenuRollupDemo() {
  const [chosen, setChosen] = React.useState("No action chosen.");
  return (
    <div className="sc-stack" style={{ gap: 10 }}>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <ActionMenu
          accessibilityLabel="Order actions"
          onAction={(id) => setChosen(`Chosen: ${id ?? "none"}`)}
          actions={[
            { id: "fulfil", content: "Fulfil", icon: <CheckIcon size={16} /> },
            { id: "print", content: "Print", icon: <PrintIcon size={16} /> },
            { id: "refund", content: "Refund", icon: <RefundIcon size={16} /> },
            { id: "archive", content: "Archive", icon: <ArchiveIcon size={16} /> },
            { id: "delete", content: "Delete", icon: <DeleteIcon size={16} />, destructive: true },
          ]}
        />
      </div>
      <span style={noteStyle}>{chosen}</span>
    </div>
  );
}

const filterViews: IndexFiltersView[] = [
  { id: "all", content: "All products", accessibilityLabel: "All products view" },
  { id: "low", content: "Low stock" },
  { id: "draft", content: "Drafts" },
];

const filterSortOptions: IndexFiltersSortOption[] = [
  { label: "Product name", value: "name", directionLabel: "A to Z" },
  { label: "Updated", value: "updated", directionLabel: "Newest first" },
  { label: "Stock on hand", value: "stock", directionLabel: "Lowest first" },
  { label: "Archived date", value: "archived", directionLabel: "Not available", disabled: true },
];

function IndexFiltersDemo() {
  const [mode, setMode] = React.useState<IndexFiltersMode>("DEFAULT");
  const [queryValue, setQueryValue] = React.useState("");
  const [sortSelected, setSortSelected] = React.useState(["updated"]);
  const [selectedView, setSelectedView] = React.useState("all");
  const [lowStockOnly, setLowStockOnly] = React.useState(true);
  const [draftOnly, setDraftOnly] = React.useState(false);
  const [columns, setColumns] = React.useState({ sku: true, supplier: false, margin: true });
  const [applied, setApplied] = React.useState("Nothing applied yet.");

  const toggleColumn = (key: keyof typeof columns, checked: boolean) => {
    setColumns((current) => ({ ...current, [key]: checked }));
  };

  const enabledColumns = Object.entries(columns)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key)
    .join(", ");

  return (
    <div className="sc-stack" style={{ gap: 10 }}>
      <IndexFilters
        mode={mode}
        setMode={setMode}
        queryValue={queryValue}
        onQueryChange={(value) => setQueryValue(value)}
        onAddFilterClick={() => setMode("FILTERING")}
        sortOptions={filterSortOptions}
        sortSelected={sortSelected}
        onSort={(value) => {
          setSortSelected(value);
          setApplied(`Sorted by ${value[0] ?? "none"}.`);
        }}
        views={filterViews}
        selectedView={selectedView}
        onSelectView={setSelectedView}
        cancelAction={{ onAction: () => undefined }}
        primaryAction={{
          content: mode === "EDITING_COLUMNS" ? "Save columns" : "Apply filters",
          onAction: () => {
            if (mode === "EDITING_COLUMNS") {
              setApplied(`Columns saved: ${enabledColumns || "none"}.`);
            } else {
              setApplied(
                `Filters applied:${lowStockOnly ? " low stock" : ""}${draftOnly ? " drafts" : ""}${
                  lowStockOnly || draftOnly ? "." : " none."
                }`,
              );
            }
            setMode("DEFAULT");
          },
        }}
        editingColumns={
          <div className="sc-row" style={{ gap: 20, flexWrap: "wrap" }}>
            <Checkbox label="SKU" checked={columns.sku} onChange={(checked) => toggleColumn("sku", checked)} />
            <Checkbox label="Supplier" checked={columns.supplier} onChange={(checked) => toggleColumn("supplier", checked)} />
            <Checkbox label="Margin" checked={columns.margin} onChange={(checked) => toggleColumn("margin", checked)} />
          </div>
        }
      >
        <div className="sc-row" style={{ gap: 20, flexWrap: "wrap" }}>
          <Checkbox label="Low stock only" checked={lowStockOnly} onChange={setLowStockOnly} />
          <Checkbox label="Drafts only" checked={draftOnly} onChange={setDraftOnly} />
        </div>
      </IndexFilters>
      <span style={noteStyle}>
        mode: {mode} · view: {selectedView} · sort: {sortSelected.join(", ") || "none"} · query:{" "}
        {queryValue || "—"} · {applied}
      </span>
    </div>
  );
}

function ColorPickerAlphaDemo() {
  const [value, setValue] = React.useState("#0969da");
  return (
    <div className="sc-row" style={{ gap: 16, flexWrap: "wrap" }}>
      <ColorPicker value={value} onChange={setValue} allowAlpha label="Accent colour" />
      <code style={monoStyle}>{value}</code>
    </div>
  );
}

export default function OverlaysPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Overlays"
        lead="Dialogs, drawers, popovers, tooltips, menus and filter controls that layer temporary UI above the page."
      />

      <ComponentCard
        id="modal"
        name="Modal"
        summary="A portalled, focus-trapped dialog with a title, close button and optional footer actions."
      >
        <Example
          label="Sectioned form dialog"
          code={`function EditAddress() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit shipping address</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit shipping address"
        closeLabel="Close shipping address"
        sectioned
        primaryAction={<Button onClick={() => setOpen(false)}>Save address</Button>}
        secondaryActions={<Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>}
      >
        <ModalSection><TextField label="Recipient" defaultValue="Dana Whitfield" /></ModalSection>
        <ModalSection><TextField label="Street" defaultValue="410 Market Street" helpText="Include apartment or unit number." /></ModalSection>
        <ModalSection><TextField label="City" defaultValue="San Francisco" /></ModalSection>
      </Modal>
    </>
  );
}`}
        >
          <ModalDemo />
        </Example>

        <PropsTable rows={modalProps} />
      </ComponentCard>

      <ComponentCard
        id="sheet"
        name="Sheet"
        summary="A responsive edge panel that docks right on wide screens and as a bottom sheet below 920px."
      >
        <Example
          label="Order details sheet"
          code={`function OrderSheet() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>View order #1042</Button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Order #1042"
        primaryAction={<Button onClick={() => setOpen(false)}>Fulfil order</Button>}
        secondaryActions={<Button variant="secondary" onClick={() => setOpen(false)}>Print packing slip</Button>}>
        <p>3 line items · $184.00</p>
        <ul>
          <li>Trail Runner Cap, Sand, quantity 2</li>
          <li>Merino Crew Sock, Grey, quantity 4</li>
          <li>Canvas Tote, Natural, quantity 1</li>
        </ul>
      </Sheet>
    </>
  );
}`}
        >
          <SheetDemo />
        </Example>

        <PropsTable rows={sheetProps} />
      </ComponentCard>

      <ComponentCard
        id="popover"
        name="Popover"
        summary="An anchored portalled pane that stays open until closed via active state."
      >
        <Example
          label="Sectioned form popover"
          code={`function DiscountPopover() {
  const [active, setActive] = React.useState(false);
  const [reason, setReason] = React.useState<PopoverCloseReason | null>(null);
  const close = (next?: PopoverCloseReason) => { setActive(false); if (next) setReason(next); };

  return (
    <>
      <Popover
        active={active}
        onClose={(nextReason) => close(nextReason)}
        sectioned
        fluidContent
        autoFocus
        activator={<Button variant="secondary" onClick={() => setActive((c) => !c)}>Apply discount</Button>}
      >
        <PopoverSection><TextField label="Discount code" defaultValue="WELCOME10" /></PopoverSection>
        <PopoverSection>
          <div style={{ display: "flex", gap: 8 }}>
            <Button size="slim" onClick={() => close()}>Apply code</Button>
            <Button size="slim" variant="secondary" onClick={() => close()}>Cancel</Button>
          </div>
        </PopoverSection>
      </Popover>
      <span>last close reason: {reason ?? "—"}</span>
    </>
  );
}`}
        >
          <PopoverFormDemo />
        </Example>

        <PropsTable rows={popoverProps} />
      </ComponentCard>

      <ComponentCard
        id="tooltip"
        name="Tooltip"
        summary="A short label shown on hover, focus or tap, wrapping plain-text and disabled triggers."
      >
        <Example
          label="Sides"
          code={`<Tooltip content="Shown above the trigger" side="top"><Button variant="secondary" size="slim">Top</Button></Tooltip>
<Tooltip content="Shown to the right" side="right"><Button variant="secondary" size="slim">Right</Button></Tooltip>
<Tooltip content="Shown below the trigger" side="bottom"><Button variant="secondary" size="slim">Bottom</Button></Tooltip>
<Tooltip content="Shown to the left" side="left"><Button variant="secondary" size="slim">Left</Button></Tooltip>`}
        >
          <Tooltip content="Shown above the trigger" side="top">
            <Button variant="secondary" size="slim">Top</Button>
          </Tooltip>
          <Tooltip content="Shown to the right" side="right">
            <Button variant="secondary" size="slim">Right</Button>
          </Tooltip>
          <Tooltip content="Shown below the trigger" side="bottom">
            <Button variant="secondary" size="slim">Bottom</Button>
          </Tooltip>
          <Tooltip content="Shown to the left" side="left">
            <Button variant="secondary" size="slim">Left</Button>
          </Tooltip>
        </Example>

        <PropsTable rows={tooltipProps} />
      </ComponentCard>

      <ComponentCard
        id="info-tooltip"
        name="InfoTooltip"
        summary="A small info icon button that reveals a Tooltip with an accessible name."
      >
        <Example
          label="Beside labels"
          code={`<span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
  Available stock
  <InfoTooltip content="Units on hand minus units reserved for open orders." />
</span>
<span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
  Reorder point
  <InfoTooltip content="A purchase order suggestion is created when stock falls below this number."
    size="medium" side="right" accessibilityLabel="About reorder point" />
</span>`}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            Available stock
            <InfoTooltip content="Units on hand minus units reserved for open orders." />
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            Reorder point
            <InfoTooltip
              content="A purchase order suggestion is created when stock falls below this number."
              size="medium"
              side="right"
              accessibilityLabel="About reorder point"
            />
          </span>
        </Example>

        <PropsTable rows={infoTooltipProps} />
      </ComponentCard>

      <ComponentCard
        id="alert-popup"
        name="AlertPopup"
        summary="A compact confirmation dialog with action descriptors supporting tone, loading and disabled states."
      >
        <Example
          label="Critical confirmation with loading"
          code={`function DeleteProduct() {
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState("No product deleted.");

  const handleDelete = () => {
    setBusy(true);
    setTimeout(() => { setBusy(false); setOpen(false); setStatus('Deleted "Trail Runner Cap".'); }, 1100);
  };

  return (
    <>
      <Button tone="critical" onClick={() => setOpen(true)}>Delete product</Button>
      <span>{status}</span>
      <AlertPopup
        open={open}
        onClose={() => { if (!busy) setOpen(false); }}
        title='Delete "Trail Runner Cap"?'
        closeOnAction={false}
        primaryAction={{ content: "Delete product", tone: "critical", loading: busy, onAction: handleDelete }}
        secondaryAction={{ content: "Cancel", disabled: busy, onAction: () => setOpen(false) }}
      >
        <p>This removes the product from all locations and cannot be undone.</p>
      </AlertPopup>
    </>
  );
}`}
        >
          <AlertDeleteDemo />
        </Example>

        <PropsTable rows={alertPopupProps} />
        <PropsTable title="AlertPopupAction" rows={alertPopupActionProps} />
      </ComponentCard>

      <ComponentCard
        id="action-list"
        name="ActionList"
        summary="A keyboard-navigable list of actions, flat as a menu or grouped into selectable sections."
      >
        <Example
          label="Sections as a listbox"
          code={`const VISIBILITY_IDS = ["published", "draft", "archived"];
function VisibilityList() {
  const [selected, setSelected] = React.useState("published");
  const sections: ActionListSection[] = [
    {
      title: "Visibility",
      items: [
        { id: "published", content: "Published", icon: <CheckCircleIcon size={16} />, selected: selected === "published" },
        { id: "draft", content: "Draft", icon: <EditIcon size={16} />, helpText: "Only store staff can see drafts.", selected: selected === "draft" },
        { id: "archived", content: "Archived", icon: <ArchiveIcon size={16} />, badge: "Read-only", selected: selected === "archived" },
      ],
    },
    {
      title: "More",
      items: [
        { id: "duplicate", content: "Duplicate product", icon: <DuplicateIcon size={16} /> },
        { id: "delete", content: "Delete product", icon: <DeleteIcon size={16} />, destructive: true, disabled: true, helpText: "Products with open orders cannot be deleted." },
      ],
    },
  ];

  return (
    <ActionList accessibilityLabel="Product visibility" sections={sections}
      onAction={(id) => { if (id && VISIBILITY_IDS.includes(id)) setSelected(id); }} />
  );
}`}
          layout="plain"
        >
          <ActionListSectionsDemo />
        </Example>

        <PropsTable rows={actionListProps} />
      </ComponentCard>

      <ComponentCard
        id="action-menu"
        name="ActionMenu"
        summary="A horizontal row of slim action buttons that rolls overflow into a More actions popover."
      >
        <Example
          label="Rollup in narrow container"
          code={`<div style={{ maxWidth: 340 }}>
  <ActionMenu
    accessibilityLabel="Order actions"
    onAction={(id) => setChosen(\`Chosen: \${id}\`)}
    actions={[
      { id: "fulfil", content: "Fulfil", icon: <CheckIcon size={16} /> },
      { id: "print", content: "Print", icon: <PrintIcon size={16} /> },
      { id: "refund", content: "Refund", icon: <RefundIcon size={16} /> },
      { id: "archive", content: "Archive", icon: <ArchiveIcon size={16} /> },
      { id: "delete", content: "Delete", icon: <DeleteIcon size={16} />, destructive: true },
    ]}
  />
</div>`}
          layout="plain"
        >
          <ActionMenuRollupDemo />
        </Example>

        <PropsTable rows={actionMenuProps} />
      </ComponentCard>

      <ComponentCard
        id="index-filters"
        name="IndexFilters"
        summary="A controlled toolbar combining saved views, search, sorting, filter and column editing panels."
      >
        <Example
          label="Filtering and column editing"
          code={`function ProductFilters() {
  const [mode, setMode] = React.useState<IndexFiltersMode>("DEFAULT");
  const [queryValue, setQueryValue] = React.useState("");
  const [sortSelected, setSortSelected] = React.useState(["updated"]);
  const [selectedView, setSelectedView] = React.useState("all");
  const [lowStockOnly, setLowStockOnly] = React.useState(true);
  const [draftOnly, setDraftOnly] = React.useState(false);
  const [columns, setColumns] = React.useState({ sku: true, supplier: false, margin: true });
  const [applied, setApplied] = React.useState("Nothing applied yet.");
  const toggleColumn = (key: keyof typeof columns, checked: boolean) => {
    setColumns((current) => ({ ...current, [key]: checked }));
  };
  const enabledColumns = Object.entries(columns).filter(([, on]) => on).map(([key]) => key).join(", ");

  return (
    <IndexFilters
      mode={mode} setMode={setMode}
      queryValue={queryValue} onQueryChange={(value) => setQueryValue(value)}
      onAddFilterClick={() => setMode("FILTERING")}
      sortOptions={[
        { label: "Product name", value: "name", directionLabel: "A to Z" },
        { label: "Updated", value: "updated", directionLabel: "Newest first" },
        { label: "Stock on hand", value: "stock", directionLabel: "Lowest first" },
        { label: "Archived date", value: "archived", directionLabel: "Not available", disabled: true },
      ]}
      sortSelected={sortSelected}
      onSort={(value) => { setSortSelected(value); setApplied(\`Sorted by \${value[0] ?? "none"}.\`); }}
      views={[
        { id: "all", content: "All products", accessibilityLabel: "All products view" },
        { id: "low", content: "Low stock" },
        { id: "draft", content: "Drafts" },
      ]}
      selectedView={selectedView}
      onSelectView={setSelectedView}
      cancelAction={{ onAction: () => undefined }}
      primaryAction={{
        content: mode === "EDITING_COLUMNS" ? "Save columns" : "Apply filters",
        onAction: () => {
          if (mode === "EDITING_COLUMNS") {
            setApplied(\`Columns saved: \${enabledColumns || "none"}.\`);
          } else {
            setApplied("Filters applied.");
          }
          setMode("DEFAULT");
        },
      }}
      editingColumns={
        <>
          <Checkbox label="SKU" checked={columns.sku} onChange={(checked) => toggleColumn("sku", checked)} />
          <Checkbox label="Supplier" checked={columns.supplier} onChange={(checked) => toggleColumn("supplier", checked)} />
          <Checkbox label="Margin" checked={columns.margin} onChange={(checked) => toggleColumn("margin", checked)} />
        </>
      }
    >
      <Checkbox label="Low stock only" checked={lowStockOnly} onChange={setLowStockOnly} />
      <Checkbox label="Drafts only" checked={draftOnly} onChange={setDraftOnly} />
    </IndexFilters>
  );
}`}
          layout="plain"
        >
          <IndexFiltersDemo />
        </Example>

        <PropsTable rows={indexFiltersProps} />
        <PropsTable title="IndexFilters shapes" rows={indexFiltersShapeProps} />
      </ComponentCard>

      <ComponentCard
        id="color-picker"
        name="ColorPicker"
        summary="A swatch button opening a popover with colour input, hex field, alpha slider and presets."
      >
        <Example
          label="With alpha"
          code={`function AccentColour() {
  const [value, setValue] = React.useState("#0969da");
  return (
    <>
      <ColorPicker value={value} onChange={setValue} allowAlpha label="Accent colour" />
      <code>{value}</code>
    </>
  );
}`}
        >
          <ColorPickerAlphaDemo />
        </Example>

        <PropsTable rows={colorPickerProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Modal, Sheet, Popover, Tooltip, InfoTooltip, AlertPopup, ActionList, ActionMenu, IndexFilters and ColorPicker components.",
  components,
};
