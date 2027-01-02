import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const version = "v0.5.0";
const digests = {
  "theme.wasm": "6b20b335369b7f7365f55ced8547ac6a2da7933b0e8b02bdc334ad6b16fe5fac",
  "theme-v1.schema.json": "f846d79eeba9e37124af8ec8f45de8b8ba967b0afd0c002a85983edbeefd653c",
  "midnight.ferro-theme.json": "6bd1271ba0ad8a235042dc364d2c07320c3e1fa8e03a26e63376bd054d6f02c2"
} as const;

type ReleaseAsset = keyof typeof digests;

// Only the engine is a build input. The schema and example are conformance fixtures.
export function releaseAsset(name: ReleaseAsset): Buffer<ArrayBuffer> {
  const cache = join(process.cwd(), "node_modules", ".theme-" + version);
  const path = join(cache, name);
  const cached = existsSync(path);
  const bytes = cached ? readFileSync(path) : execFileSync("curl", [
    "-fsSL", "--retry", "3", `https://github.com/Helms-AI/ferro-theme/releases/download/${version}/${name}`
  ]);
  if (createHash("sha256").update(bytes).digest("hex") !== digests[name]) {
    throw new Error(`SHA-256 mismatch for ${name} from ferro-theme ${version}`);
  }
  if (!cached) {
    mkdirSync(cache, { recursive: true });
    writeFileSync(path, bytes);
  }
  return bytes;
}
