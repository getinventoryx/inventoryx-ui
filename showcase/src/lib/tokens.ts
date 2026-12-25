/**
 * Helpers for the foundations pages. Colour values are read from the live
 * stylesheet through `getComputedStyle`, so the showcase always shows what the
 * tokens actually resolve to — including `var()` aliases such as
 * `--color-danger` → `--color-critical`.
 */

interface SwatchGroup {
  id: string;
  title: string;
  note?: string;
  tokens: string[];
}

export const colorGroups: SwatchGroup[] = [
  {
    id: "surfaces",
    title: "Surfaces",
    note: "Canvas, panels and interaction states.",
    tokens: [
      "--color-canvas",
      "--color-canvas-subdued",
      "--color-surface",
      "--color-surface-hover",
      "--color-surface-active",
      "--color-surface-selected",
      "--color-surface-inverse",
      "--color-overlay",
    ],
  },
  {
    id: "text",
    title: "Text",
    note: "Text hierarchy, inverse and link colours.",
    tokens: [
      "--color-text",
      "--color-text-strong",
      "--color-text-subtle",
      "--color-text-disabled",
      "--color-text-inverse",
      "--color-text-inverse-subtle",
      "--color-text-link",
    ],
  },
  {
    id: "borders",
    title: "Borders",
    tokens: [
      "--color-border",
      "--color-border-strong",
      "--color-border-subtle",
      "--color-border-focus",
    ],
  },
  {
    id: "brand",
    title: "Brand",
    note: "Brand ramp. Pair overrides with the focus and link tokens to re-theme.",
    tokens: [
      "--color-primary",
      "--color-primary-hover",
      "--color-primary-active",
      "--color-primary-subtle",
      "--color-primary-subtle-hover",
      "--color-primary-strong",
      "--color-primary-solid",
      "--color-primary-solid-hover",
      "--color-on-primary",
      "--color-on-solid",
    ],
  },
  {
    id: "semantic",
    title: "Semantic — success, warning, critical, info",
    note: "Four tokens per family: base, hover, subtle and border.",
    tokens: [
      "--color-success",
      "--color-success-hover",
      "--color-success-subtle",
      "--color-success-border",
      "--color-warning",
      "--color-warning-hover",
      "--color-warning-subtle",
      "--color-warning-border",
      "--color-critical",
      "--color-critical-hover",
      "--color-critical-subtle",
      "--color-critical-border",
      "--color-danger",
      "--color-danger-hover",
      "--color-danger-subtle",
      "--color-danger-border",
      "--color-info",
      "--color-info-hover",
      "--color-info-subtle",
      "--color-info-border",
      "--color-attention",
      "--color-attention-hover",
      "--color-attention-subtle",
      "--color-attention-border",
      "--color-new",
      "--color-new-hover",
      "--color-new-subtle",
      "--color-new-border",
    ],
  },
  {
    id: "status",
    title: "Inventory status",
    note: "Used by StatusBadge and the stock-velocity patterns.",
    tokens: [
      "--color-status-new",
      "--color-status-new-strong",
      "--color-status-dead",
      "--color-status-dead-strong",
      "--color-status-stuck",
      "--color-status-stuck-strong",
      "--color-status-slowing",
      "--color-status-slowing-strong",
      "--color-status-moving",
      "--color-status-moving-strong",
      "--color-status-fast-moving",
      "--color-status-fast-moving-strong",
      "--color-status-zero-stock",
      "--color-status-zero-stock-strong",
      "--color-status-oversold",
      "--color-status-oversold-strong",
    ],
  },
];

function rgbToHex(value: string): string {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return value;
  const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  const [red, green, blue, alpha] = parts;
  if ([red, green, blue].some((channel) => Number.isNaN(channel))) return value;
  if (alpha !== undefined && alpha < 1) {
    return `rgba(${red}, ${green}, ${blue}, ${Number(alpha.toFixed(2))})`;
  }
  return `#${[red, green, blue]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** Resolves any colour token (following var() aliases) to hex or rgba(). */
export function resolveColor(token: string): string {
  if (typeof document === "undefined") return "";
  const probe = document.createElement("span");
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;color:var(${token})`;
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  return rgbToHex(computed);
}

interface TypeToken {
  token: string;
  label: string;
  size: string;
  sample: string;
}

export const typeScale: TypeToken[] = [
  { token: "--text-4xl", label: "Display", size: "2.75rem", sample: "Inventory at a glance" },
  { token: "--text-3xl", label: "Title", size: "2.25rem", sample: "Inventory at a glance" },
  { token: "--text-2xl", label: "Heading XL", size: "1.875rem", sample: "Weekly clearance report" },
  { token: "--text-xl", label: "Heading LG", size: "1.5rem", sample: "Weekly clearance report" },
  { token: "--text-lg", label: "Heading", size: "1.25rem", sample: "Dead stock recovery" },
  { token: "--text-md", label: "Body", size: "1rem", sample: "Units sold, days of cover and reorder points for every SKU." },
  { token: "--text-sm", label: "Body small", size: "0.875rem", sample: "Units sold, days of cover and reorder points for every SKU." },
  { token: "--text-xs", label: "Caption", size: "0.75rem", sample: "Updated 4 minutes ago · 128 products" },
  { token: "--text-2xs", label: "Overline", size: "0.625rem", sample: "REORDER REPORT · WEEK 51" },
];

/** Returns a token's resolved value from :root. */
export function resolveToken(token: string): string {
  if (typeof document === "undefined") return "";
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}
