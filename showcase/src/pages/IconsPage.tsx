import * as React from "react";
import { Button, CheckIcon, PlusIcon, SearchIcon, SendIcon, XIcon, createIcon } from "inventoryx-ui";
import type { IconProps } from "inventoryx-ui";
import * as IconSet from "inventoryx-ui/icons";
import { ComponentCard, DocSection, Example, PageHeader, PropsTable, useCopyToClipboard, type ComponentMeta, type PropRow } from "../lib/kit";

type IconComponent = React.ComponentType<IconProps>;

const components: ComponentMeta[] = [
  { id: "icon", name: "Icon" },
  { id: "create-icon", name: "createIcon" },
];

const allIcons: [string, IconComponent][] = Object.entries(IconSet as Record<string, IconComponent>)
  .filter(([name]) => name.endsWith("Icon"))
  .sort(([a], [b]) => a.localeCompare(b));

const SparkIcon = createIcon(
  "SparkIcon",
  <>
    <path d="M12 3v4" /><path d="M12 17v4" /><path d="M3 12h4" /><path d="M17 12h4" />
    <path d="m5.6 5.6 2.8 2.8" /><path d="m15.6 15.6 2.8 2.8" />
    <path d="m18.4 5.6-2.8 2.8" /><path d="m8.4 15.6-2.8 2.8" />
  </>,
);

const iconProps: PropRow[] = [
  { name: "size", type: "16 | 20 | 24 | 32 | number", default: "20", description: "Sets the width and height attributes." },
  { name: "motion", type: '"none" | "draw"', default: '"none"', description: "Draws the stroke on mount and redraws it on interactive hover or focus." },
  { name: "accessibilityLabel", type: "string", description: "When set, the icon becomes role=\"img\" with this label. Otherwise it is aria-hidden." },
  { name: "children", type: "ReactNode", description: "Icon only — shape elements to draw. Named icons set this for you." },
];

const createIconProps: PropRow[] = [
  { name: "name", type: "string", description: "displayName for the generated component." },
  { name: "content", type: "ReactNode", description: "SVG shape elements in a 24×24 viewBox." },
];

export default function IconsPage() {
  const [query, setQuery] = React.useState("");
  const [copied, copy] = useCopyToClipboard();
  const [copiedName, setCopiedName] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!copied) setCopiedName(null);
  }, [copied]);

  const trimmed = query.trim().toLowerCase();
  const visible = trimmed ? allIcons.filter(([name]) => name.toLowerCase().includes(trimmed)) : allIcons;

  const handleCopy = (name: string) => {
    copy(`<${name} />`);
    setCopiedName(name);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Foundations"
        title="Icons"
        lead="156 icons on a 24×24 grid with 1.3px strokes, inheriting colour from currentColor."
      />

      <ComponentCard id="icon" name="Icon" summary="Base icon renderer with size, colour inheritance, labelling and optional stroke-draw motion.">
        <Example
          label="Sizes"
          code={`<PlusIcon size={16} />
<PlusIcon size={20} />
<PlusIcon size={24} />
<PlusIcon size={32} />`}
        >
          <span className="sc-icon-sizes">
            {[16, 20, 24, 32].map((size) => (
              <span className="sc-icon-size" key={size}>
                <PlusIcon size={size} />
                <span>{size}px</span>
              </span>
            ))}
          </span>
        </Example>

        <Example
          label="Stroke-draw motion"
          code={`<Button variant="secondary" leadingIcon={<SendIcon motion="draw" />}>
  Send invoice
</Button>
<Button leadingIcon={<CheckIcon motion="draw" />}>Approve</Button>`}
        >
          <Button variant="secondary" leadingIcon={<SendIcon motion="draw" />}>Send invoice</Button>
          <Button leadingIcon={<CheckIcon motion="draw" />}>Approve</Button>
        </Example>

        <PropsTable rows={iconProps} note="Also exported as the IconProps and IconSize types." />
      </ComponentCard>

      <ComponentCard id="create-icon" name="createIcon" summary="Creates a named icon component from SVG shapes for product-specific glyphs.">
        <Example
          label="Custom icon"
          code={`import { createIcon } from "inventoryx-ui";

const SparkIcon = createIcon(
  "SparkIcon",
  <>
    <path d="M12 3v4" />
    <path d="M12 17v4" />
    <path d="M3 12h4" />
    <path d="M17 12h4" />
    <path d="m5.6 5.6 2.8 2.8" />
    <path d="m15.6 15.6 2.8 2.8" />
    <path d="m18.4 5.6-2.8 2.8" />
    <path d="m8.4 15.6-2.8 2.8" />
  </>,
);

<SparkIcon size={24} />`}
        >
          <SparkIcon size={24} />
          <SparkIcon size={24} style={{ color: "var(--color-primary)" }} />
          <SparkIcon size={32} motion="draw" style={{ color: "var(--color-new)" }} />
        </Example>
        <PropsTable rows={createIconProps} title="createIcon(name, content)" />
      </ComponentCard>

      <DocSection id="gallery" title="Gallery" description="Click any icon to copy its JSX tag.">
        <div className="sc-icon-toolbar">
          <div className="sc-search">
            <SearchIcon size={16} className="sc-search__icon" />
            <input
              className="sc-search__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${allIcons.length} icons`}
              aria-label="Search icons"
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button type="button" className="sc-search__clear" aria-label="Clear icon search" onClick={() => setQuery("")}>
                <XIcon size={14} />
              </button>
            ) : null}
          </div>
          <span className="sc-chip" role="status">
            {visible.length} of {allIcons.length} icons
          </span>
          <span className="sc-chip sc-chip--outline" aria-live="polite">
            {copied ? `Copied <${copiedName} />` : "Click an icon to copy its tag"}
          </span>
        </div>

        {visible.length === 0 ? (
          <p className="sc-doc-section__desc">
            No icon names contain “{query.trim()}”. Try “arrow”, “chart” or “product”.
          </p>
        ) : (
          <div className="sc-icon-grid">
            {visible.map(([name, Glyph]) => (
              <button
                key={name}
                type="button"
                className="sc-icon-tile"
                title={`Copy <${name} />`}
                aria-label={`Copy <${name} />`}
                onClick={() => handleCopy(name)}
              >
                <Glyph size={22} />
                <span className="sc-icon-tile__name">{name}</span>
                {copiedName === name && copied ? (
                  <CheckIcon size={14} className="sc-icon-tile__check" />
                ) : null}
              </button>
            ))}
          </div>
        )}
      </DocSection>
    </div>
  );
}

export const meta = {
  description:
    "156 icons, the Icon renderer, createIcon and a searchable copy-ready gallery.",
  components,
};
