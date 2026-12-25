// Post-build steps that plain `tsc` cannot do:
//
// 1. Copy every stylesheet from src/ to dist/ so dist/styles.css keeps its
//    @import graph intact.
// 2. Add explicit `.js` extensions to relative imports in the emitted ESM and
//    declaration files. The source uses bundler-style extensionless specifiers;
//    rewriting them in dist/ makes the published package valid Node ESM (for
//    SSR and native ESM consumers) as well as bundler-friendly. An import that
//    cannot be resolved fails the build rather than shipping broken ESM.
import { cp, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "src");
const distDir = join(root, "dist");

async function copyCss(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const from = join(dir, entry.name);
    if (entry.isDirectory()) {
      await copyCss(from);
    } else if (entry.name.endsWith(".css")) {
      const to = join(distDir, relative(srcDir, from));
      await mkdir(dirname(to), { recursive: true });
      await cp(from, to);
    }
  }
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/** Resolve an extensionless relative specifier to its emitted file in dist/. */
async function resolveOutput(fromFile, specifier) {
  const base = join(dirname(fromFile), specifier);
  const candidates = [
    `${base}.js`,
    join(base, "index.js"),
    `${base}.d.ts`,
    join(base, "index.d.ts"),
  ];
  for (const candidate of candidates) {
    if (await isFile(candidate)) return candidate;
  }
  return null;
}

const RELATIVE_IMPORT =
  /\b(from\s*|import\s*\(\s*|export\s*\*\s*from\s*)(["'])(\.\.?\/[^"']+)\2/g;

async function rewriteRelativeImports(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      await rewriteRelativeImports(file);
      continue;
    }
    if (!entry.name.endsWith(".js") && !entry.name.endsWith(".d.ts")) continue;

    const code = await readFile(file, "utf8");
    const edits = [];

    for (const match of code.matchAll(RELATIVE_IMPORT)) {
      const [full, prefix, quote, specifier] = match;
      if (/\.(js|css|json)$/.test(specifier)) continue;
      const target = await resolveOutput(file, specifier);
      if (!target) {
        throw new Error(`Unresolved relative import "${specifier}" in ${file}`);
      }
      const relativePath = relative(dirname(file), target).split(sep).join("/");
      const withDot = relativePath.startsWith(".") ? relativePath : `./${relativePath}`;
      edits.push({
        index: match.index,
        length: full.length,
        text: `${prefix}${quote}${withDot}${quote}`,
      });
    }

    if (edits.length === 0) continue;
    let output = code;
    for (const edit of edits.reverse()) {
      output = output.slice(0, edit.index) + edit.text + output.slice(edit.index + edit.length);
    }
    await writeFile(file, output);
  }
}

await copyCss(srcDir);
await rewriteRelativeImports(distDir);
console.log("Finalized dist/: copied CSS and resolved relative ESM specifiers.");
