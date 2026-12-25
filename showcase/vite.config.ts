import { join } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The showcase is a Vite app rooted in showcase/. It imports the library from
// src/ through the same specifiers consumers use ("inventoryx-ui",
// "inventoryx-ui/icons", "inventoryx-ui/styles.css") so every demo exercises
// the real public surface. `pnpm build:showcase` writes the static site to
// demo/ at the repository root (relative asset paths, hash routing).
const repoRoot = fileURLToPath(new URL("..", import.meta.url));

const librarySource = (relativePath: string) =>
  fileURLToPath(new URL(`../${relativePath}`, import.meta.url));

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "./",
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^inventoryx-ui\/icons$/, replacement: librarySource("src/foundations/Icons.tsx") },
      { find: /^inventoryx-ui\/styles\.css$/, replacement: librarySource("src/styles.css") },
      { find: /^inventoryx-ui$/, replacement: librarySource("src/index.ts") },
    ],
  },
  build: {
    outDir: join(repoRoot, "demo"),
    emptyOutDir: true,
    // One eagerly loaded bundle (every page and icon) keeps navigation instant;
    // the limit is raised to match its expected size.
    chunkSizeWarningLimit: 900,
  },
  server: {
    port: 5180,
    strictPort: true,
    fs: {
      // Allow imports from ../src (the library source lives outside showcase/).
      allow: [repoRoot],
    },
  },
  preview: {
    port: 5180,
    strictPort: true,
  },
});
