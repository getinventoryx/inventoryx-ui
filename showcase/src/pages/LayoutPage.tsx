import * as React from "react";
import {
  ArrowLeftIcon,
  Badge,
  Bleed,
  BlockStack,
  Box,
  Button,
  Card,
  CardButton,
  CardFooter,
  CardHeader,
  CardSection,
  Divider,
  FilterIcon,
  FormSection,
  Grid,
  GridCell,
  InlineGrid,
  InlineStack,
  Layout,
  LayoutSection,
  Page,
  PageActions,
  PageHeader as UiPageHeader,
  PageStack,
  Pagination,
  PlusIcon,
  SectionCard,
  SectionHeading,
  Sticky,
  Text,
  TextContainer,
  TextField,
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
  { id: "page", name: "Page" },
  { id: "page-header", name: "PageHeader" },
  { id: "page-actions", name: "PageActions" },
  { id: "page-stack", name: "PageStack" },
  { id: "card", name: "Card" },
  { id: "section-card", name: "SectionCard" },
  { id: "section-heading", name: "SectionHeading" },
  { id: "form-section", name: "FormSection" },
  { id: "box", name: "Box" },
  { id: "block-stack", name: "BlockStack" },
  { id: "inline-stack", name: "InlineStack" },
  { id: "inline-grid", name: "InlineGrid" },
  { id: "grid", name: "Grid" },
  { id: "divider", name: "Divider" },
  { id: "layout", name: "Layout" },
  { id: "bleed", name: "Bleed" },
  { id: "sticky", name: "Sticky" },
  { id: "text-container", name: "TextContainer" },
];

const gapType =
  '"0" | "025" | "1" | "15" | "2" | "3" | "4" | "5" | "6" | "8" | "10"';

const pageProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Page title, rendered as a Heading. Required." },
  { name: "subtitle", type: "ReactNode", description: "Supporting line under the title." },
  { name: "backAction", type: "ReactNode", description: "Slot before the title for a back Button or link." },
  { name: "titleMetadata", type: "ReactNode", description: "Inline element beside the title, such as a Badge." },
  { name: "primaryAction", type: "ReactNode", description: "Single main action rendered last." },
  { name: "pagination", type: "ReactNode", description: "Rendered in a right-aligned row after the content." },
  { name: "fullWidth", type: "boolean", default: "false", description: "Removes the --page-max-width cap." },
  { name: "narrowWidth", type: "boolean", default: "false", description: "Caps the page at 55% of --page-max-width." },
];

const pageHeaderProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Header title rendered as a Heading. Required." },
  { name: "subtitle", type: "ReactNode", description: "Supporting line under the title." },
  { name: "backAction", type: "ReactNode", description: "Slot before the title for a back Button or link." },
  { name: "titleMetadata", type: "ReactNode", description: "Inline element beside the title, such as a Badge." },
  { name: "metadata", type: "ReactNode", description: "Metadata row below the subtitle." },
  { name: "primaryAction", type: "ReactNode", description: "Main action rendered last." },
  { name: "secondaryActions", type: "ReactNode", description: "Secondary actions rendered before primaryAction." },
  { name: "level", type: '"h1" | "h2" | "h3"', default: '"h1"', description: "Heading element for the title." },
];

const pageActionsProps: PropRow[] = [
  { name: "secondaryActions", type: "ReactNode", description: "Rendered first in its own wrapping group." },
  { name: "children", type: "ReactNode", description: "Rendered between secondaryActions and primaryAction." },
  { name: "primaryAction", type: "ReactNode", description: "Rendered last in its own group." },
];

const pageStackProps: PropRow[] = [
  { name: "animate", type: "boolean", default: "false", description: "Adds ui-stagger so direct children enter with a staggered delay." },
];

const cardProps: PropRow[] = [
  { name: "selected", type: "boolean", default: "false", description: "Applies the primary border colour to mark the card as selected." },
  { name: "elevation", type: '"none" | "1" | "2" | "3"', description: "Shadow step; none removes the shadow." },
];

const cardSectionProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Optional section title." },
  { name: "description", type: "ReactNode", description: "Subdued text under the section title." },
  { name: "actions", type: "ReactNode", description: "Controls on the trailing side of the header." },
  { name: "level", type: '"h3" | "h4" | "h5"', default: '"h3"', description: "Heading element for the title." },
  { name: "flush", type: "boolean", default: "false", description: "Removes section padding for edge-to-edge content." },
];

const sectionCardProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Renders a SectionHeading above the body." },
  { name: "description", type: "ReactNode", description: "Passed to SectionHeading below the title." },
  { name: "hint", type: "ReactNode", description: "Short note beside the title." },
  { name: "actions", type: "ReactNode", description: "Controls at the end of the SectionHeading." },
  { name: "level", type: '"h2" | "h3" | "h4"', default: '"h2"', description: "Heading element passed to SectionHeading." },
  { name: "elevation", type: '"none" | "1" | "2" | "3"', description: "Passed through to the underlying Card." },
  { name: "selected", type: "boolean", description: "Passed through to the underlying Card." },
];

const sectionHeadingProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Heading text. Required." },
  { name: "description", type: "ReactNode", description: "Subdued paragraph under the title, capped at 65ch." },
  { name: "hint", type: "ReactNode", description: "Short subdued note beside the title." },
  { name: "actions", type: "ReactNode", description: "Trailing action area." },
  { name: "level", type: '"h2" | "h3" | "h4"', default: '"h2"', description: "h2 renders headingMd; h3 and h4 render headingSm." },
];

const formSectionProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Section title passed to SectionHeading. Required." },
  { name: "description", type: "ReactNode", description: "Passed to SectionHeading below the title." },
  { name: "actions", type: "ReactNode", description: "Controls at the end of the SectionHeading." },
  { name: "footer", type: "ReactNode", description: "Content on the start side of the footer row." },
  { name: "footerActions", type: "ReactNode", description: "Actions aligned to the end of the footer row." },
  { name: "children", type: "ReactNode", description: "Form fields rendered in a spaced body wrapper. Required." },
  { name: "level", type: '"h2" | "h3" | "h4"', default: '"h2"', description: "Heading element passed to SectionHeading." },
];

const boxProps: PropRow[] = [
  { name: "as", type: '"div" | "span" | "section" | "article" | "aside" | "header" | "footer" | "nav" | "ul" | "ol" | "li" | "fieldset" | "legend"', default: '"div"', description: "Element rendered by the container." },
  { name: "padding", type: gapType, description: "Padding on all sides from the space scale." },
  { name: "paddingBlock", type: gapType, description: "Block padding from the space scale." },
  { name: "paddingInline", type: gapType, description: "Inline padding from the space scale." },
  { name: "background", type: '"surface" | "surface-subdued" | "surface-selected" | "inverse" | "transparent"', description: "Background token; inverse also sets inverse text colour." },
  { name: "borderRadius", type: '"xs" | "sm" | "md" | "lg" | "xl" | "full"', description: "Corner radius token." },
  { name: "border", type: '"none" | "base" | "strong" | "subtle"', description: "1px border token; none removes the border." },
  { name: "shadow", type: '"none" | "1" | "2" | "3" | "4"', description: "Elevation shadow token." },
];

const blockStackProps: PropRow[] = [
  { name: "gap", type: gapType, default: '"2"', description: "Vertical space between children." },
  { name: "align", type: '"start" | "center" | "end" | "space-between" | "space-around" | "space-evenly"', default: '"start"', description: "Main-axis distribution." },
  { name: "inlineAlign", type: '"start" | "center" | "end" | "baseline" | "stretch"', description: "Cross-axis alignment." },
  { name: "as", type: '"div" | "span" | "ul" | "ol" | "li" | "fieldset"', default: '"div"', description: "Element rendered; use ul or ol with li children for lists." },
];

const inlineStackProps: PropRow[] = [
  { name: "gap", type: gapType, default: '"2"', description: "Horizontal space between children." },
  { name: "align", type: '"start" | "center" | "end" | "space-between" | "space-around" | "space-evenly"', default: '"start"', description: "Main-axis distribution." },
  { name: "blockAlign", type: '"start" | "center" | "end" | "baseline" | "stretch"', description: "Cross-axis alignment." },
  { name: "wrap", type: "boolean", default: "true", description: "Allows children to wrap; false keeps nowrap." },
  { name: "as", type: '"div" | "span" | "ul" | "ol" | "li"', default: '"div"', description: "Element rendered; use ul or ol with li children for lists." },
];

const inlineGridProps: PropRow[] = [
  { name: "columns", type: "number | { xs?: number; sm?: number; md?: number; lg?: number }", default: "2", description: "Fixed column count or responsive object." },
  { name: "gap", type: gapType, default: '"4"', description: "Space between rows and columns." },
];

const gridProps: PropRow[] = [
  { name: "columns", type: "number | { xs?: number; sm?: number; md?: number; lg?: number }", default: "{ xs: 1, sm: 2, md: 3, lg: 4 }", description: "Column count per breakpoint (720, 920, 1200px)." },
  { name: "gap", type: gapType, default: '"4"', description: "Space between rows and columns." },
];

const gridCellProps: PropRow[] = [
  { name: "columnSpan", type: "number | { xs?: number; sm?: number; md?: number; lg?: number }", default: "1", description: "Columns to span, numeric or responsive." },
  { name: "rowSpan", type: "number | { xs?: number; sm?: number; md?: number; lg?: number }", default: "1", description: "Rows to span, numeric or responsive." },
];

const dividerProps: PropRow[] = [
  { name: "borderColor", type: '"base" | "strong" | "subtle"', default: '"base"', description: "Border token used for the rule." },
  { name: "bleed", type: '"none" | "xs" | "sm" | "md" | "lg"', default: '"none"', description: "Negative inline margins from --space-1 to --space-6." },
];

const layoutSectionProps: PropRow[] = [
  { name: "variant", type: '"oneHalf" | "oneThird" | "twoThirds" | "fullWidth"', default: '"fullWidth"', description: "Track width within the 6-column grid." },
  { name: "secondary", type: "boolean", default: "false", description: "Aligns the section to the trailing columns." },
];

const bleedProps: PropRow[] = [
  { name: "marginInline", type: gapType, description: "Negative inline margin on both sides." },
  { name: "marginBlock", type: gapType, description: "Negative block margin on both sides." },
  { name: "marginBlockStart", type: gapType, description: "Negative block-start margin." },
  { name: "marginBlockEnd", type: gapType, description: "Negative block-end margin." },
  { name: "marginInlineStart", type: gapType, description: "Negative inline-start margin." },
  { name: "marginInlineEnd", type: gapType, description: "Negative inline-end margin." },
];

const stickyProps: PropRow[] = [
  { name: "offset", type: "boolean | number", default: "false", description: "Sticky top offset in pixels, or true for --topbar-height." },
  { name: "root", type: "Element | Document | null", description: "Scroll root observed by IntersectionObserver." },
  { name: "onStickyChange", type: "(isSticky: boolean) => void", description: "Called when the element becomes stuck or releases." },
  { name: "children", type: "ReactNode", description: "Sticky content; a 1px sentinel precedes it." },
];

const textContainerProps: PropRow[] = [
  { name: "spacing", type: '"tight" | "loose"', description: "Measure override: tight caps at 40ch, loose at 80ch; omit for 60ch." },
];

function CardButtonDemo() {
  const [plan, setPlan] = React.useState("standard");
  const options = [
    { id: "standard", name: "Standard", detail: "3–5 business days" },
    { id: "express", name: "Express", detail: "1–2 business days" },
    { id: "freight", name: "Freight", detail: "Pallet delivery" },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: 12,
        width: "100%",
      }}
    >
      {options.map((option) => {
        const isSelected = plan === option.id;
        return (
          <CardButton
            key={option.id}
            selected={isSelected}
            pressed={isSelected}
            onClick={() => setPlan(option.id)}
            style={{ padding: "14px 16px", display: "block" }}
          >
            <span
              style={{
                display: "block",
                fontSize: "0.86rem",
                fontWeight: 600,
                color: "var(--color-text-strong)",
              }}
            >
              {option.name}
            </span>
            <span
              style={{
                display: "block",
                marginTop: 3,
                fontSize: "0.78rem",
                color: "var(--color-text-subtle)",
              }}
            >
              {option.detail}
            </span>
          </CardButton>
        );
      })}
      <CardButton disabled style={{ padding: "14px 16px", display: "block" }}>
        <span
          style={{
            display: "block",
            fontSize: "0.86rem",
            fontWeight: 600,
            color: "var(--color-text-strong)",
          }}
        >
          Same day
        </span>
        <span
          style={{
            display: "block",
            marginTop: 3,
            fontSize: "0.78rem",
            color: "var(--color-text-subtle)",
          }}
        >
          Unavailable
        </span>
      </CardButton>
    </div>
  );
}

function StickyDemo() {
  const [stuck, setStuck] = React.useState(false);
  return (
    <div
      style={{
        height: 240,
        width: "100%",
        maxWidth: 520,
        overflow: "auto",
        border: "1px solid var(--color-border)",
        borderRadius: 12,
      }}
    >
      <div
        style={{
          padding: "14px 16px",
          fontSize: "0.82rem",
          color: "var(--color-text-subtle)",
        }}
      >
        Scroll this panel. The header pins to the top once its sentinel leaves
        view.
      </div>
      <Sticky onStickyChange={setStuck}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "10px 16px",
            background: "var(--color-surface)",
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>
            Warehouse A · Stock
          </span>
          <Badge tone={stuck ? "success" : "default"} size="small">
            {stuck ? "stuck" : "not stuck"}
          </Badge>
        </div>
      </Sticky>
      {Array.from({ length: 14 }, (_, index) => (
        <div
          key={index}
          style={{
            padding: "10px 16px",
            borderBottom: "1px solid var(--color-border-subtle)",
            fontSize: "0.8rem",
            color: "var(--color-text-subtle)",
          }}
        >
          SKU-{1000 + index} · {12 + index * 3} units on hand
        </div>
      ))}
    </div>
  );
}

function PageDemo() {
  const [page, setPage] = React.useState(1);
  return (
    <div
      style={{
        width: "100%",
        border: "1px solid var(--color-border)",
        borderRadius: 12,
        background: "var(--color-canvas-subdued)",
        overflow: "hidden",
      }}
    >
      <Page
        title="Northwind warehouse"
        subtitle="Stock levels sync every 15 minutes from the floor scanners."
        backAction={
          <Button variant="tertiary" size="slim" leadingIcon={<ArrowLeftIcon />}>
            Products
          </Button>
        }
        titleMetadata={<Badge tone="success" size="small">Active</Badge>}
        primaryAction={<Button leadingIcon={<PlusIcon />}>Add product</Button>}
        secondaryActions={<Button variant="secondary">Export</Button>}
        pagination={
          <Pagination
            hasPrevious={page > 1}
            hasNext={page < 2}
            onPrevious={() => setPage((current) => current - 1)}
            onNext={() => setPage((current) => current + 1)}
            label={`Page ${page} of 2`}
          />
        }
      >
        <Box padding="4" background="surface" border="subtle" borderRadius="md">
          <Text as="p" variant="bodySm" tone="subdued">
            Page content renders below the header, with pagination after it.
          </Text>
        </Box>
      </Page>
    </div>
  );
}

export default function LayoutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Layout"
        lead="Layout primitives for page chrome, cards, stacks, grids, dividers and sticky regions."
      />

      <ComponentCard
        id="page"
        name="Page"
        summary="Outer screen wrapper with title, metadata, actions, content and pagination."
      >
        <Example
          label="Composed page"
          layout="plain"
          code={`function WarehousePage() {
  const [page, setPage] = React.useState(1);
  return (
    <Page
      title="Northwind warehouse"
      subtitle="Stock levels sync every 15 minutes from the floor scanners."
      backAction={<Button variant="tertiary" size="slim" leadingIcon={<ArrowLeftIcon />}>Products</Button>}
      titleMetadata={<Badge tone="success" size="small">Active</Badge>}
      primaryAction={<Button leadingIcon={<PlusIcon />}>Add product</Button>}
      secondaryActions={<Button variant="secondary">Export</Button>}
      pagination={
        <Pagination
          hasPrevious={page > 1}
          hasNext={page < 2}
          onPrevious={() => setPage((current) => current - 1)}
          onNext={() => setPage((current) => current + 1)}
          label={\`Page \${page} of 2\`}
        />
      }
    >
      <Box padding="4" background="surface" border="subtle" borderRadius="md">
        Page content renders below the header, with pagination after it.
      </Box>
    </Page>
  );
}`}
        >
          <PageDemo />
        </Example>

        <PropsTable rows={pageProps} />
      </ComponentCard>

      <ComponentCard
        id="page-header"
        name="PageHeader"
        summary="Standalone header with title, metadata and wrapping actions."
      >
        <Example
          label="Metadata and actions"
          layout="plain"
          code={`<PageHeader
  title="Purchase orders"
  subtitle="Track inbound stock from supplier confirmation to receipt."
  backAction={<Button variant="tertiary" size="slim" leadingIcon={<ArrowLeftIcon />}>Inventory</Button>}
  titleMetadata={<Badge tone="info" size="small">12 open</Badge>}
  metadata={<span>Last synced 09:42</span>}
  primaryAction={<Button>Create order</Button>}
  secondaryActions={<Button variant="secondary">Export</Button>}
/>`}
        >
          <UiPageHeader
            title="Purchase orders"
            subtitle="Track inbound stock from supplier confirmation to receipt."
            backAction={
              <Button
                variant="tertiary"
                size="slim"
                leadingIcon={<ArrowLeftIcon />}
              >
                Inventory
              </Button>
            }
            titleMetadata={
              <Badge tone="info" size="small">
                12 open
              </Badge>
            }
            metadata={<span>Last synced 09:42</span>}
            primaryAction={<Button>Create order</Button>}
            secondaryActions={<Button variant="secondary">Export</Button>}
          />
        </Example>

        <PropsTable rows={pageHeaderProps} />
      </ComponentCard>

      <ComponentCard
        id="page-actions"
        name="PageActions"
        summary="Right-aligned action tray with secondary, custom and primary slots."
      >
        <Example
          label="All three slots"
          layout="plain"
          code={`<PageActions
  secondaryActions={
    <>
      <Button variant="secondary">Cancel</Button>
      <Button variant="secondary">Save draft</Button>
    </>
  }
  primaryAction={<Button>Publish</Button>}
>
  <Button variant="tertiary">Preview</Button>
</PageActions>`}
        >
          <PageActions
            secondaryActions={
              <>
                <Button variant="secondary">Cancel</Button>
                <Button variant="secondary">Save draft</Button>
              </>
            }
            primaryAction={<Button>Publish</Button>}
          >
            <Button variant="tertiary">Preview</Button>
          </PageActions>
        </Example>

        <PropsTable rows={pageActionsProps} />
      </ComponentCard>

      <ComponentCard
        id="page-stack"
        name="PageStack"
        summary="Stacks page blocks vertically with a consistent gap."
      >
        <Example
          label="Vertical rhythm"
          layout="plain"
          code={`<PageStack>
  <Box padding="4" background="surface" border="base" borderRadius="md">Section one</Box>
  <Box padding="4" background="surface" border="base" borderRadius="md">Section two</Box>
  <Box padding="4" background="surface" border="base" borderRadius="md">Section three</Box>
</PageStack>`}
        >
          <PageStack>
            <Box padding="4" background="surface" border="base" borderRadius="md">
              Section one
            </Box>
            <Box padding="4" background="surface" border="base" borderRadius="md">
              Section two
            </Box>
            <Box padding="4" background="surface" border="base" borderRadius="md">
              Section three
            </Box>
          </PageStack>
        </Example>

        <PropsTable rows={pageStackProps} />
      </ComponentCard>

      <ComponentCard
        id="card"
        name="Card"
        summary="Bordered content surface with selectable and elevation options."
      >
        <Example
          label="Header, section, footer"
          layout="plain"
          code={`<Card style={{ maxWidth: 520 }}>
  <CardHeader
    title="Billing address"
    actions={<Button variant="tertiary" size="slim">Edit</Button>}
  >
    <Text as="p" variant="bodySm" tone="subdued">
      Used on invoices and receipts
    </Text>
  </CardHeader>
  <CardSection
    title="Primary contact"
    description="Where order confirmations are sent."
    actions={<Button variant="plain" size="slim">Change</Button>}
  >
    <Text as="p" variant="bodySm">Jordan Lee · billing@example.com</Text>
  </CardSection>
  <CardFooter align="space-between">
    <Button variant="plain" size="slim" tone="critical">Remove</Button>
    <Button size="slim">Save</Button>
  </CardFooter>
</Card>`}
        >
          <Card style={{ maxWidth: 520 }}>
            <CardHeader
              title="Billing address"
              actions={
                <Button variant="tertiary" size="slim">
                  Edit
                </Button>
              }
            >
              <Text as="p" variant="bodySm" tone="subdued">
                Used on invoices and receipts
              </Text>
            </CardHeader>
            <CardSection
              title="Primary contact"
              description="Where order confirmations are sent."
              actions={
                <Button variant="plain" size="slim">
                  Change
                </Button>
              }
            >
              <Text as="p" variant="bodySm">
                Jordan Lee · billing@example.com
              </Text>
            </CardSection>
            <CardFooter align="space-between">
              <Button variant="plain" size="slim" tone="critical">
                Remove
              </Button>
              <Button size="slim">Save</Button>
            </CardFooter>
          </Card>
        </Example>

        <Example
          label="CardButton selection"
          layout="plain"
          code={`function PlanPicker() {
  const [plan, setPlan] = React.useState("standard");
  const options = [
    { id: "standard", name: "Standard", detail: "3–5 business days" },
    { id: "express", name: "Express", detail: "1–2 business days" },
    { id: "freight", name: "Freight", detail: "Pallet delivery" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, width: "100%" }}>
      {options.map((option) => {
        const isSelected = plan === option.id;
        return (
          <CardButton
            key={option.id}
            selected={isSelected}
            pressed={isSelected}
            onClick={() => setPlan(option.id)}
            style={{ padding: "14px 16px", display: "block" }}
          >
            <span style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "var(--color-text-strong)" }}>
              {option.name}
            </span>
            <span style={{ display: "block", marginTop: 3, fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>
              {option.detail}
            </span>
          </CardButton>
        );
      })}
      <CardButton disabled style={{ padding: "14px 16px", display: "block" }}>
        <span style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, color: "var(--color-text-strong)" }}>
          Same day
        </span>
        <span style={{ display: "block", marginTop: 3, fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>
          Unavailable
        </span>
      </CardButton>
    </div>
  );
}`}
        >
          <CardButtonDemo />
        </Example>

        <PropsTable rows={cardProps} title="Card props" />
        <PropsTable rows={cardSectionProps} title="CardSection props" />
      </ComponentCard>

      <ComponentCard
        id="section-card"
        name="SectionCard"
        summary="Card pre-composed with a SectionHeading and a body wrapper."
      >
        <Example
          label="Title, hint, actions"
          layout="plain"
          code={`<SectionCard
  title="Stock health"
  description="Units available across active locations."
  hint="Last 24 hours"
  actions={<Button variant="secondary" size="slim">View report</Button>}
  level="h3"
  style={{ maxWidth: 560 }}
>
  <Box padding="4" background="surface-subdued" borderRadius="md">
    <Text as="p" variant="bodySm">
      2,480 units available · 42 low-stock SKUs · 3 out of stock
    </Text>
  </Box>
</SectionCard>`}
        >
          <SectionCard
            title="Stock health"
            description="Units available across active locations."
            hint="Last 24 hours"
            actions={
              <Button variant="secondary" size="slim">
                View report
              </Button>
            }
            level="h3"
            style={{ maxWidth: 560 }}
          >
            <Box padding="4" background="surface-subdued" borderRadius="md">
              <Text as="p" variant="bodySm">
                2,480 units available · 42 low-stock SKUs · 3 out of stock
              </Text>
            </Box>
          </SectionCard>
        </Example>

        <PropsTable rows={sectionCardProps} />
      </ComponentCard>

      <ComponentCard
        id="section-heading"
        name="SectionHeading"
        summary="Heading with optional hint, description and wrapping actions."
      >
        <Example
          label="Heading with actions"
          layout="plain"
          code={`<SectionHeading
  title="Inventory overview"
  hint="Updated 5 minutes ago"
  description="Levels across all three warehouses, including stock in transit."
  actions={<Button variant="secondary" size="slim" leadingIcon={<FilterIcon />}>Filters</Button>}
/>`}
        >
          <SectionHeading
            title="Inventory overview"
            hint="Updated 5 minutes ago"
            description="Levels across all three warehouses, including stock in transit."
            actions={
              <Button
                variant="secondary"
                size="slim"
                leadingIcon={<FilterIcon />}
              >
                Filters
              </Button>
            }
          />
        </Example>

        <PropsTable rows={sectionHeadingProps} />
      </ComponentCard>

      <ComponentCard
        id="form-section"
        name="FormSection"
        summary="Card form group with a SectionHeading and footer actions."
      >
        <Example
          label="Complete form section"
          layout="plain"
          code={`<FormSection
  title="Shipping address"
  description="Used for delivery estimates and carrier labels."
  hint="Required"
  actions={<Button variant="plain" size="slim">Clear</Button>}
  footer={<Text as="p" variant="bodySm" tone="subdued">Changes apply to future orders.</Text>}
  footerActions={
    <>
      <Button variant="secondary" size="slim">Cancel</Button>
      <Button size="slim">Save address</Button>
    </>
  }
  style={{ maxWidth: 560 }}
>
  <TextField label="Full name" defaultValue="Jordan Lee" />
  <TextField label="Postal code" placeholder="e.g. 94107" />
</FormSection>`}
        >
          <FormSection
            title="Shipping address"
            description="Used for delivery estimates and carrier labels."
            hint="Required"
            actions={
              <Button variant="plain" size="slim">
                Clear
              </Button>
            }
            footer={
              <Text as="p" variant="bodySm" tone="subdued">
                Changes apply to future orders.
              </Text>
            }
            footerActions={
              <>
                <Button variant="secondary" size="slim">
                  Cancel
                </Button>
                <Button size="slim">Save address</Button>
              </>
            }
            style={{ maxWidth: 560 }}
          >
            <TextField label="Full name" defaultValue="Jordan Lee" />
            <TextField label="Postal code" placeholder="e.g. 94107" />
          </FormSection>
        </Example>

        <PropsTable rows={formSectionProps} />
      </ComponentCard>

      <ComponentCard
        id="box"
        name="Box"
        summary="Token-driven container for spacing, surfaces, borders, radius and shadow."
      >
        <Example
          label="Spacing"
          layout="plain"
          code={`<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, width: "100%" }}>
  <Box padding="4" background="surface-subdued" borderRadius="md">
    padding="4"
  </Box>
  <Box paddingBlock="2" paddingInline="5" background="surface-subdued" borderRadius="md">
    paddingBlock="2" paddingInline="5"
  </Box>
  <Box padding="3" background="surface-selected" borderRadius="md">
    padding="3"
  </Box>
</div>`}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
              width: "100%",
            }}
          >
            <Box padding="4" background="surface-subdued" borderRadius="md">
              padding="4"
            </Box>
            <Box
              paddingBlock="2"
              paddingInline="5"
              background="surface-subdued"
              borderRadius="md"
            >
              paddingBlock="2" paddingInline="5"
            </Box>
            <Box padding="3" background="surface-selected" borderRadius="md">
              padding="3"
            </Box>
          </div>
        </Example>

        <PropsTable rows={boxProps} />
      </ComponentCard>

      <ComponentCard
        id="block-stack"
        name="BlockStack"
        summary="Vertical stack with token gap spacing and alignment controls."
      >
        <Example
          label="Gap values"
          layout="plain"
          code={`<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, width: "100%" }}>
  <BlockStack gap="1">
    <Box padding="2" background="surface-subdued" borderRadius="sm">gap="1"</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
  </BlockStack>
  <BlockStack gap="3">
    <Box padding="2" background="surface-subdued" borderRadius="sm">gap="3"</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
  </BlockStack>
  <BlockStack gap="6">
    <Box padding="2" background="surface-subdued" borderRadius="sm">gap="6"</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
  </BlockStack>
</div>`}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 16,
              width: "100%",
            }}
          >
            <BlockStack gap="1">
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                gap="1"
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
            </BlockStack>
            <BlockStack gap="3">
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                gap="3"
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
            </BlockStack>
            <BlockStack gap="6">
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                gap="6"
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
            </BlockStack>
          </div>
        </Example>

        <PropsTable rows={blockStackProps} />
      </ComponentCard>

      <ComponentCard
        id="inline-stack"
        name="InlineStack"
        summary="Horizontal wrapping row with token gap and alignment controls."
      >
        <Example
          label="Gaps and wrapping"
          layout="plain"
          code={`<div style={{ display: "grid", gap: 12, width: "100%" }}>
  <InlineStack gap="1">
    <Box padding="2" background="surface-subdued" borderRadius="sm">gap="1"</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
  </InlineStack>
  <InlineStack gap="4">
    <Box padding="2" background="surface-subdued" borderRadius="sm">gap="4"</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
    <Box padding="2" background="surface-subdued" borderRadius="sm">Item</Box>
  </InlineStack>
  <InlineStack gap="2" style={{ maxWidth: 340 }}>
    <Badge>In stock</Badge>
    <Badge tone="warning">Low stock</Badge>
    <Badge tone="critical">Out of stock</Badge>
    <Badge tone="info">In transit</Badge>
    <Badge tone="success">Received</Badge>
    <Badge>Reserved</Badge>
  </InlineStack>
</div>`}
        >
          <div style={{ display: "grid", gap: 12, width: "100%" }}>
            <InlineStack gap="1">
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                gap="1"
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
            </InlineStack>
            <InlineStack gap="4">
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                gap="4"
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
              <Box padding="2" background="surface-subdued" borderRadius="sm">
                Item
              </Box>
            </InlineStack>
            <InlineStack gap="2" style={{ maxWidth: 340 }}>
              <Badge>In stock</Badge>
              <Badge tone="warning">Low stock</Badge>
              <Badge tone="critical">Out of stock</Badge>
              <Badge tone="info">In transit</Badge>
              <Badge tone="success">Received</Badge>
              <Badge>Reserved</Badge>
            </InlineStack>
          </div>
        </Example>

        <PropsTable rows={inlineStackProps} />
      </ComponentCard>

      <ComponentCard
        id="inline-grid"
        name="InlineGrid"
        summary="Equal-column responsive grid with token gap."
      >
        <Example
          label="Number columns"
          layout="plain"
          code={`<InlineGrid columns={3} gap="3">
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 1</Box>
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 2</Box>
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 3</Box>
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 4</Box>
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 5</Box>
  <Box padding="3" background="surface-subdued" border="subtle" borderRadius="md">Cell 6</Box>
</InlineGrid>`}
        >
          <InlineGrid columns={3} gap="3">
            {Array.from({ length: 6 }, (_, index) => (
              <Box
                key={index}
                padding="3"
                background="surface-subdued"
                border="subtle"
                borderRadius="md"
              >
                Cell {index + 1}
              </Box>
            ))}
          </InlineGrid>
        </Example>

        <PropsTable rows={inlineGridProps} />
      </ComponentCard>

      <ComponentCard
        id="grid"
        name="Grid"
        summary="Responsive grid with per-breakpoint columns and cell spans."
      >
        <Example
          label="Columns with cell spans"
          layout="plain"
          code={`<Grid columns={4} gap="2" style={{ gridAutoRows: "minmax(56px, auto)" }}>
  <GridCell columnSpan={2} rowSpan={2}>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md" style={{ height: "100%" }}>
      Span 2 × 2
    </Box>
  </GridCell>
  <GridCell>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md">Auto</Box>
  </GridCell>
  <GridCell>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md">Auto</Box>
  </GridCell>
  <GridCell columnSpan={{ xs: 1, sm: 2 }}>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md">
      columnSpan responsive
    </Box>
  </GridCell>
  <GridCell>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md">Auto</Box>
  </GridCell>
  <GridCell>
    <Box padding="3" background="surface-selected" border="base" borderRadius="md">Auto</Box>
  </GridCell>
</Grid>`}
        >
          <Grid
            columns={4}
            gap="2"
            style={{ gridAutoRows: "minmax(56px, auto)" }}
          >
            <GridCell columnSpan={2} rowSpan={2}>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
                style={{ height: "100%" }}
              >
                Span 2 × 2
              </Box>
            </GridCell>
            <GridCell>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
              >
                Auto
              </Box>
            </GridCell>
            <GridCell>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
              >
                Auto
              </Box>
            </GridCell>
            <GridCell columnSpan={{ xs: 1, sm: 2 }}>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
              >
                columnSpan responsive
              </Box>
            </GridCell>
            <GridCell>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
              >
                Auto
              </Box>
            </GridCell>
            <GridCell>
              <Box
                padding="3"
                background="surface-selected"
                border="base"
                borderRadius="md"
              >
                Auto
              </Box>
            </GridCell>
          </Grid>
        </Example>

        <PropsTable rows={gridProps} title="Grid props" />
        <PropsTable rows={gridCellProps} title="GridCell props" />
      </ComponentCard>

      <ComponentCard
        id="divider"
        name="Divider"
        summary="Horizontal rule using border tokens with optional bleed."
      >
        <Example
          label="Border colours"
          layout="stack"
          code={`<BlockStack gap="4">
  <BlockStack gap="2">
    <Text as="span" variant="bodySm" tone="subdued">borderColor="base" (default)</Text>
    <Divider />
  </BlockStack>
  <BlockStack gap="2">
    <Text as="span" variant="bodySm" tone="subdued">borderColor="strong"</Text>
    <Divider borderColor="strong" />
  </BlockStack>
  <BlockStack gap="2">
    <Text as="span" variant="bodySm" tone="subdued">borderColor="subtle"</Text>
    <Divider borderColor="subtle" />
  </BlockStack>
</BlockStack>`}
        >
          <BlockStack gap="4">
            <BlockStack gap="2">
              <Text as="span" variant="bodySm" tone="subdued">
                borderColor="base" (default)
              </Text>
              <Divider />
            </BlockStack>
            <BlockStack gap="2">
              <Text as="span" variant="bodySm" tone="subdued">
                borderColor="strong"
              </Text>
              <Divider borderColor="strong" />
            </BlockStack>
            <BlockStack gap="2">
              <Text as="span" variant="bodySm" tone="subdued">
                borderColor="subtle"
              </Text>
              <Divider borderColor="subtle" />
            </BlockStack>
          </BlockStack>
        </Example>

        <PropsTable rows={dividerProps} />
      </ComponentCard>

      <ComponentCard
        id="layout"
        name="Layout"
        summary="Six-column layout with primary and secondary sections from 920px."
      >
        <Example
          label="Two-thirds and one-third"
          layout="plain"
          code={`<div style={{ width: "100%", padding: 16, border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-canvas-subdued)" }}>
  <Layout>
    <LayoutSection variant="twoThirds">
      <Box padding="4" background="surface" border="base" borderRadius="md">
        Primary · twoThirds
      </Box>
    </LayoutSection>
    <LayoutSection variant="oneThird" secondary>
      <Box padding="4" background="surface" border="base" borderRadius="md">
        Secondary · oneThird
      </Box>
    </LayoutSection>
  </Layout>
</div>`}
        >
          <div
            style={{
              width: "100%",
              padding: 16,
              border: "1px solid var(--color-border)",
              borderRadius: 12,
              background: "var(--color-canvas-subdued)",
            }}
          >
            <Layout>
              <LayoutSection variant="twoThirds">
                <Box padding="4" background="surface" border="base" borderRadius="md">
                  Primary · twoThirds
                </Box>
              </LayoutSection>
              <LayoutSection variant="oneThird" secondary>
                <Box padding="4" background="surface" border="base" borderRadius="md">
                  Secondary · oneThird
                </Box>
              </LayoutSection>
            </Layout>
          </div>
        </Example>

        <PropsTable rows={layoutSectionProps} title="LayoutSection props" />
      </ComponentCard>

      <ComponentCard
        id="bleed"
        name="Bleed"
        summary="Applies negative margins to extend content past parent padding."
      >
        <Example
          label="Inline bleed"
          layout="plain"
          code={`<Box padding="6" border="base" borderRadius="md" style={{ width: "100%", maxWidth: 420 }}>
  <BlockStack gap="3">
    <Text as="p" variant="bodySm" tone="subdued">
      Parent Box padding="6" (1.5rem).
    </Text>
    <Bleed marginInline="6">
      <Box padding="3" background="surface-selected" borderRadius="sm" style={{ textAlign: "center" }}>
        Bleed marginInline="6"
      </Box>
    </Bleed>
    <Text as="p" variant="bodySm" tone="subdued">
      Negative inline margins cancel the padding on both sides.
    </Text>
  </BlockStack>
</Box>`}
        >
          <Box
            padding="6"
            border="base"
            borderRadius="md"
            style={{ width: "100%", maxWidth: 420 }}
          >
            <BlockStack gap="3">
              <Text as="p" variant="bodySm" tone="subdued">
                Parent Box padding="6" (1.5rem).
              </Text>
              <Bleed marginInline="6">
                <Box
                  padding="3"
                  background="surface-selected"
                  borderRadius="sm"
                  style={{ textAlign: "center" }}
                >
                  Bleed marginInline="6"
                </Box>
              </Bleed>
              <Text as="p" variant="bodySm" tone="subdued">
                Negative inline margins cancel the padding on both sides.
              </Text>
            </BlockStack>
          </Box>
        </Example>

        <PropsTable rows={bleedProps} />
      </ComponentCard>

      <ComponentCard
        id="sticky"
        name="Sticky"
        summary="Pins content to the top of its scroll container."
      >
        <Example
          label="Sticky scroll panel"
          layout="plain"
          code={`function StickyPanel() {
  const [stuck, setStuck] = React.useState(false);
  return (
    <div style={{ height: 240, width: "100%", maxWidth: 520, overflow: "auto", border: "1px solid var(--color-border)", borderRadius: 12 }}>
      <div style={{ padding: "14px 16px", fontSize: "0.82rem", color: "var(--color-text-subtle)" }}>
        Scroll this panel. The header pins to the top once its sentinel leaves view.
      </div>
      <Sticky onStickyChange={setStuck}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "10px 16px", background: "var(--color-surface)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
          <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Warehouse A · Stock</span>
          <Badge tone={stuck ? "success" : "default"} size="small">
            {stuck ? "stuck" : "not stuck"}
          </Badge>
        </div>
      </Sticky>
      {Array.from({ length: 14 }, (_, index) => (
        <div key={index} style={{ padding: "10px 16px", borderBottom: "1px solid var(--color-border-subtle)", fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>
          SKU-{1000 + index} · {12 + index * 3} units on hand
        </div>
      ))}
    </div>
  );
}`}
        >
          <StickyDemo />
        </Example>

        <PropsTable rows={stickyProps} />
      </ComponentCard>

      <ComponentCard
        id="text-container"
        name="TextContainer"
        summary="Constrains long-form copy to a readable measure."
      >
        <Example
          label="Measure variants"
          layout="plain"
          code={`<BlockStack gap="4">
  <BlockStack gap="1">
    <Text as="p" variant="bodySm" tone="subdued">Default — 60ch</Text>
    <TextContainer style={{ padding: 12, borderRadius: 8, background: "var(--color-canvas-subdued)" }}>
      <Text as="p" variant="bodySm">
        Stock is counted at the start of every shift so pickers work from one
        number across all warehouses, and adjustments are written back before the
        next order is allocated.
      </Text>
    </TextContainer>
  </BlockStack>
  <BlockStack gap="1">
    <Text as="p" variant="bodySm" tone="subdued">spacing="tight" — 40ch</Text>
    <TextContainer spacing="tight" style={{ padding: 12, borderRadius: 8, background: "var(--color-canvas-subdued)" }}>
      <Text as="p" variant="bodySm">
        Stock is counted at the start of every shift so pickers work from one
        number across all warehouses, and adjustments are written back before the
        next order is allocated.
      </Text>
    </TextContainer>
  </BlockStack>
  <BlockStack gap="1">
    <Text as="p" variant="bodySm" tone="subdued">spacing="loose" — 80ch</Text>
    <TextContainer spacing="loose" style={{ padding: 12, borderRadius: 8, background: "var(--color-canvas-subdued)" }}>
      <Text as="p" variant="bodySm">
        Stock is counted at the start of every shift so pickers work from one
        number across all warehouses, and adjustments are written back before the
        next order is allocated.
      </Text>
    </TextContainer>
  </BlockStack>
</BlockStack>`}
        >
          <BlockStack gap="4">
            <BlockStack gap="1">
              <Text as="p" variant="bodySm" tone="subdued">
                Default — 60ch
              </Text>
              <TextContainer
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: "var(--color-canvas-subdued)",
                }}
              >
                <Text as="p" variant="bodySm">
                  Stock is counted at the start of every shift so pickers work from
                  one number across all warehouses, and adjustments are written back
                  before the next order is allocated.
                </Text>
              </TextContainer>
            </BlockStack>
            <BlockStack gap="1">
              <Text as="p" variant="bodySm" tone="subdued">
                spacing="tight" — 40ch
              </Text>
              <TextContainer
                spacing="tight"
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: "var(--color-canvas-subdued)",
                }}
              >
                <Text as="p" variant="bodySm">
                  Stock is counted at the start of every shift so pickers work from
                  one number across all warehouses, and adjustments are written back
                  before the next order is allocated.
                </Text>
              </TextContainer>
            </BlockStack>
            <BlockStack gap="1">
              <Text as="p" variant="bodySm" tone="subdued">
                spacing="loose" — 80ch
              </Text>
              <TextContainer
                spacing="loose"
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: "var(--color-canvas-subdued)",
                }}
              >
                <Text as="p" variant="bodySm">
                  Stock is counted at the start of every shift so pickers work from
                  one number across all warehouses, and adjustments are written back
                  before the next order is allocated.
                </Text>
              </TextContainer>
            </BlockStack>
          </BlockStack>
        </Example>

        <PropsTable rows={textContainerProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Layout primitives for pages, cards, stacks, grids, dividers and sticky regions.",
  components,
};
