import * as React from "react";
import {
  Button,
  CheckIcon,
  ChevronDownIcon,
  Collapsible,
  Link,
  Portal,
  Scrollable,
  UnstyledLink,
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
  { id: "link", name: "Link" },
  { id: "unstyled-link", name: "UnstyledLink" },
  { id: "portal", name: "Portal" },
  { id: "collapsible", name: "Collapsible" },
  { id: "scrollable", name: "Scrollable" },
];

const linkProps: PropRow[] = [
  { name: "url", type: "string", description: "Destination. Sets href on anchors; custom components receive it as href and to." },
  { name: "external", type: "boolean", default: "false", description: 'Sets target="_blank" and merges noopener noreferrer into rel.' },
  { name: "component", type: "React.ElementType", default: '"a"', description: 'Element or component to render instead of "a".' },
  { name: "accessibilityLabel", type: "string", description: "Sets aria-label and takes precedence over an aria-label passed through rest." },
  { name: "disabled", type: "boolean", default: "false", description: "Removes href and target, sets aria-disabled and tabIndex={-1}, prevents navigation." },
  { name: "ref", type: "React.Ref<HTMLElement>", description: "Forwarded to the rendered anchor, component or element." },
];

const portalProps: PropRow[] = [
  { name: "children", type: "React.ReactNode", description: "Content to render into the host." },
  { name: "container", type: "Element | DocumentFragment | null", default: "document.body", description: "Element that receives the portalled children." },
  { name: "onMountChange", type: "(mounted: boolean) => void", description: "Called when the portal attaches to or detaches from the host." },
  { name: "disabled", type: "boolean", default: "false", description: "Skips the portal and renders children inline at the Portal's position." },
];

const collapsibleProps: PropRow[] = [
  { name: "id", type: "string", description: "Id of the panel element. Point the trigger's aria-controls at it." },
  { name: "open", type: "boolean", description: "Whether the panel is open. Fully controlled." },
  { name: "onOpenChange", type: "(open: boolean) => void", description: "Called with the new value after open changes following mount." },
];

const scrollableProps: PropRow[] = [
  { name: "shadow", type: "boolean", default: "false", description: "Enables inset edge shadows while content overflows and after scrolling." },
  { name: "maxHeight", type: "string", description: "Applied as maxHeight on the inner scrolling element." },
  { name: "onScrolledToBottom", type: "() => void", description: "Called when a scroll reaches the end from a position not already there." },
  { name: "tabIndex", type: "number", default: "0 while overflowing", description: "Forwarded to the inner element; defaults to 0 only while content overflows." },
  { name: "ref", type: "React.Ref<HTMLDivElement>", description: "Points at the inner scrolling element; merged with the internal ref." },
];

function DisabledLinkDemo() {
  const [clicks, setClicks] = React.useState(0);
  return (
    <div className="sc-row">
      <Link url="#/utilities/portal" disabled onClick={() => setClicks((count) => count + 1)}>Disabled link</Link>
      <code>onClick calls: {clicks}</code>
      <Button variant="secondary" size="slim" onClick={() => setClicks(0)}>Reset</Button>
    </div>
  );
}

const chipStyle: React.CSSProperties = { display: "inline-block", padding: "6px 12px", border: "1px solid var(--color-border)", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 600 };

function UnstyledLinkStatesDemo() {
  const [clicks, setClicks] = React.useState(0);
  return (
    <div className="sc-row">
      <UnstyledLink url="https://example.com" external style={chipStyle}>
        External link
      </UnstyledLink>
      <UnstyledLink
        url="#/utilities/portal"
        disabled
        onClick={() => setClicks((count) => count + 1)}
        style={{ ...chipStyle, opacity: 0.55 }}
      >
        Disabled link (clicks: {clicks})
      </UnstyledLink>
    </div>
  );
}

function BodyPortalDemo() {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  return (
    <div className="sc-row">
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Hide badge" : "Show badge"}
      </Button>
      <code>onMountChange: {String(mounted)}</code>
      {open ? (
        <Portal onMountChange={setMounted}>
          <div
            style={{ position: "fixed", right: 20, bottom: 20, zIndex: 100, display: "flex", alignItems: "center", gap: 10, maxWidth: "calc(100vw - 40px)", padding: "10px 12px", border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-surface)", boxShadow: "var(--shadow-4)" }}
          >
            <span aria-hidden="true" style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 28, height: 28, borderRadius: 8, background: "var(--color-success-subtle)", color: "var(--color-success)" }}>
              <CheckIcon size={16} />
            </span>
            <span role="status" style={{ minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: "0.84rem", color: "var(--color-text-strong)" }}>Portalled badge</strong>
              <span style={{ display: "block", fontSize: "0.76rem", color: "var(--color-text-subtle)" }}>Rendered in document.body</span>
            </span>
            <Button size="slim" variant="secondary" onClick={() => setOpen(false)}>Dismiss</Button>
          </div>
        </Portal>
      ) : null}
    </div>
  );
}

const portalChipStyle: React.CSSProperties = { display: "inline-block", padding: "3px 9px", borderRadius: 999, background: "var(--color-primary-subtle)", color: "var(--color-primary-strong)", fontFamily: "var(--font-mono)", fontSize: "0.72rem" };

function ContainerPortalDemo() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null);
  const [disabled, setDisabled] = React.useState(false);
  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
        <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} /> disabled
      </label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 14px", border: "1px dashed var(--color-border-strong)", borderRadius: 12, background: "var(--color-canvas-subdued)", fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>
        <span>container</span>
        <div ref={setContainer} style={{ display: "flex", alignItems: "center", minHeight: 32 }} />
      </div>
      <div className="sc-row" style={{ fontSize: "0.78rem", color: "var(--color-text-subtle)" }}>
        <span>Portal position</span>
        {container ? (
          <Portal container={container} disabled={disabled}>
            <span style={portalChipStyle}>portalled content</span>
          </Portal>
        ) : null}
      </div>
    </div>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = React.useState(true);
  const [lastChange, setLastChange] = React.useState<string | null>(null);
  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <div className="sc-row">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls="demo-collapsible-panel"
          trailingIcon={
            <ChevronDownIcon
              size={16}
              style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform var(--duration-base) var(--ease-standard)" }}
            />
          }
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide filters" : "Show filters"}
        </Button>
        <code>onOpenChange: {lastChange ?? "not called yet"}</code>
      </div>
      <Collapsible id="demo-collapsible-panel" open={open} onOpenChange={(next) => setLastChange(String(next))}>
        <div style={{ display: "grid", gap: 10, justifyItems: "start", padding: 14, border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-canvas-subdued)" }}>
          <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}><input type="checkbox" defaultChecked /> In stock only</label>
          <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}><input type="checkbox" /> Low stock</label>
          <Button size="slim" onClick={() => setOpen(false)}>Apply and close</Button>
        </div>
      </Collapsible>
    </div>
  );
}

const stockRows = Array.from({ length: 14 }, (_, index) => ({
  name: `Stock row ${String(index + 1).padStart(2, "0")}`,
  detail: `${(index + 1) * 12} units on hand`,
}));

function StockRows({ rows }: { rows: typeof stockRows }) {
  return (
    <>
      {rows.map((row) => (
        <div key={row.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "9px 14px", borderBottom: "1px solid var(--color-border-subtle)", fontSize: "0.86rem" }}>
          <span>{row.name}</span>
          <span style={{ color: "var(--color-text-subtle)", fontVariantNumeric: "tabular-nums" }}>{row.detail}</span>
        </div>
      ))}
    </>
  );
}

const scrollFrameStyle: React.CSSProperties = { overflow: "hidden", border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-surface)" };

function ScrollableBottomDemo() {
  const [reached, setReached] = React.useState(0);
  return (
    <div className="sc-stack" style={{ gap: 10, maxWidth: 460 }}>
      <div style={scrollFrameStyle}>
        <Scrollable maxHeight="196px" shadow onScrolledToBottom={() => setReached((count) => count + 1)}>
          <StockRows rows={stockRows} />
        </Scrollable>
      </div>
      <code style={{ alignSelf: "flex-start" }}>onScrolledToBottom calls: {reached}</code>
    </div>
  );
}

function ScrollableTabIndexDemo() {
  const [overflowing, setOverflowing] = React.useState(false);
  const innerRef = React.useRef<HTMLDivElement>(null);
  const [tabIndexValue, setTabIndexValue] = React.useState("undefined");

  React.useEffect(() => {
    setTabIndexValue(innerRef.current?.getAttribute("tabindex") ?? "undefined");
  }, [overflowing]);

  return (
    <div className="sc-stack" style={{ gap: 10, maxWidth: 460 }}>
      <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}><input type="checkbox" checked={overflowing} onChange={(event) => setOverflowing(event.target.checked)} /> Enough rows to overflow</label>
      <div style={scrollFrameStyle}>
        <Scrollable ref={innerRef} maxHeight="132px" shadow>
          <StockRows rows={overflowing ? stockRows : stockRows.slice(0, 2)} />
        </Scrollable>
      </div>
      <code style={{ alignSelf: "flex-start" }}>inner tabindex: {tabIndexValue}</code>
    </div>
  );
}

export default function UtilitiesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Primitives & utilities"
        lead="Links, portal, disclosure and scroll primitives that handle external URLs, overflow and controlled state."
      />

      <ComponentCard
        id="link"
        name="Link"
        summary="A styled inline link that handles external URLs, disabled state, accessible labels and custom elements."
      >
        <Example
          label="Inline links"
          code={`<Link url="#/utilities">Back to Primitives & utilities</Link>
<Link url="https://example.com" external>example.com</Link>
<Link url="https://example.com/report" external rel="nofollow">External report</Link>
<Link url="#/utilities/scrollable" accessibilityLabel="Scrollable — props and examples">
  Read the Scrollable docs
</Link>`}
        >
          <Link url="#/utilities">Back to Primitives &amp; utilities</Link>
          <Link url="https://example.com" external>example.com</Link>
          <Link url="https://example.com/report" external rel="nofollow">External report</Link>
          <Link url="#/utilities/scrollable" accessibilityLabel="Scrollable — props and examples">Read the Scrollable docs</Link>
        </Example>

        <Example
          label="Disabled"
          code={`const [clicks, setClicks] = React.useState(0);
<Link url="#/utilities/portal" disabled onClick={() => setClicks((count) => count + 1)}>
  Disabled link
</Link>
<code>onClick calls: {clicks}</code>
<Button variant="secondary" size="slim" onClick={() => setClicks(0)}>Reset</Button>`}
        >
          <DisabledLinkDemo />
        </Example>

        <PropsTable rows={linkProps} />
      </ComponentCard>

      <ComponentCard
        id="unstyled-link"
        name="UnstyledLink"
        summary="The same link behaviour with none of the link styling, for wrapping cards, rows or custom controls."
      >
        <Example
          label="Cards as links"
          code={`<UnstyledLink
  url="#/utilities/collapsible"
  style={{ display: "block", maxWidth: 360, padding: 16, border: "1px solid var(--color-border)", borderRadius: 12 }}
>
  <span style={{ display: "block", fontWeight: 600 }}>Collapsible</span>
  <span style={{ display: "block", fontSize: "0.84rem" }}>Controlled disclosure with animated height →</span>
</UnstyledLink>`}
        >
          <UnstyledLink url="#/utilities/collapsible" style={{ display: "block", maxWidth: 360, padding: 16, border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-surface)" }}>
            <span style={{ display: "block", fontWeight: 600, color: "var(--color-text-strong)" }}>Collapsible</span>
            <span style={{ display: "block", marginTop: 4, fontSize: "0.84rem", color: "var(--color-text-subtle)" }}>Controlled disclosure with animated height →</span>
          </UnstyledLink>
        </Example>

        <Example
          label="External and disabled"
          code={`const chipStyle: React.CSSProperties = { display: "inline-block", padding: "6px 12px", border: "1px solid var(--color-border)", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 600 };

const [clicks, setClicks] = React.useState(0);
<UnstyledLink url="https://example.com" external style={chipStyle}>External link</UnstyledLink>
<UnstyledLink
  url="#/utilities/portal"
  disabled
  onClick={() => setClicks((count) => count + 1)}
  style={{ ...chipStyle, opacity: 0.55 }}
>
  Disabled link (clicks: {clicks})
</UnstyledLink>`}
        >
          <UnstyledLinkStatesDemo />
        </Example>

        <PropsTable rows={linkProps} />
      </ComponentCard>

      <ComponentCard
        id="portal"
        name="Portal"
        summary="Renders its children into document.body or a container element after mount, escaping overflow clipping."
      >
        <Example
          label="Portalled badge"
          code={`const [open, setOpen] = React.useState(false);
const [mounted, setMounted] = React.useState(false);
<Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
  {open ? "Hide badge" : "Show badge"}
</Button>
<code>onMountChange: {String(mounted)}</code>
{open ? (
  <Portal onMountChange={setMounted}>
    <div style={{ position: "fixed", right: 20, bottom: 20, zIndex: 100 }}>
      <span role="status">
        <strong>Portalled badge</strong>
        <span>Rendered in document.body</span>
      </span>
      <Button size="slim" variant="secondary" onClick={() => setOpen(false)}>Dismiss</Button>
    </div>
  </Portal>
) : null}`}
        >
          <BodyPortalDemo />
        </Example>

        <Example
          label="Custom container"
          layout="plain"
          code={`const [container, setContainer] = React.useState<HTMLDivElement | null>(null);
const [disabled, setDisabled] = React.useState(false);
<label>
  <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />
  disabled
</label>
<div ref={setContainer} />
{container ? (
  <Portal container={container} disabled={disabled}>
    <span>portalled content</span>
  </Portal>
) : null}`}
        >
          <ContainerPortalDemo />
        </Example>

        <PropsTable rows={portalProps} />
      </ComponentCard>

      <ComponentCard
        id="collapsible"
        name="Collapsible"
        summary="A fully controlled disclosure region that animates height and keeps hidden content inert."
      >
        <Example
          label="Controlled filter panel"
          layout="plain"
          code={`const [open, setOpen] = React.useState(true);
<Button variant="secondary" aria-expanded={open} aria-controls="filters" trailingIcon={<ChevronDownIcon size={16} style={{ transform: open ? "rotate(180deg)" : undefined }} />} onClick={() => setOpen((value) => !value)}>
  {open ? "Hide filters" : "Show filters"}
</Button>
<Collapsible id="filters" open={open} onOpenChange={(next) => console.log("open changed:", next)}>
  <div>
    <label><input type="checkbox" defaultChecked /> In stock only</label>
    <Button size="slim" onClick={() => setOpen(false)}>Apply and close</Button>
  </div>
</Collapsible>`}
        >
          <CollapsibleDemo />
        </Example>

        <PropsTable rows={collapsibleProps} />
      </ComponentCard>

      <ComponentCard
        id="scrollable"
        name="Scrollable"
        summary="A scroll container that tracks overflow and position, with optional edge shadows and end callbacks."
      >
        <Example
          label="Bottom callback"
          layout="plain"
          code={`const [reached, setReached] = React.useState(0);
<Scrollable
  maxHeight="196px"
  shadow
  onScrolledToBottom={() => setReached((count) => count + 1)}
>
  {stockRows.map((row) => (
    <div key={row.name}>{row.name} — {row.detail}</div>
  ))}
</Scrollable>
<code>onScrolledToBottom calls: {reached}</code>`}
        >
          <ScrollableBottomDemo />
        </Example>

        <Example
          label="Automatic tabIndex"
          layout="plain"
          code={`const [overflowing, setOverflowing] = React.useState(false);
const innerRef = React.useRef<HTMLDivElement>(null);
const [tabIndex, setTabIndex] = React.useState("undefined");
React.useEffect(() => {
  setTabIndex(innerRef.current?.getAttribute("tabindex") ?? "undefined");
}, [overflowing]);
<Scrollable ref={innerRef} maxHeight="132px" shadow>
  <StockRows rows={overflowing ? stockRows : stockRows.slice(0, 2)} />
</Scrollable>
<code>inner tabindex: {tabIndex}</code>`}
        >
          <ScrollableTabIndexDemo />
        </Example>

        <PropsTable rows={scrollableProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Link, UnstyledLink, Portal, Collapsible and Scrollable primitives with controlled state and overflow handling.",
  components,
};
