import * as React from "react";
import {
  Button,
  Card,
  CardSection,
  Checkbox,
  PlusIcon,
  ProgressBar,
  TextField,
} from "inventoryx-ui";
import { CodeBlock, DocSection, PageHeader } from "../lib/kit";

interface ThemePreset {
  id: string;
  name: string;
  swatch: string;
  vars: Record<string, string>;
}

const themePresets: ThemePreset[] = [
  {
    id: "teal",
    name: "Teal (default)",
    swatch: "linear-gradient(135deg, #34a892, #157a69)",
    vars: {},
  },
  {
    id: "indigo",
    name: "Indigo",
    swatch: "linear-gradient(135deg, #6a76e6, #434fc4)",
    vars: {
      "--color-primary": "#4f5bd5",
      "--color-primary-hover": "#414cbb",
      "--color-primary-active": "#3943a8",
      "--color-primary-subtle": "rgba(79, 91, 213, 0.14)",
      "--color-primary-subtle-hover": "rgba(79, 91, 213, 0.22)",
      "--color-primary-strong": "#3b46ad",
      "--color-primary-solid": "#434fc4",
      "--color-primary-solid-hover": "#333da3",
      "--color-border-focus": "#5b6ae0",
      "--color-text-link": "#3b46ad",
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    swatch: "linear-gradient(135deg, #4aa6e3, #1c75b8)",
    vars: {
      "--color-primary": "#2383c9",
      "--color-primary-hover": "#1c71b0",
      "--color-primary-active": "#18679f",
      "--color-primary-subtle": "rgba(35, 131, 201, 0.14)",
      "--color-primary-subtle-hover": "rgba(35, 131, 201, 0.22)",
      "--color-primary-strong": "#17679f",
      "--color-primary-solid": "#1c75b8",
      "--color-primary-solid-hover": "#155f97",
      "--color-border-focus": "#2f93d8",
      "--color-text-link": "#17679f",
    },
  },
  {
    id: "berry",
    name: "Berry",
    swatch: "linear-gradient(135deg, #d86a9d, #b03e74)",
    vars: {
      "--color-primary": "#c2457f",
      "--color-primary-hover": "#a93a6e",
      "--color-primary-active": "#95325f",
      "--color-primary-subtle": "rgba(194, 69, 127, 0.14)",
      "--color-primary-subtle-hover": "rgba(194, 69, 127, 0.22)",
      "--color-primary-strong": "#a03568",
      "--color-primary-solid": "#b03e74",
      "--color-primary-solid-hover": "#8f325e",
      "--color-border-focus": "#d0558e",
      "--color-text-link": "#a03568",
    },
  },
  {
    id: "amber",
    name: "Amber",
    swatch: "linear-gradient(135deg, #e3a43c, #ad6d10)",
    vars: {
      "--color-primary": "#c07a12",
      "--color-primary-hover": "#a5690f",
      "--color-primary-active": "#8f5a0d",
      "--color-primary-subtle": "rgba(192, 122, 18, 0.14)",
      "--color-primary-subtle-hover": "rgba(192, 122, 18, 0.22)",
      "--color-primary-strong": "#945e0d",
      "--color-primary-solid": "#ad6d10",
      "--color-primary-solid-hover": "#89560c",
      "--color-border-focus": "#d18a24",
      "--color-text-link": "#945e0d",
    },
  },
  {
    id: "graphite",
    name: "Graphite",
    swatch: "linear-gradient(135deg, #6c7c86, #435058)",
    vars: {
      "--color-primary": "#4b5a63",
      "--color-primary-hover": "#3e4b53",
      "--color-primary-active": "#344046",
      "--color-primary-subtle": "rgba(75, 90, 99, 0.14)",
      "--color-primary-subtle-hover": "rgba(75, 90, 99, 0.22)",
      "--color-primary-strong": "#3a474f",
      "--color-primary-solid": "#435058",
      "--color-primary-solid-hover": "#333e44",
      "--color-border-focus": "#5a6b75",
      "--color-text-link": "#3a474f",
    },
  },
];

function themeCss(preset: ThemePreset): string {
  const keys = Object.keys(preset.vars);
  if (keys.length === 0) {
    return "/* Teal is the built-in palette. Override the variables you want to change. */";
  }
  return `:root {\n${keys.map((name) => `  ${name}: ${preset.vars[name]};`).join("\n")}\n}`;
}

const fontSnippet = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>`;

const fontOverrideSnippet = `:root {
  /* Or use your own typeface. */
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
}`;

const groups = [
  { group: "Colour", prefix: "--color-*", detail: "Surfaces, text, borders, brand, semantic and status." },
  { group: "Typography", prefix: "--font-*, --text-*, --leading-*, --weight-*, --tracking-*", detail: "Font stacks, type scale, leading, weights and tracking." },
  { group: "Spacing", prefix: "--space-*", detail: "Thirteen spacing steps from 0 to 4rem." },
  { group: "Radius", prefix: "--radius-*", detail: "Corner radii from 4px to full." },
  { group: "Shadow", prefix: "--shadow-*", detail: "Four elevations and three focus rings." },
  { group: "Motion", prefix: "--duration-*, --ease-*, --motion-*", detail: "Durations, easings and motion distances." },
  { group: "Controls", prefix: "--control-height-*", detail: "Control heights from micro to large." },
  { group: "Layers", prefix: "--z-*", detail: "Sticky, overlay, progress, popover and toast." },
  { group: "Layout", prefix: "--sidebar-width, --topbar-height, --page-max-width", detail: "Sidebar width, topbar height and page max-width." },
];

export default function ThemingPage() {
  const [selectedId, setSelectedId] = React.useState("teal");
  const selected = themePresets.find((preset) => preset.id === selectedId) ?? themePresets[0];
  const css = themeCss(selected);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Styling & theming"
        lead="One plain stylesheet and 148 CSS custom properties — override a variable and every component follows."
      />

      <DocSection id="how-styling-works" title="How styling works">
        <ul className="sc-bullets">
          <li>
            <code>inventoryx-ui/styles.css</code> loads tokens, base styles, helpers and component stylesheets in order.
          </li>
          <li>
            Classes use flat BEM <code>ui-*</code> names; global design decisions live in <code>--*</code> tokens.
          </li>
          <li>Import the full stylesheet — some components style others&apos; internals.</li>
        </ul>
      </DocSection>

      <DocSection id="playground" title="Theme playground" description="Pick a palette to preview it live; non-default palettes also show their CSS override.">
        <div className="sc-stack">
          <div className="sc-swatches sc-swatches--themes" role="group" aria-label="Brand palette">
            {themePresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="sc-theme-card"
                aria-pressed={preset.id === selected.id}
                onClick={() => setSelectedId(preset.id)}
              >
                <span
                  className="sc-theme-card__chip"
                  style={{ background: preset.swatch }}
                  aria-hidden="true"
                />
                {preset.name}
              </button>
            ))}
          </div>

          <div className="sc-theme-frame" style={selected.vars as React.CSSProperties}>
            <div className="sc-stack">
              <div className="sc-row">
                <Button leadingIcon={<PlusIcon />}>Add product</Button>
                <Button variant="secondary">Export</Button>
                <Button variant="tertiary">Tertiary</Button>
                <Button variant="plain">Plain</Button>
              </div>
              <div style={{ maxWidth: 440 }}>
                <Card>
                  <CardSection title="Store preferences" description="Inputs, controls and progress inherit the selected palette.">
                    <div className="sc-stack" style={{ gap: 14 }}>
                      <TextField label="Store name" defaultValue="Northwind Store" />
                      <Checkbox label="Automatically apply clearance prices" defaultChecked />
                      <ProgressBar progress={64} animated accessibilityLabel="Rollout progress" />
                    </div>
                  </CardSection>
                </Card>
              </div>
            </div>
          </div>

          <CodeBlock code={css} language="css" />
        </div>
      </DocSection>

      <DocSection id="tokens" title="Token groups" description="All 148 tokens live on :root.">
        <div className="sc-stack">
          <div className="sc-table-wrap">
            <table className="sc-table">
              <thead>
                <tr><th scope="col">Group</th><th scope="col">Token prefix</th><th scope="col">What it controls</th></tr>
            </thead>
            <tbody>
                {groups.map((row) => (
                  <tr key={row.group}>
                    <th scope="row">{row.group}</th>
                    <td><code>{row.prefix}</code></td>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="sc-bullets">
            <li><a href="#/colors">Colours</a> — every colour token with its resolved value.</li>
            <li><a href="#/typography">Typography</a> — type scale, families and weights.</li>
          </ul>
        </div>
      </DocSection>

      <DocSection id="fonts" title="Fonts" description="Space Grotesk is not bundled; load it and override --font-sans.">
        <div className="sc-two-col">
          <CodeBlock code={fontSnippet} language="html" />
          <CodeBlock code={fontOverrideSnippet} language="css" />
        </div>
      </DocSection>

      <DocSection id="guidelines" title="Guidelines">
        <ul className="sc-bullets">
          <li>
            <strong>Override tokens, not internals.</strong> Avoid targeting <code>.ui-*</code> classes; use variables or props.
          </li>
          <li>
            <strong>Scope a theme on a wrapper.</strong> Tokens cascade, so variables theme just that subtree.
          </li>
          <li>
            <strong>Change the brand family together.</strong> Match hover, active, subtle, strong and focus values.
          </li>
        </ul>
      </DocSection>
    </div>
  );
}

export const meta = {
  description: "How inventoryx-ui styles work: design tokens, the single stylesheet, fonts and a live theme playground.",
};
