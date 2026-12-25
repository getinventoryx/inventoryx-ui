import * as React from "react";
import {
  AlertCircleIcon,
  Badge,
  Banner,
  Button,
  CalloutCard,
  CheckCircleIcon,
  ContextualSaveBar,
  EmptyState,
  ExceptionList,
  Indicator,
  Loading,
  PackageIcon,
  PlusIcon,
  ProgressBar,
  SkeletonBodyText,
  SkeletonDisplayText,
  SkeletonPage,
  SkeletonTabs,
  Spinner,
  Toast,
  ToastStack,
  WarningIcon,
  type BadgeTone,
  type IndicatorTone,
  type ToastPlacement,
  type ToastTone,
} from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

/* -------------------------------------------------------------------------- */
/*  Page metadata                                                             */
/* -------------------------------------------------------------------------- */

const components: ComponentMeta[] = [
  { id: "banner", name: "Banner" },
  { id: "badge", name: "Badge" },
  { id: "toast", name: "Toast" },
  { id: "spinner", name: "Spinner" },
  { id: "skeleton", name: "Skeleton" },
  { id: "skeleton-tabs", name: "SkeletonTabs" },
  { id: "progress-bar", name: "ProgressBar" },
  { id: "loading", name: "Loading" },
  { id: "callout-card", name: "CalloutCard" },
  { id: "empty-state", name: "EmptyState" },
  { id: "indicator", name: "Indicator" },
  { id: "exception-list", name: "ExceptionList" },
  { id: "contextual-save-bar", name: "ContextualSaveBar" },
];

/* -------------------------------------------------------------------------- */
/*  Shared demo styles                                                        */
/* -------------------------------------------------------------------------- */

const selectStyle: React.CSSProperties = {
  height: 32,
  padding: "0 8px",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  background: "var(--color-surface)",
  color: "var(--color-text-strong)",
  fontSize: "0.84rem",
};

const smallNoteStyle: React.CSSProperties = {
  fontSize: "0.82rem",
  lineHeight: 1.5,
  color: "var(--color-text-subtle)",
};

const indicatorLabelStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  fontSize: "0.82rem",
  color: "var(--color-text-subtle)",
};

/* -------------------------------------------------------------------------- */
/*  Props tables                                                              */
/* -------------------------------------------------------------------------- */

const bannerProps: PropRow[] = [
  { name: "tone", type: '"info" | "success" | "warning" | "critical" | "danger"', default: '"info"', description: "Semantic colour and default icon." },
  { name: "appearance", type: '"tinted" | "accent" | "outline" | "solid"', default: '"accent"', description: "Visual treatment of the banner." },
  { name: "title", type: "ReactNode", description: "Bold heading above the description." },
  { name: "children", type: "ReactNode", description: "Description text under the title." },
  { name: "action", type: "ReactNode | BannerAction", description: "Main action, typically a slim Button." },
  { name: "secondaryAction", type: "ReactNode | BannerAction", description: "Secondary action rendered before action." },
  { name: "dismissible", type: "boolean", default: "false", description: "Shows a dismiss button that hides the banner." },
  { name: "onDismiss", type: "() => void", description: "Called when the dismiss button is clicked." },
];

const badgeProps: PropRow[] = [
  { name: "tone", type: "BadgeTone", default: '"default"', description: "Semantic, emphasis or inventory-status tone." },
  { name: "size", type: '"small" | "medium" | "large"', default: '"medium"', description: "Padding and font size." },
  { name: "icon", type: "ReactNode", description: "Decorative glyph before the label." },
  { name: "children", type: "ReactNode", description: "Badge label." },
];

const toastProps: PropRow[] = [
  { name: "tone", type: '"success" | "critical" | "info" | "warning"', default: '"info"', description: "Icon and accent colour." },
  { name: "content", type: "ReactNode", description: "Required. Message body." },
  { name: "action", type: "ReactNode", description: "Optional action before the dismiss button." },
  { name: "onDismiss", type: "() => void", description: "Shows the dismiss button and enables auto-dismiss." },
  { name: "duration", type: "number", default: "5000", description: "Milliseconds before auto-dismiss; 0 disables it." },
];

const toastStackProps: PropRow[] = [
  { name: "placement", type: '"bottom-left" | "bottom-center" | "bottom-right" | "top-center"', default: '"bottom-left"', description: "Fixed viewport position." },
  { name: "children", type: "ReactNode", description: "The Toast elements currently queued." },
];

const spinnerProps: PropRow[] = [
  { name: "size", type: '"small" | "large"', default: '"small"', description: "A 1.25rem or 2rem ring." },
  { name: "accessibilityLabel", type: "string", description: 'Sets aria-label; defaults to a hidden "Loading".' },
  { name: "announce", type: "boolean", default: "true", description: "When false the spinner is aria-hidden and has no role." },
];

const skeletonProps: PropRow[] = [
  { name: "lines", type: "number", default: "3", description: "SkeletonBodyText bars; at least 1." },
  { name: "size", type: '"small" | "medium" | "large" | "extra-large"', default: '"medium"', description: "SkeletonDisplayText bar size." },
  { name: "showTitle", type: "boolean", default: "true", description: "SkeletonPage title bar visibility." },
];

const skeletonTabsProps: PropRow[] = [
  { name: "count", type: "number", default: "4", description: "Number of tab placeholders; at least 1." },
  { name: "fitted", type: "boolean", default: "false", description: "Share the row equally instead of sizing to each bar." },
];

const progressBarProps: PropRow[] = [
  { name: "progress", type: "number", description: "0–100, clamped. Omit for an indeterminate bar." },
  { name: "size", type: '"micro" | "small" | "medium" | "large"', default: '"medium"', description: "Track height." },
  { name: "tone", type: '"primary" | "solid" | "success" | "critical" | "danger"', default: '"primary"', description: "Fill colour." },
  { name: "track", type: '"default" | "primary"', default: '"default"', description: "Unfilled track colour." },
  { name: "animated", type: "boolean", default: "false", description: "Adds a shimmer sweep over a determinate fill." },
  { name: "accessibilityLabel", type: "string", default: '"Progress"', description: "Sets aria-label when no aria-label is supplied." },
];

const loadingProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Visible heading under the spinner." },
  { name: "accessibilityLabel", type: "string", description: "Sets aria-label and overrides the title as accessible name." },
  { name: "children", type: "ReactNode", description: "Supporting content below the title." },
];

const calloutCardProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Required. Section heading." },
  { name: "children", type: "ReactNode", description: "Body copy under the title." },
  { name: "illustration", type: "ReactNode", description: "Decorative node rendered after the content." },
  { name: "primaryAction", type: "ReactNode", description: "First action in the button row." },
  { name: "secondaryAction", type: "ReactNode", description: "Second action." },
  { name: "headingAs", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h3"', description: "Heading element for the title." },
];

const emptyStateProps: PropRow[] = [
  { name: "title", type: "ReactNode", description: "Heading text; omit to render no heading." },
  { name: "headingAs", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h2"', description: "Heading element for the title." },
  { name: "children", type: "ReactNode", description: "Supporting explanation." },
  { name: "action", type: "ReactNode", description: "Primary call to action." },
];

const indicatorProps: PropRow[] = [
  { name: "tone", type: '"default" | "success" | "warning" | "critical" | "danger" | "info"', default: '"default"', description: "Dot colour." },
  { name: "size", type: '"small" | "medium"', default: '"small"', description: "0.375rem or 0.5rem dot." },
  { name: "pulse", type: "boolean", default: "false", description: "Adds an expanding fade ring." },
  { name: "accessibilityLabel", type: "string", description: 'Gives the dot role="img" and an aria-label.' },
];

const exceptionListProps: PropRow[] = [
  { name: "items", type: "string[]", description: "Required. Each entry becomes one list item." },
  { name: "tone", type: '"default" | "warning" | "critical"', default: '"default"', description: "Icon and colour applied to every item." },
];

const contextualSaveBarProps: PropRow[] = [
  { name: "open", type: "boolean", description: "Required. Shows the bar when true." },
  { name: "message", type: "ReactNode", default: '"Unsaved changes"', description: "Text in the polite status region." },
  { name: "saveAction", type: "ContextualSaveBarAction", description: "Required. Renders the primary save Button." },
  { name: "discardAction", type: "ContextualSaveBarAction", description: "Required. Renders the discard Button before save." },
  { name: "contextControl", type: "ReactNode", description: "Leading slot before the message." },
];

/* -------------------------------------------------------------------------- */
/*  Banner demo                                                               */
/* -------------------------------------------------------------------------- */

function BannerActionsDemo() {
  const [shown, setShown] = React.useState(true);
  const [round, setRound] = React.useState(0);
  const [note, setNote] = React.useState("No interaction yet.");

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      {shown ? (
        <Banner
          key={round}
          tone="info"
          title="New stocktake template"
          action={{ content: "Use template", onAction: () => setNote("Primary action fired: Use template") }}
          secondaryAction={<Button variant="tertiary" size="slim" url="#/feedback">Learn more</Button>}
          dismissible
          onDismiss={() => {
            setShown(false);
            setNote("onDismiss fired. The Banner hid itself and returned null.");
          }}
        >
          Counts for the Lisbon warehouse open on Monday.
        </Banner>
      ) : (
        <p style={smallNoteStyle}>
          The banner returned <code>null</code> after dismissal. Remount it with a new{" "}
          <code>key</code> to show it again.
        </p>
      )}
      <div className="sc-row" style={{ gap: 8 }}>
        <Button
          variant="secondary"
          size="slim"
          disabled={shown}
          onClick={() => {
            setRound((value) => value + 1);
            setShown(true);
            setNote("Banner remounted.");
          }}
        >
          Show banner again
        </Button>
        <span role="status" style={smallNoteStyle}>{note}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Badge data                                                                */
/* -------------------------------------------------------------------------- */

const badgeTones: BadgeTone[] = [
  "default", "info", "success", "warning", "critical", "attention", "new", "magic",
  "primary", "primary-strong", "primary-solid", "danger", "danger-strong",
  "read-only", "enabled", "info-strong", "success-strong", "warning-strong",
  "critical-strong", "attention-strong", "new-strong",
  "status-new", "status-new-strong", "status-dead", "status-dead-strong",
  "status-stuck", "status-stuck-strong", "status-slowing", "status-slowing-strong",
  "status-moving", "status-moving-strong", "status-fast-moving", "status-fast-moving-strong",
  "status-zero-stock", "status-zero-stock-strong", "status-oversold", "status-oversold-strong",
];

const badgeTonesSnippet = `const tones: BadgeTone[] = [
${badgeTones.map((tone) => `  "${tone}",`).join("\n")}
];

{tones.map((tone) => <Badge key={tone} tone={tone}>{tone}</Badge>)}`;

/* -------------------------------------------------------------------------- */
/*  Toast demo                                                                */
/* -------------------------------------------------------------------------- */

const toastCopy: Record<ToastTone, string> = {
  success: "Purchase order #2041 marked as received.",
  info: "Stock levels are syncing from the Lisbon warehouse.",
  warning: "Trail backpack is below its reorder point.",
  critical: "Sync failed for 3 locations. Retry from Settings.",
};

type QueuedToast = {
  id: number;
  tone: ToastTone;
  content: string;
  withAction: boolean;
};

function ToastDemo() {
  const [toasts, setToasts] = React.useState<QueuedToast[]>([]);
  const [placement, setPlacement] = React.useState<ToastPlacement>("bottom-right");
  const [note, setNote] = React.useState("No toast queued yet.");
  const nextId = React.useRef(1);

  const remove = (id: number) => setToasts((current) => current.filter((toast) => toast.id !== id));

  const push = (tone: ToastTone, withAction = false) => {
    const id = nextId.current++;
    const toast: QueuedToast = { id, tone, content: toastCopy[tone], withAction };
    setNote(withAction ? "Queued a success toast with an Undo action." : `Queued a ${tone} toast.`);
    setToasts((current) => [...current.slice(-1), toast]);
  };

  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div className="sc-row" style={{ gap: 8 }}>
        <Button variant="secondary" size="slim" onClick={() => push("success")}>Success</Button>
        <Button variant="secondary" size="slim" onClick={() => push("info")}>Info</Button>
        <Button variant="secondary" size="slim" onClick={() => push("warning")}>Warning</Button>
        <Button variant="secondary" size="slim" onClick={() => push("critical")}>Critical</Button>
        <Button variant="secondary" size="slim" onClick={() => push("success", true)}>With action</Button>
      </div>
      <div className="sc-row" style={{ gap: 12 }}>
        <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
          <span>Placement</span>
          <select value={placement} onChange={(e) => setPlacement(e.target.value as ToastPlacement)} style={selectStyle}>
            <option value="bottom-left">bottom-left</option>
            <option value="bottom-center">bottom-center</option>
            <option value="bottom-right">bottom-right</option>
            <option value="top-center">top-center</option>
          </select>
        </label>
        <Button variant="tertiary" size="slim" onClick={() => setToasts([])} disabled={toasts.length === 0}>
          Clear all
        </Button>
        <span role="status" style={smallNoteStyle}>{note}</span>
      </div>
      <ToastStack placement={placement}>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            tone={toast.tone}
            content={toast.content}
            duration={4500}
            onDismiss={() => remove(toast.id)}
            action={
              toast.withAction ? (
                <Button variant="tertiary" size="slim" onClick={() => { remove(toast.id); setNote("Undo clicked. The toast was removed."); }}>
                  Undo
                </Button>
              ) : undefined
            }
          />
        ))}
      </ToastStack>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Skeleton demos                                                            */
/* -------------------------------------------------------------------------- */

function SkeletonPageDemo() {
  const [showTitle, setShowTitle] = React.useState(true);

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
        <input type="checkbox" checked={showTitle} onChange={(e) => setShowTitle(e.target.checked)} />
        showTitle
      </label>
      <SkeletonPage showTitle={showTitle}>
        <SkeletonTabs count={3} fitted />
        <SkeletonBodyText lines={4} />
      </SkeletonPage>
    </div>
  );
}

function SkeletonTabsDemo() {
  const [count, setCount] = React.useState(4);
  const [fitted, setFitted] = React.useState(false);

  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div className="sc-row" style={{ gap: 16 }}>
        <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
          <span>count</span>
          <select value={count} onChange={(e) => setCount(Number(e.target.value))} style={selectStyle}>
            {[1, 2, 3, 4, 5, 6].map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
        <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
          <input type="checkbox" checked={fitted} onChange={(e) => setFitted(e.target.checked)} />
          fitted
        </label>
      </div>
      <SkeletonTabs count={count} fitted={fitted} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ProgressBar demo                                                          */
/* -------------------------------------------------------------------------- */

function ProgressDemo() {
  const [value, setValue] = React.useState(64);

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <ProgressBar progress={value} accessibilityLabel="Stocktake progress" />
      <label className="sc-row" style={{ gap: 10, fontSize: "0.84rem" }}>
        <span>progress</span>
        <input
          type="range" min={0} max={100} step={1} value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          style={{ flex: "1 1 180px", accentColor: "var(--color-primary-strong)" }}
        />
        <span style={{ fontFamily: "var(--font-mono)", minWidth: "4ch", textAlign: "end" }}>{value}%</span>
      </label>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Loading demo                                                              */
/* -------------------------------------------------------------------------- */

function LoadingDemo() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const start = () => {
    if (timer.current) clearTimeout(timer.current);
    setStatus("loading");
    timer.current = setTimeout(() => setStatus("done"), 2200);
  };

  if (status === "loading") {
    return (
      <Loading title="Loading inventory levels">
        <p>Fetching stock levels for 4 locations and 1,240 products.</p>
      </Loading>
    );
  }

  return (
    <div className="sc-row" style={{ gap: 12 }}>
      <Button onClick={start}>Load inventory</Button>
      <span role="status" style={smallNoteStyle}>{status === "done" ? "Loaded 1,240 products." : "Press the button to load inventory."}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CalloutCard demo                                                          */
/* -------------------------------------------------------------------------- */

function PackageIllustration() {
  return (
    <svg viewBox="0 0 96 96" width="96" height="96" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M48 12 82 30 48 48 14 30Z" />
      <path d="M14 30v34l34 18 34-18V30" />
      <path d="M48 48v34" />
      <path d="m66 21-18 9" />
    </svg>
  );
}

function AlertsCallout() {
  const [enabled, setEnabled] = React.useState(false);

  return (
    <CalloutCard
      title={enabled ? "Low-stock alerts are on" : "Turn on low-stock alerts"}
      illustration={<PackageIllustration />}
      primaryAction={
        enabled ? (
          <Button variant="secondary" onClick={() => setEnabled(false)}>Turn off alerts</Button>
        ) : (
          <Button onClick={() => setEnabled(true)}>Enable alerts</Button>
        )
      }
      secondaryAction={
        enabled ? undefined : (
          <Button variant="tertiary" url="https://example.com" external>Read the guide</Button>
        )
      }
    >
      <p>
        {enabled
          ? "We will email purchasing@example.com when any variant drops below its reorder point."
          : "Get one email per day when any variant is at or below its reorder point."}
      </p>
    </CalloutCard>
  );
}

/* -------------------------------------------------------------------------- */
/*  EmptyState demo                                                           */
/* -------------------------------------------------------------------------- */

function OrdersEmptyState() {
  const [clicked, setClicked] = React.useState(false);

  return (
    <EmptyState
      title="No purchase orders yet"
      action={
        <Button leadingIcon={<PlusIcon />} onClick={() => setClicked(true)}>
          Create purchase order
        </Button>
      }
    >
      <p>Purchase orders track incoming stock from suppliers to your warehouses.</p>
      {clicked ? (
        <p role="status">The action fired. Wire it to your create-order flow.</p>
      ) : null}
    </EmptyState>
  );
}

/* -------------------------------------------------------------------------- */
/*  Indicator data and demo                                                   */
/* -------------------------------------------------------------------------- */

const indicatorTones: IndicatorTone[] = ["default", "info", "success", "warning", "critical", "danger"];

function LiveSyncIndicator() {
  const [live, setLive] = React.useState(true);

  return (
    <div className="sc-row" style={{ gap: 12 }}>
      <span className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
        <Indicator
          tone={live ? "success" : "default"}
          pulse={live}
          accessibilityLabel={live ? "Live sync: on" : "Live sync: paused"}
        />
        {live ? "Live sync is on" : "Live sync is paused"}
      </span>
      <Button variant="secondary" size="slim" onClick={() => setLive((value) => !value)}>
        {live ? "Pause" : "Resume"}
      </Button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ContextualSaveBar demo                                                    */
/* -------------------------------------------------------------------------- */

function SaveBarDemo() {
  const [open, setOpen] = React.useState(false);
  const [fullWidth, setFullWidth] = React.useState(false);
  const [note, setNote] = React.useState("No unsaved changes.");

  const close = (result: string) => {
    setOpen(false);
    setNote(result);
  };

  return (
    <div className="sc-stack" style={{ gap: 12 }}>
      <ContextualSaveBar
        open={open}
        fullWidth={fullWidth}
        message="Unsaved changes to Trail backpack"
        contextControl={<Badge tone="info">Product</Badge>}
        saveAction={{ content: "Save product", onAction: () => close("Saved: Trail backpack") }}
        discardAction={{ content: "Discard", onAction: () => close("Discarded unsaved changes") }}
      />
      <div
        className="sc-panel sc-panel--tint"
        style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}
      >
        <div>
          <p style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--color-text-strong)" }}>Trail backpack</p>
          <p style={smallNoteStyle}>12 variants at 4 locations</p>
        </div>
        <Button variant="secondary" size="slim" onClick={() => setOpen(true)} disabled={open}>
          {open ? "Editing" : "Edit product"}
        </Button>
      </div>
      <div className="sc-row" style={{ gap: 12 }}>
        <label className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
          <input type="checkbox" checked={fullWidth} onChange={(e) => setFullWidth(e.target.checked)} />
          fullWidth
        </label>
        <span role="status" style={smallNoteStyle}>{note}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function FeedbackPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Feedback & status"
        lead="Banners, toasts, badges, skeletons and progress bars report system status and guide the next action."
      />

      <ComponentCard
        id="banner"
        name="Banner"
        summary="A persistent message attached to a page, with tones, appearances, optional actions and a dismiss button."
      >
        <Example
          label="Tones"
          layout="stack"
          code={`<Banner tone="info" title="Sync scheduled">Stock levels refresh at 02:00.</Banner>
<Banner tone="success" title="Order fulfilled">Order #1048 was fulfilled.</Banner>
<Banner tone="warning" title="Low stock">Trail backpack is down to 4 units.</Banner>
<Banner tone="critical" title="Payment failed">Update the payment method.</Banner>
<Banner tone="danger" title="Storefront unavailable">Checkout is failing.</Banner>`}
        >
          <Banner tone="info" title="Sync scheduled">
            Stock levels will refresh from all four locations at 02:00.
          </Banner>
          <Banner tone="success" title="Order fulfilled">
            Order #1048 was marked as fulfilled and the customer was notified.
          </Banner>
          <Banner tone="warning" title="Low stock">
            Trail backpack is down to 4 units at the Lisbon warehouse.
          </Banner>
          <Banner tone="critical" title="Payment failed">
            The last charge was declined. Update the payment method to keep the plan active.
          </Banner>
          <Banner tone="danger" title="Storefront unavailable">
            Checkout has been failing for 12 minutes. The status page has been updated.
          </Banner>
        </Example>

        <Example
          label="Actions and dismissal"
          layout="stack"
          code={`function StocktakeBanner() {
  const [shown, setShown] = React.useState(true);
  const [round, setRound] = React.useState(0);
  return shown ? (
    <Banner
      key={round}
      tone="info"
      title="New stocktake template"
      action={{ content: "Use template", onAction: useTemplate }}
      secondaryAction={<Button variant="tertiary" size="slim" url="#/feedback">Learn more</Button>}
      dismissible
      onDismiss={() => setShown(false)}
    >
      Counts for the Lisbon warehouse open on Monday.
    </Banner>
  ) : (
    <Button variant="secondary" size="slim" onClick={() => { setRound((v) => v + 1); setShown(true); }}>
      Show banner again
    </Button>
  );
}`}
        >
          <BannerActionsDemo />
        </Example>

        <PropsTable rows={bannerProps} />
      </ComponentCard>

      <ComponentCard
        id="badge"
        name="Badge"
        summary="A compact, non-interactive label for status, counts and emphasis across many tones and sizes."
      >
        <Example label="Tones" layout="wrap" code={badgeTonesSnippet}>
          {badgeTones.map((tone) => (
            <Badge key={tone} tone={tone}>{tone}</Badge>
          ))}
        </Example>

        <Example
          label="Sizes and icons"
          layout="wrap"
          code={`<Badge size="small" tone="success">Small</Badge>
<Badge size="medium" tone="success">Medium</Badge>
<Badge size="large" tone="success">Large</Badge>
<Badge tone="success" icon={<CheckCircleIcon />}>In stock</Badge>
<Badge tone="warning" icon={<WarningIcon />}>Low stock</Badge>
<Badge tone="critical" icon={<AlertCircleIcon />}>Oversold</Badge>
<Badge tone="info" icon={<PackageIcon />}>In transit</Badge>`}
        >
          <Badge size="small" tone="success">Small</Badge>
          <Badge size="medium" tone="success">Medium</Badge>
          <Badge size="large" tone="success">Large</Badge>
          <Badge tone="success" icon={<CheckCircleIcon />}>In stock</Badge>
          <Badge tone="warning" icon={<WarningIcon />}>Low stock</Badge>
          <Badge tone="critical" icon={<AlertCircleIcon />}>Oversold</Badge>
          <Badge tone="info" icon={<PackageIcon />}>In transit</Badge>
        </Example>

        <PropsTable rows={badgeProps} />
      </ComponentCard>

      <ComponentCard
        id="toast"
        name="Toast"
        summary="A transient notification for an action's outcome, pinned to a viewport corner by ToastStack."
      >
        <Example
          label="Queueing toasts"
          layout="stack"
          code={`const toastCopy: Record<ToastTone, string> = {
  success: "Purchase order #2041 marked as received.",
  info: "Stock levels are syncing from the Lisbon warehouse.",
  warning: "Trail backpack is below its reorder point.",
  critical: "Sync failed for 3 locations. Retry from Settings.",
};

function ToastDemo() {
  const [toasts, setToasts] = React.useState<{ id: number; tone: ToastTone; withAction?: boolean }[]>([]);
  const [placement, setPlacement] = React.useState<ToastPlacement>("bottom-right");
  const nextId = React.useRef(1);
  const remove = (id: number) => setToasts((c) => c.filter((t) => t.id !== id));
  const push = (tone: ToastTone, withAction = false) => {
    const id = nextId.current++;
    setToasts((c) => [...c.slice(-1), { id, tone, withAction }]);
  };

  return (
    <>
      <Button variant="secondary" size="slim" onClick={() => push("success")}>Success</Button>
      <Button variant="secondary" size="slim" onClick={() => push("warning")}>Warning</Button>
      <Button variant="secondary" size="slim" onClick={() => push("success", true)}>With action</Button>
      <select
        value={placement}
        onChange={(event) => setPlacement(event.target.value as ToastPlacement)}
      >
        <option value="bottom-right">bottom-right</option>
        <option value="top-center">top-center</option>
      </select>
      <ToastStack placement={placement}>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            tone={toast.tone}
            content={toastCopy[toast.tone]}
            duration={4500}
            onDismiss={() => remove(toast.id)}
            action={
              toast.withAction ? (
                <Button variant="tertiary" size="slim" onClick={() => remove(toast.id)}>
                  Undo
                </Button>
              ) : undefined
            }
          />
        ))}
      </ToastStack>
    </>
  );
}`}
        >
          <ToastDemo />
        </Example>

        <PropsTable rows={toastProps} title="Toast props" />
        <PropsTable rows={toastStackProps} title="ToastStack props" />
      </ComponentCard>

      <ComponentCard
        id="spinner"
        name="Spinner"
        summary="A small or large loading ring, announced as a status region unless made decorative."
      >
        <Example label="Sizes" layout="wrap" code={`<Spinner />\n<Spinner size="large" />`}>
          <Spinner />
          <Spinner size="large" />
        </Example>

        <Example
          label="Labels and announcement"
          layout="stack"
          code={`<Spinner accessibilityLabel="Loading purchase orders" />
<Spinner announce={false} />`}
        >
          <div className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
            <Spinner accessibilityLabel="Loading purchase orders" />
            <span>Loading purchase orders</span>
          </div>
          <div className="sc-row" style={{ gap: 8, fontSize: "0.84rem" }}>
            <Spinner announce={false} />
            <span>Decorative: hidden from assistive technology</span>
          </div>
        </Example>

        <PropsTable rows={spinnerProps} />
      </ComponentCard>

      <ComponentCard
        id="skeleton"
        name="Skeleton"
        summary="Placeholder blocks shown while content loads, hidden from assistive technology."
      >
        <Example
          label="Text placeholders"
          layout="stack"
          code={`<SkeletonDisplayText size="extra-large" />
<SkeletonDisplayText size="large" />
<SkeletonDisplayText size="medium" />
<SkeletonDisplayText size="small" />
<SkeletonBodyText lines={3} />`}
        >
          <SkeletonDisplayText size="extra-large" />
          <SkeletonDisplayText size="large" />
          <SkeletonDisplayText size="medium" />
          <SkeletonDisplayText size="small" />
          <SkeletonBodyText lines={3} />
        </Example>

        <Example
          label="Page with title toggle"
          layout="stack"
          code={`function PageSkeleton() {
  const [showTitle, setShowTitle] = React.useState(true);
  return (
    <>
      <input type="checkbox" checked={showTitle} onChange={(e) => setShowTitle(e.target.checked)} />
      <SkeletonPage showTitle={showTitle}>
        <SkeletonTabs count={3} fitted />
        <SkeletonBodyText lines={4} />
      </SkeletonPage>
    </>
  );
}`}
        >
          <SkeletonPageDemo />
        </Example>

        <PropsTable rows={skeletonProps} />
      </ComponentCard>

      <ComponentCard
        id="skeleton-tabs"
        name="SkeletonTabs"
        summary="A row of tab placeholders for a tabbed panel that is still loading."
      >
        <Example
          label="Count and fitted"
          layout="stack"
          code={`function TabsSkeleton() {
  const [count, setCount] = React.useState(4);
  const [fitted, setFitted] = React.useState(false);
  return (
    <>
      <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
        {[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>{value}</option>)}
      </select>
      <input type="checkbox" checked={fitted} onChange={(e) => setFitted(e.target.checked)} />
      <SkeletonTabs count={count} fitted={fitted} />
    </>
  );
}`}
        >
          <SkeletonTabsDemo />
        </Example>

        <PropsTable rows={skeletonTabsProps} />
      </ComponentCard>

      <ComponentCard
        id="progress-bar"
        name="ProgressBar"
        summary="A determinate or indeterminate progress indicator with sizes, tones and an optional shimmer."
      >
        <Example
          label="Determinate with a slider"
          layout="stack"
          code={`function StocktakeProgress() {
  const [value, setValue] = React.useState(64);
  return (
    <>
      <ProgressBar progress={value} accessibilityLabel="Stocktake progress" />
      <input type="range" min={0} max={100} value={value} onChange={(e) => setValue(Number(e.target.value))} />
    </>
  );
}`}
        >
          <ProgressDemo />
        </Example>

        <Example
          label="Animated and indeterminate"
          layout="stack"
          code={`<ProgressBar progress={45} animated accessibilityLabel="Uploading files" />
<ProgressBar accessibilityLabel="Preparing export" />`}
        >
          <ProgressBar progress={45} animated accessibilityLabel="Uploading files" />
          <ProgressBar accessibilityLabel="Preparing export" />
        </Example>

        <PropsTable rows={progressBarProps} />
      </ComponentCard>

      <ComponentCard
        id="loading"
        name="Loading"
        summary="A full loading state with a spinner, title and a single polite status region."
      >
        <Example
          label="Title and supporting text"
          layout="stack"
          code={`<Loading title="Loading inventory">
  <p>Fetching stock levels for 4 locations and 1,240 products.</p>
</Loading>`}
        >
          <Loading title="Loading inventory">
            <p>Fetching stock levels for 4 locations and 1,240 products.</p>
          </Loading>
        </Example>

        <Example
          label="Mounting while work runs"
          layout="stack"
          code={`function LoadInventory() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done">("idle");
  const start = () => {
    setStatus("loading");
    window.setTimeout(() => setStatus("done"), 2200);
  };
  if (status === "loading") {
    return (
      <Loading title="Loading inventory levels">
        <p>Fetching stock levels for 4 locations and 1,240 products.</p>
      </Loading>
    );
  }
  return <Button onClick={start}>Load inventory</Button>;
}`}
        >
          <LoadingDemo />
        </Example>

        <PropsTable rows={loadingProps} />
      </ComponentCard>

      <ComponentCard
        id="callout-card"
        name="CalloutCard"
        summary="A bordered card pairing a title and body with up to two actions and an illustration."
      >
        <Example
          label="Title, actions and illustration"
          layout="stack"
          code={`function AlertsCallout() {
  const [enabled, setEnabled] = React.useState(false);
  return (
    <CalloutCard
      title={enabled ? "Low-stock alerts are on" : "Turn on low-stock alerts"}
      illustration={<PackageIllustration />}
      primaryAction={
        enabled ? (
          <Button variant="secondary" onClick={() => setEnabled(false)}>Turn off alerts</Button>
        ) : (
          <Button onClick={() => setEnabled(true)}>Enable alerts</Button>
        )
      }
      secondaryAction={
        enabled ? undefined : (
          <Button variant="tertiary" url="https://example.com" external>Read the guide</Button>
        )
      }
    >
      <p>Get one email per day when any variant is at or below its reorder point.</p>
    </CalloutCard>
  );
}`}
        >
          <AlertsCallout />
        </Example>

        <PropsTable rows={calloutCardProps} />
      </ComponentCard>

      <ComponentCard
        id="empty-state"
        name="EmptyState"
        summary="A centred placeholder for empty lists or pages, with an optional heading, explanation and action."
      >
        <Example
          label="Title, explanation and action"
          layout="stack"
          code={`function OrdersEmptyState() {
  const [clicked, setClicked] = React.useState(false);
  return (
    <EmptyState
      title="No purchase orders yet"
      action={
        <Button leadingIcon={<PlusIcon />} onClick={() => setClicked(true)}>
          Create purchase order
        </Button>
      }
    >
      <p>Purchase orders track incoming stock from suppliers to your warehouses.</p>
      {clicked ? <p role="status">The action fired.</p> : null}
    </EmptyState>
  );
}`}
        >
          <OrdersEmptyState />
        </Example>

        <PropsTable rows={emptyStateProps} />
      </ComponentCard>

      <ComponentCard
        id="indicator"
        name="Indicator"
        summary="A small coloured status dot, decorative by default and labelled when given a label."
      >
        <Example
          label="Tones"
          layout="wrap"
          code={`const tones = ["default", "info", "success", "warning", "critical", "danger"] as const;
{tones.map((tone) => <Indicator key={tone} tone={tone} size="medium" />)}`}
        >
          {indicatorTones.map((tone) => (
            <span key={tone} style={indicatorLabelStyle}>
              <Indicator tone={tone} size="medium" />
              {tone}
            </span>
          ))}
        </Example>

        <Example
          label="Pulse and a label"
          layout="stack"
          code={`function LiveSyncIndicator() {
  const [live, setLive] = React.useState(true);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Indicator
        tone={live ? "success" : "default"}
        pulse={live}
        accessibilityLabel={live ? "Live sync: on" : "Live sync: paused"}
      />
      {live ? "Live sync is on" : "Live sync is paused"}
      <Button variant="secondary" size="slim" onClick={() => setLive((value) => !value)}>
        {live ? "Pause" : "Resume"}
      </Button>
    </div>
  );
}`}
        >
          <LiveSyncIndicator />
        </Example>

        <PropsTable rows={indicatorProps} />
      </ComponentCard>

      <ComponentCard
        id="exception-list"
        name="ExceptionList"
        summary="A short list of passed checks or exceptions in a single tone."
      >
        <Example
          label="Tones"
          layout="stack"
          code={`<ExceptionList items={["All 12 variants have a SKU", "Stock levels are tracked at 4 locations", "Reorder points are set"]} />
<ExceptionList
  tone="warning"
  items={["3 variants are below their reorder point", "Trail backpack has no supplier assigned"]}
/>
<ExceptionList
  tone="critical"
  items={["Payment method was declined", "Storefront sync has been paused for 6 hours"]}
/>`}
        >
          <ExceptionList
            items={["All 12 variants have a SKU", "Stock levels are tracked at 4 locations", "Reorder points are set"]}
          />
          <ExceptionList tone="warning" items={["3 variants are below their reorder point", "Trail backpack has no supplier assigned"]} />
          <ExceptionList tone="critical" items={["Payment method was declined", "Storefront sync has been paused for 6 hours"]} />
        </Example>

        <PropsTable rows={exceptionListProps} />
      </ComponentCard>

      <ComponentCard
        id="contextual-save-bar"
        name="ContextualSaveBar"
        summary="A sticky bar shown while a form has unsaved changes, offering Save and Discard."
      >
        <Example
          label="Editing a product"
          layout="stack"
          code={`function ProductSaveBar() {
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState("No unsaved changes.");
  const close = (result: string) => {
    setOpen(false);
    setNote(result);
  };
  return (
    <>
      <ContextualSaveBar
        open={open}
        message="Unsaved changes to Trail backpack"
        contextControl={<Badge tone="info">Product</Badge>}
        saveAction={{ content: "Save product", onAction: () => close("Saved") }}
        discardAction={{ content: "Discard", onAction: () => close("Discarded") }}
      />
      <Button variant="secondary" size="slim" onClick={() => setOpen(true)} disabled={open}>
        {open ? "Editing" : "Edit product"}
      </Button>
      <p role="status">{note}</p>
    </>
  );
}`}
        >
          <SaveBarDemo />
        </Example>

        <PropsTable rows={contextualSaveBarProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Banner, Badge, Toast, Spinner, Skeleton, SkeletonTabs, ProgressBar, Loading, CalloutCard, EmptyState, Indicator, ExceptionList and ContextualSaveBar.",
  components,
};
