import { createHash } from "node:crypto";

export const preview = {
  bg_canvas: "#0b0d12", bg_surface: "#131720", text_primary: "#f1f5f9", accent: "#1d4ed8"
} as const;

export const dark = {
  mode: "dark", base: "ferro",
  tokens: { ...preview, accent_fg: "#ffffff", radius_sm: 6, focus_ring: "{accent}" }
} as const;
export const light = {
  mode: "light", base: "paper",
  tokens: { bg_canvas: "#ffffff", bg_surface: "#efefef", text_primary: "#121212", accent: "#2244bb" }
} as const;
export const theme = {
  schema_version: 1, contract_id: "@ferro/theme-schema@1",
  id: "midnight", name: "Midnight", version: "1.0.0", variants: [dark, light]
} as const;
export const body = JSON.stringify(theme);
export const entry = {
  id: "ada.midnight", name: theme.name, author: "ada", publisher: "community",
  description: "Night palette", license: "CC0-1.0", version: theme.version, modes: ["dark", "light"],
  sha256: createHash("sha256").update(body).digest("hex"),
  size: Buffer.byteLength(body), path: "v1/themes/ada/midnight/1.0.0/theme.ferro-theme.json", preview
} as const;
export const catalog = { schema_version: 1, revision: 1, themes: [entry] } as const;
