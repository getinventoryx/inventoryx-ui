import { Button, Heading, KeyboardKey, Text, Truncate, VisuallyHidden } from "inventoryx-ui";
import type { TextTone } from "inventoryx-ui";
import { ComponentCard, DocSection, Example, PageHeader, PropsTable, type ComponentMeta, type PropRow } from "../lib/kit";
import { resolveToken, typeScale } from "../lib/tokens";

const components: ComponentMeta[] = [
  { id: "text", name: "Text" },
  { id: "heading", name: "Heading" },
  { id: "visually-hidden", name: "VisuallyHidden" },
  { id: "truncate", name: "Truncate" },
  { id: "keyboard-key", name: "KeyboardKey" },
];

const toneSamples: [TextTone, string][] = [
  ["default", "Default text"],
  ["subdued", "Subdued supporting copy"],
  ["strong", "Strong emphasis"],
  ["success", "Success message"],
  ["warning", "Warning message"],
  ["critical", "Critical message"],
  ["info", "Informational message"],
  ["caution", "Caution message"],
  ["magic", "Magic message"],
];

const toneSnippet = `${toneSamples
  .map(([tone, text]) => `<Text variant="bodyMd" tone="${tone}">${text}</Text>`)
  .join("\n")}

<div style={{ background: "var(--color-surface-inverse)", padding: 16, borderRadius: 10 }}>
  <Text variant="bodyMd" tone="inverse">Inverse text on a dark surface</Text>
</div>`;
const textProps: PropRow[] = [
  { name: "as", type: "ElementType", default: '"p"', description: "Element or component to render." },
  { name: "variant", type: '"bodySm" | "bodyMd" | "bodyLg" | "headingSm" | "headingMd" | "headingLg" | "headingXl"', description: "Type role from the type scale. Required." },
  { name: "tone", type: '"default" | "subdued" | "strong" | "success" | "warning" | "critical" | "info" | "inverse" | "caution" | "magic"', default: '"default"', description: "Foreground colour." },
  { name: "fontWeight", type: '"regular" | "medium" | "semibold" | "bold"', description: "Overrides the weight that comes with the variant." },
  { name: "alignment", type: '"start" | "center" | "end"', description: "Text alignment." },
  { name: "truncate", type: "boolean", default: "false", description: "Single-line ellipsis." },
  { name: "breakWord", type: "boolean", default: "false", description: "Breaks long words to prevent overflow." },
  { name: "numeric", type: "boolean", default: "false", description: "Tabular figures for aligned numbers." },
];

const headingProps: PropRow[] = [
  { name: "as", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h2"', description: "Heading level for the document outline." },
  { name: "variant", type: '"headingSm" | "headingMd" | "headingLg" | "headingXl" | "heading2xl"', description: "Visual size from the type scale. Required." },
  { name: "tone", type: "TextTone", default: '"default"', description: "Same tone set as Text." },
  { name: "alignment", type: '"start" | "center" | "end"', description: "Text alignment." },
];

const visuallyHiddenProps: PropRow[] = [
  { name: "as", type: "ElementType", default: '"span"', description: "Element to render." },
  { name: "focusable", type: "boolean", default: "false", description: "Becomes visible when focused — for skip links." },
];

const keyboardKeyProps: PropRow[] = [
  { name: "size", type: '"micro" | "slim"', default: '"slim"', description: "Key cap size." },
  { name: "accessibilityLabel", type: "string", description: "Overrides what assistive technology announces for symbol keys." },
];

const truncateProps: PropRow[] = [
  { name: "title", type: "string", description: "Tooltip text. Defaults to the string children." },
];

export default function TypographyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        lead="Space Grotesk at four weights, a nine-step size scale and five components that apply it consistently."
      />

      <DocSection id="families" title="Families" description="Two overridable stacks: sans for UI text, mono for keys, code and labels.">
        <div className="sc-two-col">
          <div className="sc-panel">
            <p className="sc-field-group__label">--font-sans</p>
            <p style={{ marginTop: 10, fontFamily: "var(--font-sans)", fontSize: "1.6rem", fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-tight)", lineHeight: "var(--leading-tight)", color: "var(--color-text-strong)" }}>
              Inventory at a glance
            </p>
            <p style={{ marginTop: 8, fontSize: "0.9rem", color: "var(--color-text-subtle)" }}>
              The quick brown fox jumps over 250 lazy dogs. 0123456789
            </p>
            <p style={{ marginTop: 14, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--color-text-subtle)", overflowWrap: "anywhere" }}>
              {resolveToken("--font-sans") || "—"}
            </p>
          </div>
          <div className="sc-panel">
            <p className="sc-field-group__label">--font-mono</p>
            <p style={{ marginTop: 10, fontFamily: "var(--font-mono)", fontSize: "1.15rem", fontWeight: "var(--weight-medium)", lineHeight: 1.4, color: "var(--color-text-strong)" }}>
              SKU-1042 · $18,420 · 78%
            </p>
            <p style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--color-text-subtle)" }}>
              const total = units * price;
            </p>
            <p style={{ marginTop: 14, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--color-text-subtle)", overflowWrap: "anywhere" }}>
              {resolveToken("--font-mono") || "—"}
            </p>
          </div>
        </div>
      </DocSection>

      <DocSection id="scale" title="Type scale" description="Nine steps from 0.625rem to 2.75rem, mapped through named variants.">
        <div className="sc-panel">
          {typeScale.map((item) => {
            const heading = ["--text-4xl", "--text-3xl", "--text-2xl", "--text-xl", "--text-lg"].includes(item.token);
            return (
              <div className="sc-type-row" key={item.token}>
                <div>
                  <span className="sc-type-row__token">{item.token}</span>
                  <span className="sc-type-row__meta">{item.size} · {item.label}</span>
                </div>
                <p
                  className="sc-type-row__sample"
                  style={{
                    fontSize: `var(${item.token})`,
                    fontWeight: heading ? "var(--weight-semibold)" : "var(--weight-regular)",
                    letterSpacing: heading ? "var(--tracking-tight)" : undefined,
                    lineHeight: heading ? "var(--leading-tight)" : "var(--leading-relaxed)",
                  }}
                >
                  {item.sample}
                </p>
              </div>
            );
          })}
        </div>
      </DocSection>

      <DocSection id="weights" title="Weights, leading and tracking">
        <div className="sc-table-wrap">
          <table className="sc-table">
            <thead>
              <tr><th scope="col">Token</th><th scope="col">Value</th><th scope="col">Sample</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row"><code>--weight-regular</code></th><td>400</td><td style={{ fontWeight: 400 }}>Inventory at a glance</td></tr>
              <tr><th scope="row"><code>--weight-medium</code></th><td>500</td><td style={{ fontWeight: 500 }}>Inventory at a glance</td></tr>
              <tr><th scope="row"><code>--weight-semibold</code></th><td>600</td><td style={{ fontWeight: 600 }}>Inventory at a glance</td></tr>
              <tr><th scope="row"><code>--weight-bold</code></th><td>700</td><td style={{ fontWeight: 700 }}>Inventory at a glance</td></tr>
              <tr><th scope="row"><code>--leading-tight</code></th><td>1.2</td><td style={{ lineHeight: 1.2 }}>Headings use tight leading.</td></tr>
              <tr><th scope="row"><code>--leading-normal</code></th><td>1.5</td><td style={{ lineHeight: 1.5 }}>Body copy uses normal leading.</td></tr>
              <tr><th scope="row"><code>--leading-relaxed</code></th><td>1.55</td><td style={{ lineHeight: 1.55 }}>The document default for longer paragraphs.</td></tr>
              <tr><th scope="row"><code>--tracking-tight</code></th><td>-0.01em</td><td style={{ letterSpacing: "-0.01em" }}>Headings and button labels</td></tr>
              <tr><th scope="row"><code>--tracking-wide</code></th><td>0.06em</td><td style={{ letterSpacing: "0.06em", fontSize: "0.75rem", textTransform: "uppercase" }}>Table headers and overlines</td></tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <ComponentCard id="text" name="Text" summary="Polymorphic text primitive that applies a type-scale variant and optional tone.">
        <Example
          label="Variants"
          layout="stack"
          code={`<Text variant="headingXl">Weekly clearance report</Text>
<Text variant="headingLg">Dead stock recovery</Text>
<Text variant="headingMd">Reorder suggestions</Text>
<Text variant="headingSm">Supplier lead time</Text>
<Text variant="bodyLg">Larger introductory copy for summary panels and empty states.</Text>
<Text variant="bodyMd">Default body copy used across pages, cards and forms.</Text>
<Text variant="bodySm">Compact supporting copy for hints, captions and table cells.</Text>`}
        >
          <Text variant="headingXl">Weekly clearance report</Text>
          <Text variant="headingLg">Dead stock recovery</Text>
          <Text variant="headingMd">Reorder suggestions</Text>
          <Text variant="headingSm">Supplier lead time</Text>
          <Text variant="bodyLg">Larger introductory copy for summary panels and empty states.</Text>
          <Text variant="bodyMd">Default body copy used across pages, cards and forms.</Text>
          <Text variant="bodySm">Compact supporting copy for hints, captions and table cells.</Text>
        </Example>

        <Example
          label="Tones"
          code={toneSnippet}
        >
          {toneSamples.map(([tone, text]) => (
            <Text key={tone} variant="bodyMd" tone={tone}>{text}</Text>
          ))}
          <span style={{ display: "inline-flex", padding: 16, borderRadius: 10, background: "var(--color-surface-inverse)" }}>
            <Text variant="bodyMd" tone="inverse">Inverse text on a dark surface</Text>
          </span>
        </Example>

        <PropsTable rows={textProps} note="variant is required; all other props are optional." />
      </ComponentCard>

      <ComponentCard id="heading" name="Heading" summary="Semantic heading with independent element level and display size.">
        <Example
          label="Variants"
          layout="stack"
          code={`<Heading as="h1" variant="heading2xl">heading2xl — page titles</Heading>
<Heading as="h2" variant="headingXl">headingXl — section titles</Heading>
<Heading as="h3" variant="headingLg">headingLg — card titles</Heading>
<Heading as="h4" variant="headingMd">headingMd — subsections</Heading>
<Heading as="h5" variant="headingSm">headingSm — compact labels</Heading>`}
        >
          <Heading as="h1" variant="heading2xl">heading2xl — page titles</Heading>
          <Heading as="h2" variant="headingXl">headingXl — section titles</Heading>
          <Heading as="h3" variant="headingLg">headingLg — card titles</Heading>
          <Heading as="h4" variant="headingMd">headingMd — subsections</Heading>
          <Heading as="h5" variant="headingSm">headingSm — compact labels</Heading>
        </Example>

        <Example
          label="Tones & alignment"
          code={`<Heading variant="headingLg" tone="subdued">Subdued heading</Heading>
<Heading variant="headingLg" tone="critical">Critical heading</Heading>
<Heading variant="headingLg" alignment="center">Centered heading</Heading>

<div style={{ background: "var(--color-surface-inverse)", padding: 16, borderRadius: 10 }}>
  <Heading variant="headingLg" tone="inverse">Inverse heading</Heading>
</div>`}
        >
          <Heading variant="headingLg" tone="subdued">Subdued heading</Heading>
          <Heading variant="headingLg" tone="critical">Critical heading</Heading>
          <Heading variant="headingLg" alignment="center">Centered heading</Heading>
          <span style={{ display: "inline-flex", padding: "10px 14px", borderRadius: 8, background: "var(--color-surface-inverse)" }}>
            <Heading variant="headingLg" tone="inverse">Inverse heading</Heading>
          </span>
        </Example>

        <PropsTable rows={headingProps} />
      </ComponentCard>

      <ComponentCard id="visually-hidden" name="VisuallyHidden" summary="Hides content visually while keeping it available to assistive technology.">
        <Example
          label="Screen-reader context"
          layout="plain"
          code={`<Button variant="secondary">
  View report
  <VisuallyHidden> for week 51</VisuallyHidden>
</Button>

<p>
  Screen readers hear “View report for week 51”; sighted users see “View report”.
</p>`}
        >
          <div className="sc-stack" style={{ gap: 12 }}>
            <div>
              <Button variant="secondary">View report<VisuallyHidden> for week 51</VisuallyHidden></Button>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-subtle)" }}>
              Sighted users see “View report”. Screen readers announce “View report for week 51”.
            </p>
          </div>
        </Example>
        <PropsTable rows={visuallyHiddenProps} />
      </ComponentCard>

      <ComponentCard id="truncate" name="Truncate" summary="Single-line ellipsis for tight columns, with the full text on hover.">
        <Example
          label="Constrained column"
          layout="plain"
          code={`<div style={{ width: 240, maxWidth: "100%" }}>
  <Truncate>
    Organic Cotton Crew Socks — Three Pack, Charcoal
  </Truncate>
</div>`}
        >
          <div style={{ width: 240, maxWidth: "100%" }}><Truncate>Organic Cotton Crew Socks — Three Pack, Charcoal</Truncate></div>
        </Example>
        <PropsTable rows={truncateProps} />
      </ComponentCard>

      <ComponentCard id="keyboard-key" name="KeyboardKey" summary="Key cap for shortcuts in menus, filter panels and help text.">
        <Example
          label="Shortcuts"
          code={`<span>Open search <KeyboardKey>⌘</KeyboardKey> <KeyboardKey>K</KeyboardKey></span>
<span>Cycle views <KeyboardKey accessibilityLabel="Shift">⇧</KeyboardKey> <KeyboardKey>V</KeyboardKey></span>`}
        >
          <span className="sc-row" style={{ gap: 6, fontSize: "0.875rem" }}>
            Open search <KeyboardKey>⌘</KeyboardKey>
            <KeyboardKey>K</KeyboardKey>
          </span>
          <span className="sc-row" style={{ gap: 6, fontSize: "0.875rem" }}>
            Cycle views{" "}
            <KeyboardKey accessibilityLabel="Shift">⇧</KeyboardKey>
            <KeyboardKey>V</KeyboardKey>
          </span>
        </Example>
        <Example
          label="Sizes"
          code={`<KeyboardKey size="micro">Esc</KeyboardKey>
<KeyboardKey size="slim">Esc</KeyboardKey>`}
        >
          <KeyboardKey size="micro">Esc</KeyboardKey>
          <KeyboardKey size="slim">Esc</KeyboardKey>
        </Example>
        <PropsTable rows={keyboardKeyProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description: "The inventoryx-ui type system: font families, type scale, weights and the Text, Heading, VisuallyHidden, Truncate and KeyboardKey components.",
  components,
};
