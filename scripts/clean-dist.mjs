// Removes the previous build output so renamed or deleted sources cannot leave
// stale files in the published package. Runs automatically as `prebuild`.
import { rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
await rm(join(root, "dist"), { recursive: true, force: true });
