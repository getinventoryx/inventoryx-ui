import * as React from "react";
import {
  Button,
  ButtonGroup,
  Pagination,
  RedoIcon,
  UndoIcon,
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
  { id: "button", name: "Button" },
  { id: "button-group", name: "ButtonGroup" },
  { id: "pagination", name: "Pagination" },
];

const buttonProps: PropRow[] = [
  { name: "variant", type: '"primary" | "secondary" | "tertiary" | "plain" | "monochrome-plain"', default: '"primary"', description: "Visual weight. Primary is the single main action." },
  { name: "tone", type: '"default" | "critical" | "success"', default: '"default"', description: "Semantic colour for destructive or confirming actions." },
  { name: "size", type: '"micro" | "slim" | "medium" | "large"', default: '"medium"', description: "Control height: 1.75, 2, 2.5 or 2.75rem." },
  { name: "loading", type: "boolean", default: "false", description: "Shows animated dots and aria-busy while keeping focus." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the button; links prevent navigation and leave the tab order." },
  { name: "leadingIcon / trailingIcon", type: "ReactNode", description: "Icon elements placed before or after the label." },
  { name: "url", type: "string", description: "Renders an anchor with button styles instead of a button." },
  { name: "accessibilityLabel", type: "string", description: "Sets aria-label. Required for icon-only buttons." },
];

const buttonGroupProps: PropRow[] = [
  { name: "variant", type: "ButtonVariant", description: "Applied to direct Button children that do not set their own." },
  { name: "tone", type: "ButtonTone", description: "Applied to direct Button children that do not set their own." },
  { name: "size", type: "ButtonSize", description: "Applied to direct Button children that do not set their own." },
  { name: "gap", type: '"0" | "1" | "2"', default: '"1"', description: "Space between buttons: 0, 0.25rem or 0.5rem." },
  { name: "segmented", type: "boolean", default: "false", description: "Joins buttons into one control with shared borders." },
];

const paginationProps: PropRow[] = [
  { name: "hasPrevious / hasNext", type: "boolean", description: "Whether each control is available." },
  { name: "onPrevious / onNext", type: "() => void", description: "Callbacks for client-side pagination." },
  { name: "previousURL / nextURL", type: "string", description: "Renders the control as a link instead of a button." },
  { name: "label", type: "ReactNode", description: "Range text between the controls, announced through aria-live." },
  { name: "type", type: '"page" | "table"', default: '"page"', description: "page uses slim buttons; table uses micro buttons." },
  { name: "loading", type: "boolean", default: "false", description: "Sets aria-busy and prevents navigation." },
  { name: "accessibilityLabel", type: "string", default: '"Pagination"', description: "Accessible name of the nav landmark." },
];

function ClientPaginationDemo() {
  const [page, setPage] = React.useState(2);
  const total = 8;
  return (
    <Pagination
      hasPrevious={page > 1}
      hasNext={page < total}
      onPrevious={() => setPage((current) => Math.max(1, current - 1))}
      onNext={() => setPage((current) => Math.min(total, current + 1))}
      label={`Page ${page} of ${total}`}
    />
  );
}

function TablePaginationDemo() {
  const [page, setPage] = React.useState(1);
  const total = 13;
  return (
    <Pagination
      type="table"
      hasPrevious={page > 1}
      hasNext={page < total}
      onPrevious={() => setPage((current) => current - 1)}
      onNext={() => setPage((current) => current + 1)}
      label={`${(page - 1) * 25 + 1}–${Math.min(page * 25, 312)} of 312 products`}
    />
  );
}

export default function ActionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Actions"
        lead="Button for a single decision, ButtonGroup for related actions and Pagination for moving through paged data."
      />

      <ComponentCard
        id="button"
        name="Button"
        summary="The primary interaction element with variants, tones, sizes and loading, disabled and pressed states."
      >
        <Example
          label="Variants"
          code={`<Button>Save changes</Button>
<Button variant="secondary">Preview</Button>
<Button variant="tertiary">Manage</Button>
<Button variant="plain">Learn more</Button>
<Button variant="monochrome-plain">Dismiss</Button>`}
        >
          <Button>Save changes</Button>
          <Button variant="secondary">Preview</Button>
          <Button variant="tertiary">Manage</Button>
          <Button variant="plain">Learn more</Button>
          <Button variant="monochrome-plain">Dismiss</Button>
        </Example>

        <Example
          label="States"
          code={`<Button loading>Saving</Button>
<Button variant="secondary" loading>Syncing</Button>
<Button variant="secondary" disabled>Disabled</Button>
<Button variant="secondary" pressed>Pressed</Button>`}
        >
          <Button loading>Saving</Button>
          <Button variant="secondary" loading>
            Syncing
          </Button>
          <Button variant="secondary" disabled>
            Disabled
          </Button>
          <Button variant="secondary" pressed>
            Pressed
          </Button>
        </Example>

        <PropsTable rows={buttonProps} />
      </ComponentCard>

      <ComponentCard
        id="button-group"
        name="ButtonGroup"
        summary="Lays out related buttons and passes shared variant, tone and size to direct Button children."
      >
        <Example
          label="Shared props"
          code={`<ButtonGroup>
  <Button variant="secondary">Cancel</Button>
  <Button variant="secondary">Save draft</Button>
  <Button>Publish</Button>
</ButtonGroup>

<ButtonGroup variant="secondary" size="slim" gap="2">
  <Button leadingIcon={<UndoIcon />}>Undo</Button>
  <Button leadingIcon={<RedoIcon />}>Redo</Button>
</ButtonGroup>`}
        >
          <ButtonGroup>
            <Button variant="secondary">Cancel</Button>
            <Button variant="secondary">Save draft</Button>
            <Button>Publish</Button>
          </ButtonGroup>
          <ButtonGroup variant="secondary" size="slim" gap="2">
            <Button leadingIcon={<UndoIcon />}>Undo</Button>
            <Button leadingIcon={<RedoIcon />}>Redo</Button>
          </ButtonGroup>
        </Example>

        <Example
          label="Segmented"
          code={`<ButtonGroup segmented variant="secondary">
  <Button>Day</Button>
  <Button>Week</Button>
  <Button>Month</Button>
</ButtonGroup>`}
        >
          <ButtonGroup segmented variant="secondary">
            <Button>Day</Button>
            <Button>Week</Button>
            <Button>Month</Button>
          </ButtonGroup>
        </Example>

        <PropsTable rows={buttonGroupProps} />
      </ComponentCard>

      <ComponentCard
        id="pagination"
        name="Pagination"
        summary="Previous and next navigation for pages and tables, rendered as tertiary buttons beside page content."
      >
        <Example
          label="Client-side paging"
          code={`function Pager() {
  const [page, setPage] = React.useState(2);
  return (
    <Pagination
      hasPrevious={page > 1}
      hasNext={page < 8}
      onPrevious={() => setPage((current) => Math.max(1, current - 1))}
      onNext={() => setPage((current) => Math.min(8, current + 1))}
      label={\`Page \${page} of 8\`}
    />
  );
}`}
        >
          <ClientPaginationDemo />
        </Example>

        <Example
          label="Table pagination"
          code={`function TablePager() {
  const [page, setPage] = React.useState(1);
  return (
    <Pagination
      type="table"
      hasPrevious={page > 1}
      hasNext={page < 13}
      onPrevious={() => setPage((current) => current - 1)}
      onNext={() => setPage((current) => current + 1)}
      label={\`\${(page - 1) * 25 + 1}–\${Math.min(page * 25, 312)} of 312 products\`}
    />
  );
}`}
        >
          <TablePaginationDemo />
        </Example>

        <PropsTable rows={paginationProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Button, ButtonGroup and Pagination for actions, button groups and paged navigation.",
  components,
};
