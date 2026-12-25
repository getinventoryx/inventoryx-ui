import * as React from "react";
import { Avatar, Button, Image, Thumbnail } from "inventoryx-ui";
import {
  ComponentCard,
  Example,
  PageHeader,
  PropsTable,
  type ComponentMeta,
  type PropRow,
} from "../lib/kit";

const components: ComponentMeta[] = [
  { id: "avatar", name: "Avatar" },
  { id: "thumbnail", name: "Thumbnail" },
  { id: "image", name: "Image" },
];

const dataUri = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** Square 64×64 source with a single large glyph, for avatars and thumbnails. */
const squareSvg = (glyph: string, from: string, to: string) =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><text x="32" y="42" font-family="sans-serif" font-size="26" font-weight="600" fill="#fff" text-anchor="middle">${glyph}</text></svg>`,
  );

/** Square 64×64 portrait silhouette with a gradient background. */
const portraitSvg = (from: string, to: string) =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="24" r="11" fill="#fff" fill-opacity="0.92"/><path d="M10 64c0-13 10-22 22-22s22 9 22 22z" fill="#fff" fill-opacity="0.92"/></svg>`,
  );

/** 160×120 (4:3) landscape source. */
const landscapeSvg = (label: string, from: string, to: string) =>
  dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="160" height="120" fill="url(#g)"/><text x="80" y="66" font-family="sans-serif" font-size="14" fill="#fff" text-anchor="middle">${label}</text></svg>`,
  );

/** A data URI that is not a decodable image, so the browser fires `error`. */
const BROKEN_IMAGE = "data:image/png;base64,AAAA";

const AVATAR_PHOTO = portraitSvg("#0f766e", "#34a892");
const THUMB_BIN = squareSvg("B", "#157a69", "#34a892");
const IMG_LABEL_ROLL = squareSvg("L", "#1d4ed8", "#60a5fa");
const IMG_PRINTER = landscapeSvg("Thermal printer", "#0f766e", "#34a892");

const captionStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "10.5px",
  letterSpacing: "0.04em",
  lineHeight: 1.4,
  color: "var(--color-text-subtle)",
  textAlign: "center",
};

const columnStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 6,
};

const fallbackStyle: React.CSSProperties = {
  display: "grid",
  placeItems: "center",
  boxSizing: "border-box",
  width: 200,
  height: 140,
  maxWidth: "100%",
  padding: 12,
  border: "1px dashed var(--color-border-strong)",
  borderRadius: "var(--radius-md)",
  background: "var(--color-canvas-subdued)",
  color: "var(--color-text-subtle)",
  fontSize: "0.78rem",
  lineHeight: 1.45,
  textAlign: "center",
};

/* Prop tables */
const avatarProps: PropRow[] = [
  { name: "initials", type: "string", description: "Short text shown when there is no image or the image fails to load." },
  { name: "source", type: "string", description: "Image URL or data URI. On error falls back to initials, then PersonIcon." },
  { name: "alt", type: "string", description: "Alternative text for the image; used as the accessible name when no label is set." },
  { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "1.5, 2, 2.5, 3 or 4rem square; also scales the fallback icon." },
  { name: "tone", type: '"default" | "primary" | "success" | "warning" | "critical" | "info"', default: '"default"', description: "Background and text colour for the initials or icon fallback." },
  { name: "accessibilityLabel", type: "string", description: "Accessible name; takes precedence over alt." },
];

const thumbnailProps: PropRow[] = [
  { name: "source", type: "string", description: "Image URL or data URI. On error falls back to initials, then ImageIcon." },
  { name: "alt", type: "string", description: "Alternative text for the image; used as the accessible name when no label is set." },
  { name: "initials", type: "string", description: "Short text shown when there is no image or the image fails to load." },
  { name: "size", type: '"xs" | "sm" | "md" | "lg"', default: '"md"', description: "1.5, 2, 2.5 or 3rem square with a 1:1 aspect ratio." },
  { name: "rounded", type: "boolean", default: "false", description: "Swaps the small corner radius for the medium radius." },
  { name: "accessibilityLabel", type: "string", description: "Accessible name; takes precedence over alt." },
];

const imageProps: PropRow[] = [
  { name: "source", type: "string", description: "Image URL or data URI. Required. Changing source clears the error state." },
  { name: "alt", type: "string", description: 'Required alternative text. Pass "" for decorative images.' },
  { name: "width / height", type: "string | number", description: "A number renders attributes and inline style; a string sets inline style only." },
  { name: "rounded", type: '"none" | "sm" | "md" | "lg" | "full"', default: '"none"', description: "Corner radius. Does not apply to a fallback node." },
  { name: "fit", type: '"cover" | "contain"', default: '"cover"', description: "object-fit behaviour when box and image aspect ratios differ." },
  { name: "loading", type: '"lazy" | "eager"', default: '"lazy"', description: "Native loading hint; pass eager for above-the-fold images." },
  { name: "fallback", type: "React.ReactNode", description: "Rendered instead of the image after a load error, as-is with no wrapper." },
  { name: "onError", type: "React.ReactEventHandler<HTMLImageElement>", description: "Called when the image fails to load, including when fallback is provided." },
];

type SourceState = "valid" | "broken" | "none";

function AvatarFallbackDemo() {
  const [state, setState] = React.useState<SourceState>("valid");
  const source =
    state === "valid" ? AVATAR_PHOTO : state === "broken" ? BROKEN_IMAGE : undefined;

  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div className="sc-row">
        <Button size="slim" variant={state === "valid" ? "primary" : "secondary"} onClick={() => setState("valid")}>
          Valid source
        </Button>
        <Button size="slim" variant={state === "broken" ? "primary" : "secondary"} onClick={() => setState("broken")}>
          Broken source
        </Button>
        <Button size="slim" variant={state === "none" ? "primary" : "secondary"} onClick={() => setState("none")}>
          No source
        </Button>
      </div>
      <div className="sc-row" style={{ gap: 24 }}>
        <div style={columnStyle}>
          <Avatar source={source} initials="AK" alt="Avery Kim" tone="primary" size="lg" />
          <span style={captionStyle}>source + initials</span>
        </div>
        <div style={columnStyle}>
          <Avatar source={source} alt="Avery Kim" tone="primary" size="lg" />
          <span style={captionStyle}>source only</span>
        </div>
      </div>
    </div>
  );
}

function ThumbnailFallbackDemo() {
  const [broken, setBroken] = React.useState(false);
  const source = broken ? BROKEN_IMAGE : THUMB_BIN;

  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div>
        <Button size="slim" variant="secondary" onClick={() => setBroken((value) => !value)}>
          {broken ? "Restore valid source" : "Break image source"}
        </Button>
      </div>
      <div className="sc-row" style={{ gap: 24 }}>
        <div style={columnStyle}>
          <Thumbnail source={source} alt="Shelf bin, small" initials="SB" />
          <span style={captionStyle}>source + initials</span>
        </div>
        <div style={columnStyle}>
          <Thumbnail source={source} alt="Shelf bin, small" />
          <span style={captionStyle}>source only</span>
        </div>
        <div style={columnStyle}>
          <Thumbnail alt="Shelf bin, small" />
          <span style={captionStyle}>no source</span>
        </div>
      </div>
    </div>
  );
}

function ImageFallbackDemo() {
  const [broken, setBroken] = React.useState(false);
  const [errors, setErrors] = React.useState({ fallback: 0, plain: 0 });
  const source = broken ? BROKEN_IMAGE : IMG_PRINTER;
  const toggle = () => {
    setBroken((value) => !value);
    setErrors({ fallback: 0, plain: 0 });
  };

  return (
    <div className="sc-stack" style={{ gap: 14 }}>
      <div className="sc-row">
        <Button size="slim" variant="secondary" onClick={toggle}>
          {broken ? "Restore valid source" : "Break image source"}
        </Button>
      </div>
      <div className="sc-row" style={{ gap: 16, alignItems: "flex-start" }}>
        <div style={columnStyle}>
          <Image
            source={source}
            alt="Thermal label printer"
            width={200}
            height={140}
            rounded="md"
            fallback={<div style={fallbackStyle}>Printer image unavailable</div>}
            onError={() => setErrors((counts) => ({ ...counts, fallback: counts.fallback + 1 }))}
          />
          <span style={captionStyle}>with fallback · onError {errors.fallback}</span>
        </div>
        <div style={columnStyle}>
          <Image
            source={source}
            alt="Thermal label printer"
            width={200}
            height={140}
            rounded="md"
            onError={() => setErrors((counts) => ({ ...counts, plain: counts.plain + 1 }))}
          />
          <span style={captionStyle}>without fallback · onError {errors.plain}</span>
        </div>
      </div>
    </div>
  );
}

const avatarSizes = ["xs", "sm", "md", "lg", "xl"] as const;
const thumbnailSizes = ["xs", "sm", "md", "lg"] as const;
const imageRadii = ["none", "sm", "md", "lg", "full"] as const;

export default function MediaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Media"
        lead="Avatar, Thumbnail and Image handle people, compact product tiles and general-purpose pictures with fallbacks."
      />

      <ComponentCard
        id="avatar"
        name="Avatar"
        summary="A circular person or account image that falls back to initials, then a person icon, when missing."
      >
        <Example
          label="Sizes"
          code={`<Avatar initials="AK" tone="primary" size="xs" />
<Avatar initials="AK" tone="primary" size="sm" />
<Avatar initials="AK" tone="primary" size="md" />
<Avatar initials="AK" tone="primary" size="lg" />
<Avatar initials="AK" tone="primary" size="xl" />`}
        >
          {avatarSizes.map((size) => (
            <div key={size} style={columnStyle}>
              <Avatar initials="AK" tone="primary" size={size} />
              <span style={captionStyle}>{size}</span>
            </div>
          ))}
        </Example>

        <Example
          label="Fallback chain"
          code={`function FallbackChain() {
  const [state, setState] = React.useState<"valid" | "broken" | "none">("valid");
  const source = state === "valid" ? "/images/avery-kim.jpg" : state === "broken" ? "/images/missing.jpg" : undefined;
  return (
    <div className="sc-stack">
      <Button size="slim" variant={state === "valid" ? "primary" : "secondary"} onClick={() => setState("valid")}>Valid source</Button>
      <Button size="slim" variant={state === "broken" ? "primary" : "secondary"} onClick={() => setState("broken")}>Broken source</Button>
      <Button size="slim" variant={state === "none" ? "primary" : "secondary"} onClick={() => setState("none")}>No source</Button>
      <Avatar source={source} initials="AK" alt="Avery Kim" tone="primary" size="lg" />
      <Avatar source={source} alt="Avery Kim" tone="primary" size="lg" />
    </div>
  );
}`}
        >
          <AvatarFallbackDemo />
        </Example>

        <PropsTable rows={avatarProps} />
      </ComponentCard>

      <ComponentCard
        id="thumbnail"
        name="Thumbnail"
        summary="A square, slightly rounded image tile for products and records that falls back to initials, then an icon."
      >
        <Example
          label="Sizes and rounding"
          code={`<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="xs" />
<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="sm" />
<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="md" />
<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="lg" />
<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="md" rounded />
<Thumbnail source="/images/shelf-bin.jpg" alt="Shelf bin, small" size="lg" rounded />`}
          layout="stack"
        >
          <div className="sc-row" style={{ gap: 18 }}>
            {thumbnailSizes.map((size) => (
              <div key={size} style={columnStyle}>
                <Thumbnail source={THUMB_BIN} alt="Shelf bin, small" initials="SB" size={size} />
                <span style={captionStyle}>{size}</span>
              </div>
            ))}
          </div>
          <div className="sc-row" style={{ gap: 18 }}>
            <div style={columnStyle}>
              <Thumbnail source={THUMB_BIN} alt="Shelf bin, small" initials="SB" size="md" />
              <span style={captionStyle}>md</span>
            </div>
            <div style={columnStyle}>
              <Thumbnail source={THUMB_BIN} alt="Shelf bin, small" initials="SB" size="md" rounded />
              <span style={captionStyle}>md, rounded</span>
            </div>
            <div style={columnStyle}>
              <Thumbnail source={THUMB_BIN} alt="Shelf bin, small" initials="SB" size="lg" rounded />
              <span style={captionStyle}>lg, rounded</span>
            </div>
          </div>
        </Example>

        <Example
          label="Fallback chain"
          code={`function FallbackDemo() {
  const [broken, setBroken] = React.useState(false);
  const source = broken ? "/images/missing.jpg" : "/images/shelf-bin.jpg";
  return (
    <div className="sc-stack">
      <Button size="slim" variant="secondary" onClick={() => setBroken((value) => !value)}>
        {broken ? "Restore valid source" : "Break image source"}
      </Button>
      <div className="sc-row">
        <Thumbnail source={source} alt="Shelf bin, small" initials="SB" />
        <Thumbnail source={source} alt="Shelf bin, small" />
        <Thumbnail alt="Shelf bin, small" />
      </div>
    </div>
  );
}`}
        >
          <ThumbnailFallbackDemo />
        </Example>

        <PropsTable rows={thumbnailProps} />
      </ComponentCard>

      <ComponentCard
        id="image"
        name="Image"
        summary="An img wrapper with required alt text, radius and fit presets and an optional error fallback."
      >
        <Example
          label="Radii"
          code={`<Image source="/images/label-roll.jpg" alt="Label roll" width={72} height={72} rounded="none" />
<Image source="/images/label-roll.jpg" alt="Label roll" width={72} height={72} rounded="sm" />
<Image source="/images/label-roll.jpg" alt="Label roll" width={72} height={72} rounded="md" />
<Image source="/images/label-roll.jpg" alt="Label roll" width={72} height={72} rounded="lg" />
<Image source="/images/label-roll.jpg" alt="Label roll" width={72} height={72} rounded="full" />`}
        >
          {imageRadii.map((rounded) => (
            <div key={rounded} style={columnStyle}>
              <Image source={IMG_LABEL_ROLL} alt="Label roll" width={72} height={72} rounded={rounded} />
              <span style={captionStyle}>{rounded}</span>
            </div>
          ))}
        </Example>

        <Example
          label="Fallback on error"
          code={`function FallbackDemo() {
  const [broken, setBroken] = React.useState(false);
  const [errors, setErrors] = React.useState({ fallback: 0, plain: 0 });
  const source = broken ? "/images/missing.jpg" : "/images/printer.jpg";

  return (
    <div>
      <Button size="slim" variant="secondary" onClick={() => { setBroken((value) => !value); setErrors({ fallback: 0, plain: 0 }); }}>
        {broken ? "Restore valid source" : "Break image source"}
      </Button>
      <Image
        source={source}
        alt="Thermal label printer"
        width={200}
        height={140}
        rounded="md"
        fallback={<div style={{ width: 200, height: 140 }}>Printer image unavailable</div>}
        onError={() => setErrors((counts) => ({ ...counts, fallback: counts.fallback + 1 }))}
      />
      <Image
        source={source}
        alt="Thermal label printer"
        width={200}
        height={140}
        rounded="md"
        onError={() => setErrors((counts) => ({ ...counts, plain: counts.plain + 1 }))}
      />
    </div>
  );
}`}
        >
          <ImageFallbackDemo />
        </Example>

        <PropsTable rows={imageProps} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description:
    "Avatar, Thumbnail and Image: sizes, tones, radii, fit, fallbacks and error handling.",
  components,
};
