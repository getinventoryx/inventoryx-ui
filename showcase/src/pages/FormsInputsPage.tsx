import * as React from "react";
import {
  Autocomplete,
  Button,
  Combobox,
  DatePicker,
  DropZone,
  Form,
  FormLayout,
  FormLayoutGroup,
  InlineError,
  Label,
  Select,
  TextArea,
  TextField,
  type AutocompleteOption,
  type ComboboxOption,
  type DatePickerRange,
  type FormColumns,
  type FormGap,
  type SelectOptions,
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
  { id: "form", name: "Form" },
  { id: "form-layout", name: "FormLayout" },
  { id: "label", name: "Label" },
  { id: "inline-error", name: "InlineError" },
  { id: "text-field", name: "TextField" },
  { id: "text-area", name: "TextArea" },
  { id: "select", name: "Select" },
  { id: "combobox", name: "Combobox" },
  { id: "autocomplete", name: "Autocomplete" },
  { id: "date-picker", name: "DatePicker" },
  { id: "drop-zone", name: "DropZone" },
];

/* -------------------------------------------------------------------------- */
/*  Props tables                                                              */
/* -------------------------------------------------------------------------- */

const formProps: PropRow[] = [
  { name: "onSubmit", type: "(event: FormEvent<HTMLFormElement>) => void", description: "Called on submit; read fields with FormData(event.currentTarget)." },
  { name: "preventDefault", type: "boolean", default: "false", description: "Calls event.preventDefault() before onSubmit runs." },
  { name: "implicitSubmit", type: "boolean", default: "true", description: "When false, Enter in a field no longer submits the form." },
  { name: "noValidate", type: "boolean", default: "false", description: "Disables the browser's built-in constraint validation." },
  { name: "autoComplete", type: "string", default: '"off"', description: "Autofill hint for the whole form." },
];

const formLayoutGroupProps: PropRow[] = [
  { name: "variant", type: '"blockStack" | "inline" | "columns"', default: '"blockStack"', description: "Stacked fields, a wrapping row, or an equal-track grid." },
  { name: "columns", type: "1 | 2 | 3 | 4 | 5 | 6", default: "2", description: 'Grid tracks when variant="columns".' },
  { name: "condensed", type: "boolean", default: "false", description: "Tightens the default gap from 0.75rem to 0.375rem." },
  { name: "gap", type: '"0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"', description: "Space-token override; wins over condensed." },
  { name: "children", type: "ReactNode", description: "Fields or wrappers to lay out." },
];

const labelProps: PropRow[] = [
  { name: "children", type: "ReactNode", description: "Label content. Required." },
  { name: "htmlFor", type: "string", default: "id", description: "id of the labelled control; falls back to the label's own id." },
  { name: "id", type: "string", description: "Sets the label element's id." },
  { name: "hidden", type: "boolean", default: "false", description: "Visually hides the label but keeps it for assistive technology." },
  { name: "requiredIndicator", type: "boolean", default: "false", description: "Appends an accessible required asterisk." },
];

const inlineErrorProps: PropRow[] = [
  { name: "message", type: "string | ReactNode", description: 'Error content. null, undefined, false and "" render nothing.' },
  { name: "fieldId", type: "string", description: "Sets the paragraph id for aria-describedby." },
];

const textFieldProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Visible label unless labelHidden is set. Required." },
  { name: "value / defaultValue", type: "string", description: "Controlled value or initial uncontrolled value." },
  { name: "onChange", type: "(value: string, event?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void", description: "Receives the string value first, then the original change event." },
  { name: "type", type: '"text" | "email" | "number" | "password" | "search" | "tel" | "url" | "date"', default: '"text"', description: "Native input type." },
  { name: "size", type: '"micro" | "slim" | "medium" | "large"', default: '"medium"', description: "Control height: 1.75, 2, 2.5 or 2.75rem." },
  { name: "appearance", type: '"default" | "filled" | "underlined"', default: '"default"', description: "Bordered box, filled surface, or a single underline." },
  { name: "prefix / suffix", type: "ReactNode", description: "Inline addons rendered inside the shell." },
  { name: "error", type: "ReactNode", description: "Renders InlineError in the footer and marks the field invalid." },
];

const textAreaProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Visible label unless labelHidden is set. Required." },
  { name: "value / defaultValue", type: "string", description: "Controlled value or initial uncontrolled value." },
  { name: "onChange", type: "(value: string, event?: ChangeEvent<HTMLTextAreaElement>) => void", description: "Receives the string value first, then the original change event." },
  { name: "rows", type: "number", default: "3", description: "Initial visible rows; the textarea stays resizable." },
  { name: "size", type: '"micro" | "slim" | "medium" | "large"', default: '"medium"', description: "Control density: 1.75, 2, 2.5 or 2.75rem minimum height." },
  { name: "appearance", type: '"default" | "filled" | "underlined"', default: '"default"', description: "Bordered box, filled surface, or a single underline." },
  { name: "showCharacterCount", type: "boolean", default: "false", description: "Shows a trailing count of characters." },
  { name: "error", type: "ReactNode", description: "Renders InlineError in the footer, replacing helpText." },
];

const selectProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Label content. Required." },
  { name: "options", type: "SelectOptions", description: "Flat SelectOption items or SelectOptionGroup groups, or a mix." },
  { name: "value", type: "string", description: "Controlled value. Omit for an uncontrolled select." },
  { name: "onChange", type: "(value: string) => void", description: "Receives the selected option's value string." },
  { name: "placeholder", type: "string", description: "Shown while the value is empty." },
  { name: "size", type: '"micro" | "slim" | "medium" | "large"', default: '"medium"', description: "Trigger height and font size." },
  { name: "error", type: "ReactNode", description: "Renders InlineError in the footer and marks the trigger invalid." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the trigger and closes the listbox." },
];

const comboboxProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Label content for the input. Required." },
  { name: "options", type: "ComboboxOption[]", description: "Options filtered by label, value and keywords; consecutive sections group." },
  { name: "selected", type: "string[]", description: "Controlled selected option values; always an array." },
  { name: "onSelect", type: "(selected: string[]) => void", description: "Called with the next selection array." },
  { name: "allowMultiple", type: "boolean", default: "false", description: "Toggles options in an open panel and renders selected items as Tag chips." },
  { name: "placeholder", type: "string", description: "Placeholder for the filter input." },
  { name: "loading", type: "boolean", default: "false", description: "Shows a loading status in the panel." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the input, closes the panel and makes chips static." },
];

const autocompleteProps: PropRow[] = [
  { name: "options", type: "AutocompleteOption[]", description: "Options filtered by label, value and keywords." },
  { name: "selected", type: "string[]", description: "Controlled selected option values; always an array." },
  { name: "onSelect", type: "(selected: string[]) => void", description: "Called with the next selection array." },
  { name: "textField", type: "ReactNode", description: "The field to enhance, e.g. <TextField label=\"Country\" />. Required." },
  { name: "allowMultiple", type: "boolean", default: "false", description: "Toggles options and renders selected items as removable Tag chips." },
  { name: "loading", type: "boolean", default: "false", description: "Shows a loading status in the panel." },
  { name: "emptyState", type: "ReactNode", default: '"No results"', description: "Shown when no option matches the typed text." },
];

const datePickerProps: PropRow[] = [
  { name: "month", type: "number", description: "Zero-based month of the first visible grid (0 = January). Required." },
  { name: "year", type: "number", description: "Four-digit year of the first visible grid. Required." },
  { name: "onMonthChange", type: "(month: number, year: number) => void", description: "Called on month navigation; buttons are disabled without it." },
  { name: "selected", type: "Date | DatePickerRange", description: "Selected day, or { start, end } when allowRange is set." },
  { name: "onChange", type: "(value: Date | DatePickerRange | null) => void", description: "Emits a Date, or a { start, end } range in range mode." },
  { name: "allowRange", type: "boolean", default: "false", description: "Selects a start and end date." },
  { name: "multiMonth", type: "boolean", default: "false", description: "Shows two consecutive months in one picker." },
  { name: "disableDatesBefore", type: "Date", description: "Disables every day before this date." },
];

const dropZoneProps: PropRow[] = [
  { name: "label", type: "ReactNode", description: "Visible label for the upload field. Required." },
  { name: "type", type: '"file" | "image" | "video"', default: '"file"', description: "Preset type filter and default title." },
  { name: "accept", type: "string", description: "Comma-separated accept filter; overrides the filter implied by type." },
  { name: "maxSize", type: "number", description: "Maximum file size in bytes." },
  { name: "allowMultiple", type: "boolean", default: "false", description: "Allows several files in one drop or browse." },
  { name: "customValidator", type: "(file: File) => boolean | string | undefined", description: "Runs after type and size checks; a string becomes the rejection reason." },
  { name: "error", type: "ReactNode", description: "Renders InlineError below the zone and applies invalid styling." },
  { name: "onDrop", type: "(files: File[], accepted: File[], rejected: File[]) => void", description: "Called after every drop or browse selection. Required." },
];

/* -------------------------------------------------------------------------- */
/*  Shared demo helpers and option sets                                       */
/* -------------------------------------------------------------------------- */

const demoGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
  gap: 12,
  width: "100%",
};

const demoGridNarrow: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
  gap: 12,
  width: "100%",
};

const hintStyle: React.CSSProperties = {
  maxWidth: "100%",
  fontSize: "0.84rem",
  lineHeight: 1.55,
  color: "var(--color-text-subtle)",
};

const controlRowStyle: React.CSSProperties = {
  gap: 8,
  fontSize: "0.84rem",
  color: "var(--color-text)",
};

const miniSelectStyle: React.CSSProperties = {
  height: 32,
  padding: "0 8px",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
  background: "var(--color-surface)",
  color: "var(--color-text-strong)",
  font: "inherit",
};

function todayAtMidnight(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const categoryOptions: SelectOptions = [
  { label: "Apparel", value: "apparel" },
  { label: "Footwear", value: "footwear", disabled: true },
  { label: "Accessories", value: "accessories" },
  { label: "Home & living", value: "home" },
];

const groupedCategoryOptions: SelectOptions = [
  {
    title: "Hardware",
    options: [
      { label: "Barcode scanners", value: "scanners" },
      { label: "Label printers", value: "printers" },
    ],
  },
  {
    title: "Software",
    options: [
      { label: "Inventory tracking", value: "inventory" },
      { label: "Purchase orders", value: "purchase-orders" },
    ],
  },
];

const comboboxOptions: ComboboxOption[] = [
  { label: "Wireless barcode scanner", value: "scanner", section: "Hardware", keywords: ["scan", "gun", "zebra"] },
  { label: "Desktop label printer", value: "printer", section: "Hardware", keywords: ["thermal", "labels"] },
  { label: "Rugged handheld terminal", value: "terminal", section: "Hardware", keywords: ["pda", "android"] },
  { label: "Thermal label roll (1,000)", value: "labels", section: "Consumables", keywords: ["paper", "stickers"] },
  { label: "Ribbon cartridge", value: "ribbon", section: "Consumables", keywords: ["ink", "wax"] },
  { label: "Scanning gloves", value: "gloves", section: "Accessories", keywords: ["wear", "hands"] },
  { label: "Charging cradle", value: "cradle", section: "Accessories", disabled: true, keywords: ["dock"] },
];

const countryOptions: AutocompleteOption[] = [
  { label: "Australia", value: "AU", keywords: ["oceania", "sydney"] },
  { label: "Austria", value: "AT", keywords: ["europe", "vienna"] },
  { label: "Canada", value: "CA", keywords: ["north america", "ottawa"] },
  { label: "France", value: "FR", keywords: ["europe", "paris"] },
  { label: "Germany", value: "DE", keywords: ["europe", "berlin"] },
  { label: "Japan", value: "JP", keywords: ["asia", "tokyo"] },
  { label: "Netherlands", value: "NL", keywords: ["europe", "amsterdam"] },
  { label: "United Kingdom", value: "GB", keywords: ["europe", "london"] },
  { label: "United States", value: "US", keywords: ["north america", "washington"] },
];

/* -------------------------------------------------------------------------- */
/*  Form                                                                      */
/* -------------------------------------------------------------------------- */

function FormSubmitDemo() {
  const [message, setMessage] = React.useState("");
  return (
    <div style={{ width: 380, maxWidth: "100%" }}>
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const sku = String(data.get("sku") ?? "").trim();
          setMessage(`Submitted SKU: ${sku || "(empty)"}`);
        }}
      >
        <FormLayoutGroup>
          <TextField label="SKU" name="sku" placeholder="e.g. IX-2041" required />
          <div>
            <Button submit>Save product</Button>
          </div>
        </FormLayoutGroup>
      </Form>
      {message ? (
        <p role="status" style={{ marginTop: 12, fontSize: "0.84rem", color: "var(--color-success)" }}>
          {message}
        </p>
      ) : null}
    </div>
  );
}

function ImplicitSubmitDemo() {
  const [allowImplicit, setAllowImplicit] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(0);

  return (
    <div className="sc-stack" style={{ gap: 12, width: 420, maxWidth: "100%" }}>
      <label className="sc-row" style={controlRowStyle}>
        <input
          type="checkbox"
          checked={allowImplicit}
          onChange={(event) => setAllowImplicit(event.target.checked)}
        />
        implicitSubmit (press Enter in the field)
      </label>
      <Form
        preventDefault
        implicitSubmit={allowImplicit}
        onSubmit={() => setSubmitted((count) => count + 1)}
      >
        <FormLayoutGroup>
          <TextField label="Coupon code" name="coupon" placeholder="Type a code, then press Enter" />
          <div>
            <Button submit variant="secondary">
              Apply code
            </Button>
          </div>
        </FormLayoutGroup>
      </Form>
      <p style={hintStyle}>
        onSubmit ran {submitted} {submitted === 1 ? "time" : "times"}. preventDefault stops the page
        from reloading; the submit button always works.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  FormLayout                                                                */
/* -------------------------------------------------------------------------- */

function ColumnsDemo() {
  const [columns, setColumns] = React.useState<FormColumns>(3);
  const [condensed, setCondensed] = React.useState(false);
  const [gap, setGap] = React.useState<FormGap>("4");

  return (
    <div className="sc-stack" style={{ gap: 14, width: "100%" }}>
      <div className="sc-row" style={{ gap: 18 }}>
        <label className="sc-row" style={controlRowStyle}>
          columns
          <select
            aria-label="Columns"
            value={columns}
            onChange={(event) => setColumns(Number(event.target.value) as FormColumns)}
            style={miniSelectStyle}
          >
            {[1, 2, 3, 4, 5, 6].map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </label>
        <label className="sc-row" style={controlRowStyle}>
          gap
          <select
            aria-label="Gap"
            value={gap}
            onChange={(event) => setGap(event.target.value as FormGap)}
            style={miniSelectStyle}
          >
            {(["0", "1", "2", "4", "6", "8"] as FormGap[]).map((token) => (
              <option key={token} value={token}>
                {token}
              </option>
            ))}
          </select>
        </label>
        <label className="sc-row" style={controlRowStyle}>
          <input
            type="checkbox"
            checked={condensed}
            onChange={(event) => setCondensed(event.target.checked)}
          />
          condensed
        </label>
      </div>
      <FormLayoutGroup variant="columns" columns={columns} condensed={condensed} gap={gap}>
        {["Field 1", "Field 2", "Field 3", "Field 4", "Field 5", "Field 6"].map((label) => (
          <TextField key={label} label={label} size="slim" />
        ))}
      </FormLayoutGroup>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Label + InlineError                                                       */
/* -------------------------------------------------------------------------- */

function NativeInput({ style, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      {...props}
      style={{
        height: "var(--control-height-medium)",
        padding: "0 12px",
        border: "1px solid var(--color-border-strong)",
        borderRadius: "var(--radius-md)",
        background: "var(--color-surface)",
        color: "var(--color-text-strong)",
        font: "inherit",
        ...style,
      }}
    />
  );
}

function LabelDemo() {
  return (
    <div className="sc-stack" style={{ gap: 18, width: 300, maxWidth: "100%" }}>
      <FieldGroup label="htmlFor defaults to id">
        <Label id="label-demo-email">Email address</Label>
        <NativeInput id="label-demo-email" type="email" placeholder="name@example.com" />
      </FieldGroup>
      <FieldGroup label="Explicit htmlFor with requiredIndicator">
        <Label htmlFor="label-demo-sku" requiredIndicator>
          SKU
        </Label>
        <NativeInput id="label-demo-sku" placeholder="IX-2041" />
      </FieldGroup>
      <FieldGroup label="hidden">
        <Label id="label-demo-hidden" hidden>
          Search products
        </Label>
        <NativeInput id="label-demo-hidden" type="search" placeholder="Search products" />
      </FieldGroup>
    </div>
  );
}

function InlineErrorDemo() {
  const [message, setMessage] = React.useState("Price must be greater than 0.");

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <div style={{ minHeight: 20 }}>
        <InlineError message={message} fieldId="inline-error-demo-price" />
      </div>
      <div>
        <Button
          size="slim"
          variant="secondary"
          onClick={() =>
            setMessage((current) => (current ? "" : "Price must be greater than 0."))
          }
        >
          {message ? "Clear message" : "Restore message"}
        </Button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  TextField                                                                 */
/* -------------------------------------------------------------------------- */

function TextFieldBasicsDemo() {
  return (
    <div className="sc-stack" style={{ gap: 20, width: "100%" }}>
      <FieldGroup label="Sizes">
        <div style={demoGridNarrow}>
          <TextField label="Micro" size="micro" placeholder="IX-2041" />
          <TextField label="Slim" size="slim" placeholder="IX-2041" />
          <TextField label="Medium" size="medium" placeholder="IX-2041" />
          <TextField label="Large" size="large" placeholder="IX-2041" />
        </div>
      </FieldGroup>
      <FieldGroup label="Appearances">
        <div style={demoGrid}>
          <TextField label="Default" appearance="default" placeholder="Default" />
          <TextField label="Filled" appearance="filled" placeholder="Filled" />
          <TextField label="Underlined" appearance="underlined" placeholder="Underlined" />
        </div>
      </FieldGroup>
      <FieldGroup label="Types">
        <div style={demoGrid}>
          <TextField label="Search" type="search" placeholder="Search products" />
          <TextField label="Email" type="email" placeholder="name@example.com" />
          <TextField label="Number" type="number" min={0} step={1} placeholder="0" />
          <TextField label="Password" type="password" defaultValue="hunter2!" />
        </div>
      </FieldGroup>
    </div>
  );
}

function TextFieldAddonsDemo() {
  return (
    <div className="sc-stack" style={{ gap: 18, width: "100%" }}>
      <FieldGroup label="Prefix, suffix and labelAction">
        <div style={demoGrid}>
          <TextField
            label="Unit price"
            prefix="$"
            suffix="USD"
            placeholder="0.00"
            labelAction={<a href="#/forms-inputs/text-field">Pricing rules</a>}
          />
          <TextField label="Weight" suffix="kg" placeholder="0.5" />
        </div>
      </FieldGroup>
      <FieldGroup label="Connected left and right">
        <div style={{ width: 420, maxWidth: "100%" }}>
          <TextField
            label="Store URL"
            connectedLeft="https://"
            connectedRight=".example.com"
            placeholder="acme"
          />
        </div>
      </FieldGroup>
      <FieldGroup label="Vertical content">
        <div style={{ width: 420, maxWidth: "100%" }}>
          <TextField
            label="Tracking number"
            verticalContent={<span>Carrier: DHL Express</span>}
            placeholder="JD014600003RS"
          />
        </div>
      </FieldGroup>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Combobox                                                                  */
/* -------------------------------------------------------------------------- */

function ComboboxSingleDemo() {
  const [selected, setSelected] = React.useState<string[]>([]);

  return (
    <div style={{ width: 380, maxWidth: "100%" }}>
      <Combobox
        label="Product"
        options={comboboxOptions}
        selected={selected}
        onSelect={setSelected}
        placeholder="Search by name or keyword"
        emptyState="No products match that search."
        helpText={
          selected.length > 0
            ? `Selected value: "${selected[0]}"`
            : "Try typing scanner, labels or gloves."
        }
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Autocomplete                                                              */
/* -------------------------------------------------------------------------- */

function AutocompleteSingleDemo() {
  const [selected, setSelected] = React.useState<string[]>([]);

  return (
    <div style={{ width: 380, maxWidth: "100%" }}>
      <Autocomplete
        options={countryOptions}
        selected={selected}
        onSelect={setSelected}
        textField={
          <TextField
            label="Country"
            placeholder="Start typing a country"
            helpText={
              selected.length > 0
                ? `Selected value: "${selected[0]}"`
                : "Options filter by label, value and keywords."
            }
          />
        }
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  DatePicker                                                                */
/* -------------------------------------------------------------------------- */

function DatePickerSingleDemo() {
  const today = React.useMemo(todayAtMidnight, []);
  const latest = React.useMemo(() => addDays(today, 60), [today]);
  const [view, setView] = React.useState(() => ({
    month: today.getMonth(),
    year: today.getFullYear(),
  }));
  const [selected, setSelected] = React.useState<Date | null>(null);

  return (
    <div className="sc-stack" style={{ gap: 12, alignItems: "flex-start" }}>
      <DatePicker
        month={view.month}
        year={view.year}
        onMonthChange={(month, year) => setView({ month, year })}
        selected={selected ?? undefined}
        onChange={(value) => setSelected(value instanceof Date ? value : null)}
        disableDatesBefore={today}
        disableDatesAfter={latest}
      />
      <p style={hintStyle}>
        {selected
          ? `Selected: ${formatDate(selected)}`
          : "No date selected. Days before today and beyond the next 60 days are disabled."}
      </p>
    </div>
  );
}

function DatePickerRangeDemo() {
  const today = React.useMemo(todayAtMidnight, []);
  const blocked = React.useMemo(
    () => [addDays(today, 3), addDays(today, 4), addDays(today, 10)],
    [today],
  );
  const [view, setView] = React.useState(() => ({
    month: today.getMonth(),
    year: today.getFullYear(),
  }));
  const [range, setRange] = React.useState<DatePickerRange | null>(null);

  return (
    <div className="sc-stack" style={{ gap: 12, alignItems: "flex-start", width: "100%" }}>
      <DatePicker
        month={view.month}
        year={view.year}
        onMonthChange={(month, year) => setView({ month, year })}
        selected={range ?? undefined}
        onChange={(value) => setRange(value && !(value instanceof Date) ? value : null)}
        allowRange
        multiMonth
        weekStartsOn={1}
        disableDatesBefore={today}
        disableSpecificDates={blocked}
      />
      <p style={hintStyle}>
        {range
          ? `Range: ${formatDate(range.start)} – ${formatDate(range.end)}`
          : "Pick a start date, then an end date. Three upcoming dates are blocked."}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  DropZone                                                                  */
/* -------------------------------------------------------------------------- */

interface DropResult {
  accepted: File[];
  rejected: File[];
}

function FileResult({ result }: { result: DropResult | null }) {
  if (!result) {
    return (
      <p style={hintStyle}>
        No files selected yet. Files stay in the browser; nothing is uploaded.
      </p>
    );
  }

  return (
    <div className="sc-stack" style={{ gap: 4, fontSize: "0.84rem", lineHeight: 1.55 }}>
      <p>
        <strong>Accepted:</strong>{" "}
        {result.accepted.length > 0
          ? result.accepted.map((file) => file.name).join(", ")
          : "none"}
      </p>
      <p>
        <strong>Rejected:</strong>{" "}
        {result.rejected.length > 0
          ? result.rejected.map((file) => file.name).join(", ")
          : "none"}
      </p>
    </div>
  );
}

function DropZoneImagesDemo() {
  const [result, setResult] = React.useState<DropResult | null>(null);

  return (
    <div className="sc-stack" style={{ gap: 12, width: "100%" }}>
      <DropZone
        label="Product photos"
        type="image"
        allowMultiple
        maxSize={2 * 1024 * 1024}
        title="Drop product photos here"
        hint="PNG, JPG or WebP up to 2 MB — or click to browse"
        onDrop={(_files, accepted, rejected) => setResult({ accepted, rejected })}
      />
      <FileResult result={result} />
    </div>
  );
}

function DropZoneFilesDemo() {
  const [result, setResult] = React.useState<DropResult | null>(null);

  return (
    <div className="sc-stack" style={{ gap: 12, width: "100%" }}>
      <DropZone
        label="Supplier invoices"
        accept=".pdf,.csv"
        allowMultiple
        maxSize={5 * 1024 * 1024}
        title="Drop invoices here"
        hint="PDF or CSV up to 5 MB; empty files are rejected"
        customValidator={(file) =>
          file.size === 0 ? `${file.name} is empty.` : undefined
        }
        onDrop={(_files, accepted, rejected) => setResult({ accepted, rejected })}
      />
      <FileResult result={result} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function FormsInputsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Forms — inputs & pickers"
        lead="Inputs for forms: layout, labels, errors, text fields, selects, comboboxes, autocomplete, date pickers and file drop zones."
      />

      <ComponentCard
        id="form"
        name="Form"
        summary="A form wrapper with optional preventDefault and Enter-key submission control."
      >
        <Example
          label="Submit with FormData"
          layout="plain"
          code={`function ProductForm() {
  const [message, setMessage] = React.useState("");

  return (
    <div>
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const sku = String(data.get("sku") ?? "").trim();
          setMessage(\`Submitted SKU: \${sku || "(empty)"}\`);
        }}
      >
        <FormLayoutGroup>
          <TextField label="SKU" name="sku" placeholder="e.g. IX-2041" required />
          <div>
            <Button submit>Save product</Button>
          </div>
        </FormLayoutGroup>
      </Form>
      {message ? <p role="status">{message}</p> : null}
    </div>
  );
}`}
        >
          <FormSubmitDemo />
        </Example>

        <Example
          label="implicitSubmit and preventDefault"
          layout="plain"
          code={`function CouponForm() {
  const [allowImplicit, setAllowImplicit] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(0);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={allowImplicit}
          onChange={(event) => setAllowImplicit(event.target.checked)}
        />
        implicitSubmit
      </label>
      <Form
        preventDefault
        implicitSubmit={allowImplicit}
        onSubmit={() => setSubmitted((count) => count + 1)}
      >
        <FormLayoutGroup>
          <TextField
            label="Coupon code"
            name="coupon"
            placeholder="Type a code, then press Enter"
          />
          <div>
            <Button submit variant="secondary">
              Apply code
            </Button>
          </div>
        </FormLayoutGroup>
      </Form>
    </>
  );
}`}
        >
          <ImplicitSubmitDemo />
        </Example>

        <PropsTable rows={formProps} />
      </ComponentCard>

      <ComponentCard
        id="form-layout"
        name="FormLayout"
        summary="A vertical flex container for field groups, with stacked, inline and column layouts."
      >
        <Example
          label="Stacked groups"
          layout="plain"
          code={`<div style={{ width: 380, maxWidth: "100%" }}>
  <FormLayout>
    <FormLayoutGroup>
      <TextField label="Product name" placeholder="e.g. Trail backpack" />
      <TextField label="Category" placeholder="Accessories" />
    </FormLayoutGroup>
    <FormLayoutGroup>
      <TextField label="SKU" placeholder="IX-2041" />
      <TextField label="Quantity" type="number" min={0} defaultValue="0" />
    </FormLayoutGroup>
  </FormLayout>
</div>`}
        >
          <div style={{ width: 380, maxWidth: "100%" }}>
            <FormLayout>
              <FormLayoutGroup>
                <TextField label="Product name" placeholder="e.g. Trail backpack" />
                <TextField label="Category" placeholder="Accessories" />
              </FormLayoutGroup>
              <FormLayoutGroup>
                <TextField label="SKU" placeholder="IX-2041" />
                <TextField label="Quantity" type="number" min={0} defaultValue="0" />
              </FormLayoutGroup>
            </FormLayout>
          </div>
        </Example>

        <Example
          label="Columns, gap and condensed"
          layout="plain"
          code={`function ColumnGrid() {
  const [columns, setColumns] = React.useState<FormColumns>(3);
  const [condensed, setCondensed] = React.useState(false);
  const [gap, setGap] = React.useState<FormGap>("4");

  // selects bound to columns (1-6), gap tokens and a condensed checkbox
  return (
    <FormLayoutGroup variant="columns" columns={columns} condensed={condensed} gap={gap}>
      {["Field 1", "Field 2", "Field 3", "Field 4", "Field 5", "Field 6"].map((label) => (
        <TextField key={label} label={label} size="slim" />
      ))}
    </FormLayoutGroup>
  );
}`}
        >
          <ColumnsDemo />
        </Example>

        <PropsTable rows={formLayoutGroupProps} title="FormLayoutGroup props" />
      </ComponentCard>

      <ComponentCard
        id="label"
        name="Label"
        summary="A label element whose htmlFor falls back to its own id."
      >
        <Example
          label="Pairing and hidden labels"
          layout="plain"
          code={`<Label id="label-demo-email">Email address</Label>
<input id="label-demo-email" type="email" placeholder="name@example.com" />

<Label htmlFor="label-demo-sku" requiredIndicator>SKU</Label>
<input id="label-demo-sku" placeholder="IX-2041" />

<Label id="label-demo-hidden" hidden>Search products</Label>
<input id="label-demo-hidden" type="search" placeholder="Search products" />`}
        >
          <LabelDemo />
        </Example>

        <PropsTable rows={labelProps} />
      </ComponentCard>

      <ComponentCard
        id="inline-error"
        name="InlineError"
        summary="A critical alert paragraph that renders nothing for an empty message."
      >
        <Example
          label="Message and empty state"
          layout="plain"
          code={`function PriceError() {
  const [message, setMessage] = React.useState("Price must be greater than 0.");

  return (
    <>
      <InlineError message={message} fieldId="inline-error-demo-price" />
      <Button
        size="slim"
        variant="secondary"
        onClick={() =>
          setMessage((current) => (current ? "" : "Price must be greater than 0."))
        }
      >
        {message ? "Clear message" : "Restore message"}
      </Button>
    </>
  );
}`}
        >
          <InlineErrorDemo />
        </Example>

        <PropsTable rows={inlineErrorProps} />
      </ComponentCard>

      <ComponentCard
        id="text-field"
        name="TextField"
        summary="A single-line input with label, addons, types and connected slots."
      >
        <Example
          label="Sizes, appearances and types"
          layout="plain"
          code={`<TextField label="Micro" size="micro" placeholder="IX-2041" />
<TextField label="Slim" size="slim" placeholder="IX-2041" />
<TextField label="Medium" size="medium" placeholder="IX-2041" />
<TextField label="Large" size="large" placeholder="IX-2041" />

<TextField label="Default" appearance="default" placeholder="Default" />
<TextField label="Filled" appearance="filled" placeholder="Filled" />
<TextField label="Underlined" appearance="underlined" placeholder="Underlined" />

<TextField label="Search" type="search" placeholder="Search products" />
<TextField label="Email" type="email" placeholder="name@example.com" />
<TextField label="Number" type="number" min={0} step={1} placeholder="0" />
<TextField label="Password" type="password" defaultValue="hunter2!" />`}
        >
          <TextFieldBasicsDemo />
        </Example>

        <Example
          label="Addons and connected slots"
          layout="plain"
          code={`<TextField
  label="Unit price"
  prefix="$"
  suffix="USD"
  placeholder="0.00"
  labelAction={<a href="#/forms-inputs/text-field">Pricing rules</a>}
/>
<TextField label="Weight" suffix="kg" placeholder="0.5" />

<TextField
  label="Store URL"
  connectedLeft="https://"
  connectedRight=".example.com"
  placeholder="acme"
/>

<TextField
  label="Tracking number"
  verticalContent={<span>Carrier: DHL Express</span>}
  placeholder="JD014600003RS"
/>`}
        >
          <TextFieldAddonsDemo />
        </Example>

        <PropsTable rows={textFieldProps} />
      </ComponentCard>

      <ComponentCard
        id="text-area"
        name="TextArea"
        summary="Multiline text entry with rows, sizes and appearances."
      >
        <Example
          label="Rows, sizes and appearances"
          layout="plain"
          code={`<TextArea label="rows={2}" rows={2} placeholder="Short note" />
<TextArea label="rows={5}" rows={5} placeholder="Long note" />

<TextArea label="Slim" size="slim" rows={2} placeholder="Slim" />
<TextArea label="Medium" size="medium" rows={2} placeholder="Medium" />
<TextArea label="Large" size="large" rows={2} placeholder="Large" />

<TextArea label="Default" appearance="default" rows={2} placeholder="Default" />
<TextArea label="Filled" appearance="filled" rows={2} placeholder="Filled" />
<TextArea label="Underlined" appearance="underlined" rows={2} placeholder="Underlined" />`}
        >
          <div className="sc-stack" style={{ gap: 20, width: "100%" }}>
            <FieldGroup label="rows">
              <div style={demoGrid}>
                <TextArea label="rows={2}" rows={2} placeholder="Short note" />
                <TextArea label="rows={5}" rows={5} placeholder="Long note" />
              </div>
            </FieldGroup>
            <FieldGroup label="Sizes">
              <div style={demoGrid}>
                <TextArea label="Slim" size="slim" rows={2} placeholder="Slim" />
                <TextArea label="Medium" size="medium" rows={2} placeholder="Medium" />
                <TextArea label="Large" size="large" rows={2} placeholder="Large" />
              </div>
            </FieldGroup>
            <FieldGroup label="Appearances">
              <div style={demoGrid}>
                <TextArea label="Default" appearance="default" rows={2} placeholder="Default" />
                <TextArea label="Filled" appearance="filled" rows={2} placeholder="Filled" />
                <TextArea
                  label="Underlined"
                  appearance="underlined"
                  rows={2}
                  placeholder="Underlined"
                />
              </div>
            </FieldGroup>
          </div>
        </Example>

        <PropsTable rows={textAreaProps} />
      </ComponentCard>

      <ComponentCard
        id="select"
        name="Select"
        summary="A custom listbox dropdown with flat or grouped options and a plain string value."
      >
        <Example
          label="Flat and grouped options"
          layout="plain"
          code={`<Select
  label="Category"
  options={[
    { label: "Apparel", value: "apparel" },
    { label: "Footwear", value: "footwear", disabled: true },
    { label: "Accessories", value: "accessories" },
    { label: "Home & living", value: "home" },
  ]}
  placeholder="Choose a category"
/>

<Select
  label="Department"
  options={[
    {
      title: "Hardware",
      options: [
        { label: "Barcode scanners", value: "scanners" },
        { label: "Label printers", value: "printers" },
      ],
    },
    {
      title: "Software",
      options: [
        { label: "Inventory tracking", value: "inventory" },
        { label: "Purchase orders", value: "purchase-orders" },
      ],
    },
  ]}
  placeholder="All departments"
/>`}
        >
          <div style={demoGrid}>
            <Select label="Category" options={categoryOptions} placeholder="Choose a category" />
            <Select
              label="Department"
              options={groupedCategoryOptions}
              placeholder="All departments"
            />
          </div>
        </Example>

        <PropsTable rows={selectProps} />
      </ComponentCard>

      <ComponentCard
        id="combobox"
        name="Combobox"
        summary="A filterable picker controlled through selected and onSelect."
      >
        <Example
          label="Single selection with keywords"
          layout="plain"
          code={`function ProductPicker() {
  const [selected, setSelected] = React.useState<string[]>([]);

  return (
    <Combobox
      label="Product"
      options={[
        {
          label: "Wireless barcode scanner",
          value: "scanner",
          section: "Hardware",
          keywords: ["scan", "gun", "zebra"],
        },
        {
          label: "Desktop label printer",
          value: "printer",
          section: "Hardware",
          keywords: ["thermal", "labels"],
        },
        {
          label: "Thermal label roll (1,000)",
          value: "labels",
          section: "Consumables",
          keywords: ["paper", "stickers"],
        },
        {
          label: "Charging cradle",
          value: "cradle",
          section: "Accessories",
          disabled: true,
          keywords: ["dock"],
        },
      ]}
      selected={selected}
      onSelect={setSelected}
      placeholder="Search by name or keyword"
      emptyState="No products match that search."
      helpText={
        selected.length > 0
          ? \`Selected value: "\${selected[0]}"\`
          : "Try typing scanner, labels or gloves."
      }
    />
  );
}`}
        >
          <ComboboxSingleDemo />
        </Example>

        <PropsTable
          rows={comboboxProps}
          note="ComboboxOption: { label, value, keywords?, section?, disabled? }."
        />
      </ComponentCard>

      <ComponentCard
        id="autocomplete"
        name="Autocomplete"
        summary="Enhances your own text field with filtering, keyboard navigation and a listbox."
      >
        <Example
          label="Single selection"
          layout="plain"
          code={`function CountryField() {
  const [selected, setSelected] = React.useState<string[]>([]);

  return (
    <Autocomplete
      options={countryOptions}
      selected={selected}
      onSelect={setSelected}
      textField={
        <TextField
          label="Country"
          placeholder="Start typing a country"
          helpText={
            selected.length > 0
              ? \`Selected value: "\${selected[0]}"\`
              : "Options filter by label, value and keywords."
          }
        />
      }
    />
  );
}`}
        >
          <AutocompleteSingleDemo />
        </Example>

        <PropsTable
          rows={autocompleteProps}
          note="AutocompleteOption: { label, value, keywords?, section?, disabled? }."
        />
      </ComponentCard>

      <ComponentCard
        id="date-picker"
        name="DatePicker"
        summary="A calendar for picking one date or a range, with bounds and blocked dates."
      >
        <Example
          label="Single date with bounds"
          layout="plain"
          code={`function ShipDatePicker() {
  const today = React.useMemo(todayAtMidnight, []);
  const latest = React.useMemo(() => addDays(today, 60), [today]);
  const [view, setView] = React.useState(() => ({
    month: today.getMonth(),
    year: today.getFullYear(),
  }));
  const [selected, setSelected] = React.useState<Date | null>(null);

  return (
    <DatePicker
      month={view.month}
      year={view.year}
      onMonthChange={(month, year) => setView({ month, year })}
      selected={selected ?? undefined}
      onChange={(value) => setSelected(value instanceof Date ? value : null)}
      disableDatesBefore={today}
      disableDatesAfter={latest}
    />
  );
}`}
        >
          <DatePickerSingleDemo />
        </Example>

        <Example
          label="Range across two months"
          layout="plain"
          code={`function BookingPicker() {
  const today = React.useMemo(todayAtMidnight, []);
  const blocked = React.useMemo(
    () => [addDays(today, 3), addDays(today, 4), addDays(today, 10)],
    [today],
  );
  const [view, setView] = React.useState(() => ({
    month: today.getMonth(),
    year: today.getFullYear(),
  }));
  const [range, setRange] = React.useState<DatePickerRange | null>(null);

  return (
    <DatePicker
      month={view.month}
      year={view.year}
      onMonthChange={(month, year) => setView({ month, year })}
      selected={range ?? undefined}
      onChange={(value) => setRange(value && !(value instanceof Date) ? value : null)}
      allowRange
      multiMonth
      weekStartsOn={1}
      disableDatesBefore={today}
      disableSpecificDates={blocked}
    />
  );
}`}
        >
          <DatePickerRangeDemo />
        </Example>

        <PropsTable
          rows={datePickerProps}
          note="month is zero-based: January is 0."
        />
      </ComponentCard>

      <ComponentCard
        id="drop-zone"
        name="DropZone"
        summary="A drag-and-drop file input that validates type, size and custom rules locally."
      >
        <Example
          label="Images with a size limit"
          layout="plain"
          code={`function ProductPhotos() {
  const [result, setResult] = React.useState<{
    accepted: File[];
    rejected: File[];
  } | null>(null);

  return (
    <>
      <DropZone
        label="Product photos"
        type="image"
        allowMultiple
        maxSize={2 * 1024 * 1024}
        title="Drop product photos here"
        hint="PNG, JPG or WebP up to 2 MB — or click to browse"
        onDrop={(_files, accepted, rejected) => setResult({ accepted, rejected })}
      />
      {result ? (
        <p>
          Accepted: {result.accepted.map((file) => file.name).join(", ") || "none"} · Rejected:{" "}
          {result.rejected.map((file) => file.name).join(", ") || "none"}
        </p>
      ) : null}
    </>
  );
}`}
        >
          <DropZoneImagesDemo />
        </Example>

        <Example
          label="Files with a custom validator"
          layout="plain"
          code={`function SupplierInvoices() {
  const [result, setResult] = React.useState<{
    accepted: File[];
    rejected: File[];
  } | null>(null);

  return (
    <>
      <DropZone
        label="Supplier invoices"
        accept=".pdf,.csv"
        allowMultiple
        maxSize={5 * 1024 * 1024}
        title="Drop invoices here"
        hint="PDF or CSV up to 5 MB; empty files are rejected"
        customValidator={(file) =>
          file.size === 0 ? \`\${file.name} is empty.\` : undefined
        }
        onDrop={(_files, accepted, rejected) => setResult({ accepted, rejected })}
      />
      {result ? (
        <p>
          Accepted: {result.accepted.map((file) => file.name).join(", ") || "none"} · Rejected:{" "}
          {result.rejected.map((file) => file.name).join(", ") || "none"}
        </p>
      ) : null}
    </>
  );
}`}
        >
          <DropZoneFilesDemo />
        </Example>

        <PropsTable rows={dropZoneProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Form, FormLayout, Label, InlineError, TextField, TextArea, Select, Combobox, Autocomplete, DatePicker and DropZone components.",
  components,
};
