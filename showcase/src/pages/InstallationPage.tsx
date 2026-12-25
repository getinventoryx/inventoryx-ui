import { CodeBlock, DocSection, PageHeader } from "../lib/kit";

const installCommands = `npm install inventoryx-ui
# or
pnpm add inventoryx-ui
# or
yarn add inventoryx-ui
# or
bun add inventoryx-ui`;

const importSnippet = `// Once, at your application entry point — before your own styles.
import "inventoryx-ui/styles.css";`;

const cssImportSnippet = `/* Or from your global stylesheet. Keep it first. */
@import "inventoryx-ui/styles.css";`;

const usageSnippet = `import { Button, Card, CardSection, Page } from "inventoryx-ui";
import "inventoryx-ui/styles.css";

export function ProductsPage() {
  return (
    <Page title="Products" primaryAction={<Button>Add product</Button>}>
      <Card>
        <CardSection>Product list</CardSection>
      </Card>
    </Page>
  );
}`;

const iconsSnippet = `import { PlusIcon, SearchIcon } from "inventoryx-ui/icons";

<Button leadingIcon={<PlusIcon />}>Add product</Button>
<SearchIcon size={20} accessibilityLabel="Search" />`;

const tailwindSnippet = `/* Your Tailwind entry */
@import "tailwindcss";
@import "inventoryx-ui/styles.css";`;

export default function InstallationPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Installation"
        lead="Compiled ESM, TypeScript declarations and one stylesheet — no build step or config."
      />

      <DocSection
        id="requirements"
        title="Requirements"
        description="React 19 and a modern browser; no runtime dependencies."
      >
        <div className="sc-table-wrap">
          <table className="sc-table">
            <thead>
              <tr>
                <th scope="col">Requirement</th>
                <th scope="col">Version / note</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">React</th>
                <td>
                  <code>^19.0.0</code>; React DOM <code>^19.0.0</code> is also a peer.
                </td>
              </tr>
              <tr>
                <th scope="row">Runtime dependencies</th>
                <td>None — icons, charts and overlays live in the package.</td>
              </tr>
              <tr>
                <th scope="row">Bundler / module format</th>
                <td>
                  ESM; use <code>Bundler</code> or <code>NodeNext</code> resolution. Works with
                  Vite, webpack and Next.js.
                </td>
              </tr>
              <tr>
                <th scope="row">CSS</th>
                <td>
                  One plain stylesheet using custom properties, <code>:has()</code> and{" "}
                  <code>color-mix()</code>. No runtime.
                </td>
              </tr>
              <tr>
                <th scope="row">Font</th>
                <td>
                  No fonts shipped; Space Grotesk is expected, falling back to{" "}
                  <code>system-ui</code>.
                </td>
              </tr>
              <tr>
                <th scope="row">Node.js</th>
                <td>
                  <code>^20.19.0 || &gt;=22.12.0</code> for building the repository and showcase.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="install" title="Install" description="Add the package with your package manager.">
        <CodeBlock code={installCommands} language="bash" />
      </DocSection>

      <DocSection
        id="styles"
        title="Import the stylesheet once"
        description="One import loads tokens, base styles and every component stylesheet."
      >
        <div className="sc-two-col">
          <CodeBlock code={importSnippet} language="tsx" />
          <CodeBlock code={cssImportSnippet} language="css" />
        </div>
      </DocSection>

      <DocSection
        id="usage"
        title="Usage"
        description="Import components from the root and icons from their subpath."
      >
        <div className="sc-stack">
          <CodeBlock code={usageSnippet} language="tsx" />
          <CodeBlock code={iconsSnippet} language="tsx" />
          <ul className="sc-bullets">
            <li>
              Icons and action slots take elements:{" "}
              <code>leadingIcon=&#123;&lt;PlusIcon /&gt;&#125;</code>.
            </li>
            <li>
              Icon-only controls need <code>accessibilityLabel</code> or <code>aria-label</code>.
            </li>
            <li>
              Overlays use <code>open</code> (or <code>active</code> for <code>Popover</code>) plus{" "}
              <code>onClose</code>.
            </li>
          </ul>
        </div>
      </DocSection>

      <DocSection
        id="entry-points"
        title="Entry points"
        description="Four public specifiers are declared in package.json."
      >
        <div className="sc-table-wrap">
          <table className="sc-table">
            <thead>
              <tr>
                <th scope="col">Import specifier</th>
                <th scope="col">What it exports</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <code>inventoryx-ui</code>
                </th>
                <td>
                  Everything: components, types, all 156 icons, <code>cn</code>, hooks and{" "}
                  <code>Portal</code>.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <code>inventoryx-ui/icons</code>
                </th>
                <td>Only the 156 icon components, for smaller bundles.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>inventoryx-ui/styles.css</code>
                </th>
                <td>Tokens, base styles and all 12 component stylesheets, in order.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>inventoryx-ui/package.json</code>
                </th>
                <td>Package metadata for tooling.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="frameworks"
        title="Frameworks, SSR and Tailwind"
        description="How the package behaves in common React setups."
      >
        <div className="sc-stack">
          <div className="sc-prose">
            <p>
              <strong>Next.js.</strong> Components that use hooks or DOM APIs carry{" "}
              <code>&quot;use client&quot;</code>, so import them into server components freely.
              No <code>transpilePackages</code> needed; <code>Portal</code> renders only after
              mount, so it is SSR-safe.
            </p>
            <p>
              <strong>Vite, Remix and webpack.</strong> Import the stylesheet from your app entry
              and use components normally. No plugin required.
            </p>
          </div>
          <div className="sc-prose">
            <p>
              <strong>Tailwind CSS.</strong> Import <code>inventoryx-ui/styles.css</code> after
              Tailwind&apos;s entry. Component styles are unlayered and win for the properties
              they set; use component props instead.
            </p>
            <CodeBlock code={tailwindSnippet} language="css" />
          </div>
        </div>
      </DocSection>
    </div>
  );
}

export const meta = {
  description:
    "Install inventoryx-ui, import the stylesheet once, and learn the entry points, requirements and framework notes.",
};
