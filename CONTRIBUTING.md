# Contributing

Thanks for helping improve InventoryX UI. This library is an extraction of a
design system that already runs in production, so the guiding rule for changes
is **fidelity and consistency**: keep the visual language, naming and behaviour
predictable, and leave the codebase smaller rather than larger where you can.

## Setup

Requirements: Node.js 20.19+ or 22.12+ and pnpm 10 (`corepack enable` picks up
the version pinned in `package.json`).

```bash
pnpm install
pnpm showcase      # interactive showcase at http://localhost:5180
pnpm verify        # typecheck + build the package + build the showcase
```

| Command | Purpose |
| --- | --- |
| `pnpm showcase` | Vite dev server for the showcase (imports the library from `src/`). |
| `pnpm build` | Compile `src/` to `dist/` and copy stylesheets. |
| `pnpm typecheck` | Strict type-check of the library and the showcase. |
| `pnpm build:showcase` | Static showcase build in `demo/`. |
| `pnpm preview:showcase` | Serve `demo/`. |
| `pnpm verify` | All of the above checks. |
| `pnpm pack` | Build and pack the publishable tarball (`prepack`). |

## Repository map

| Path | What lives there |
| --- | --- |
| `src/` | Library source. One folder per category, each with an `index.ts` barrel. `src/index.ts` re-exports everything. |
| `src/{tokens,base,helpers,styles}.css` | Global design tokens, element defaults, shared classes and the stylesheet entry. |
| `showcase/src/pages/*.tsx` | One module per showcase page: a default React component plus a `meta` object. |
| `showcase/src/lib/` | Showcase-only docs primitives (`kit.tsx`) and foundations data (`tokens.ts`). |
| `docs/` | Guides and per-category references. |
| `scripts/finalize-dist.mjs` | Post-build step: copies `src/**/*.css` into `dist/` and adds explicit `.js` extensions to relative imports so `dist/` is valid Node ESM. |
| `scripts/clean-dist.mjs` | Removes the previous `dist/` before each build (`prebuild`). |

## Changing a component

1. Edit the component in `src/<category>/` and its rules in the matching
   `src/<category>/<category>.css`. Use existing tokens and `--ui-*` local
   variables; avoid raw colours and magic numbers.
2. Keep public names and class names stable. Renaming a token or a `.ui-*`
   class is a breaking change even though TypeScript cannot detect it.
3. Keep components dependency-free: only `react` and `react-dom` may be
   imported, and only from `src/foundations/Portal.tsx` for the latter.
4. Update the showcase page for the component (demos, code snippets and the key
   props in its table) and the full reference in `docs/components/<category>.md`.
5. Run `pnpm verify`.

## Adding a component

**Library**

1. Create `src/<category>/<Name>.tsx`. Use `"use client"` at the top if the
   component uses hooks or DOM APIs. Import `cn` from `../cn`, hooks from
   `../hooks`, icons and `Portal` from `../foundations/*`.
2. Add its styles to `src/<category>/<category>.css` using the `.ui-<block>`,
   `.ui-<block>__element`, `.ui-<block>--modifier` convention.
3. Export the component and its `*Props` (and any public unions) from
   `src/<category>/index.ts`. Existing categories are already re-exported by
   `src/index.ts`; for a new category also add `export * from "./<category>";`
   there and import its stylesheet in `src/styles.css`.
4. Make it accessible: native semantics first, an accessible name for every
   icon-only control, keyboard support for interactive widgets, `aria-*` state
   mirrored from props, and no motion when `prefers-reduced-motion` is set.
5. Accept `className` and forward native attributes and refs to the primary
   element. Keep styling controllable through props rather than requiring
   utility overrides.

**Showcase and docs**

6. Add a `<ComponentCard>` with a matching `id` on the category page under
   `showcase/src/pages/` and list `{ id, name }` in that page's `meta.components`
   (this drives the sidebar and the `#/<slug>/<id>` deep links).
7. If you added a new page, create the page module, register it in
   `showcase/src/pages/index.ts` and `showcase/src/navigation.ts`, and add a hub
   card to `HomePage.tsx` when it is a component section.
8. Document the component in `docs/components/<category>.md`.
9. Run `pnpm verify` and click through the new demos in `pnpm showcase`.

## Adding a showcase page

A page module looks like this:

```tsx
import { ComponentCard, Example, PageHeader, PropsTable } from "../lib/kit";

const components = [{ id: "thing", name: "Thing" }];

export default function ThingsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Components"
        title="Things"
        lead="One paragraph on what this group is for."
      />
      <ComponentCard id="thing" name="Thing" summary="What it does.">
        <Example label="Basic" code={`<Thing />`}>
          <Thing />
        </Example>
        <PropsTable rows={[{ name: "label", type: "string", description: "Visible label." }]} />
      </ComponentCard>
    </div>
  );
}

export const meta = {
  description: "One sentence for search engines and search results.",
  components,
};
```

Register it in `showcase/src/pages/index.ts` and `showcase/src/navigation.ts`
(page titles live in `navigation.ts`).
Use hash links (`#/<slug>` or `#/<slug>/<id>`) for navigation inside demos. Do
not fetch remote assets in demos — use inline data URIs or CSS.

## Code conventions

- TypeScript strict; `noUnusedLocals` and `noUnusedParameters` are on.
- Named exports only; no default exports in `src/` (barrels re-export names).
- `import * as React from "react"` in `src/`; the showcase uses named imports or
  the namespace as needed.
- Avoid new abstractions until a third consumer needs them, and avoid new
  dependencies: runtime code may only use React, and showcase code may only use
  React, Vite and the library.
- Do not commit `dist/`, `demo/`, `node_modules/` or packed tarballs.

## Pull requests

- Keep changes focused; separate behaviour changes from refactors.
- Describe what changed and why, and list the commands you ran.
- For visual changes, include before/after screenshots from the showcase.
- Confirm `pnpm verify` passes before requesting review.

## Releasing (maintainers)

1. Update `version` in `package.json`; the showcase reads it from there.
2. Run `pnpm verify`.
3. Publish with `pnpm publish` (`prepublishOnly` runs `pnpm verify`; `prepack`
   builds `dist/` for `pnpm pack`).
4. Tag the release and push; the Pages workflow redeploys the showcase from
   `main`. Both workflows assume the default branch is named `main`.
