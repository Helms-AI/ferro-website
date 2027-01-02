import { createHash } from "node:crypto";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import { themeEngine } from "../src/theme/engine.ts";
import { themeRegistry } from "../src/theme/registry.ts";
import { InvalidTheme, parsePackage, type Variant } from "../src/theme/schema.ts";
import { releaseAsset } from "../tools/theme-release.ts";
import { entry, dark, light, theme } from "./fixtures.ts";

function field(source: unknown, key: string): unknown {
  assert.ok(typeof source === "object" && source && key in source);
  return Reflect.get(source, key);
}

test("all 67 released token fields match their literal types and integer bounds", () => {
  const schema: unknown = JSON.parse(releaseAsset("theme-v1.schema.json").toString("utf8"));
  const properties = field(field(field(schema, "$defs"), "tokens"), "properties");
  assert.ok(properties && typeof properties === "object");
  const keys = Object.keys(properties);
  assert.equal(keys.length, 67);
  for (const key of keys) {
    const choices = field(field(properties, key), "oneOf");
    const alias = field(field(choices, "1"), "$ref");
    const number = alias === "#/$defs/integerAlias";
    const value = number ? field(field(choices, "0"), "maximum")
      : alias === "#/$defs/fontAlias" ? "Ferro UI" : "#abc123";
    const parse = (token: unknown) => parsePackage({ ...theme, variants: [dark, { ...light, tokens: { [key]: token } }] }, entry);
    assert.deepEqual(parse(value)[1]?.tokens, { [key]: value }, key);
    assert.throws(() => parse(typeof value === "number" ? value + 1 : 2), key);
  }
});


test("a verified release with inherited secondary colors is resolved through the engine", async () => {
  const bytes = releaseAsset("midnight.ferro-theme.json");
  const item = { ...entry, modes: ["dark", "light", "high-contrast"], size: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex") } as const;
  const client = themeRegistry(undefined, async () => new Response(bytes), themeEngine(releaseAsset("theme.wasm")));
  const result = await client.download(item, new AbortController().signal);
  assert.equal(result.variants[1]?.preview?.bg_canvas, "#f8fafc");
  assert.equal(result.variants[2]?.preview?.accent, "#ffd400");
});

const unreadable: ReadonlyArray<readonly [string, Variant["tokens"]]> = [
  ["selected terminal text", { terminal_selection_bg: "#f1f5f9" }],
  ["muted terminal text", { terminal_ansi_muted: "#0b0d12" }],
  ["chart ticks on the surface", { chart_tick: "#131720" }],
  ["primary text on elevated panels", {
    text_primary: "#999999", bg_elevated: "#565656", text_muted: "#ffffff", chart_tooltip_fg: "#ffffff"
  }],
  ["muted text on the surface", { text_muted: "#767676", bg_elevated: "#000000" }]
];

for (const [role, tokens] of unreadable) {
  test(`the engine rejects unreadable ${role} even outside the first variant`, async () => {
    const engine = themeEngine(releaseAsset("theme.wasm"));
    const invalid = { mode: "dark", base: "ferro", tokens } as const;
    const valid = { mode: "light", base: "paper", tokens: {} } as const;
    for (const variants of [[invalid], [valid, invalid]]) {
      const bytes = new TextEncoder().encode(JSON.stringify({ ...theme, variants }));
      await assert.rejects(engine(bytes), InvalidTheme);
    }
  });
}

test("the released engine accepts all seven built-in recipes without token overrides", async () => {
  const engine = themeEngine(releaseAsset("theme.wasm"));
  const bases = {
    dark: ["ferro", "obsidian", "cobalt"],
    light: ["ferro-light", "paper", "cobalt-light"],
    "high-contrast": ["high-contrast"]
  };
  for (const [mode, names] of Object.entries(bases)) {
    for (const base of names) {
      const source = JSON.stringify({ ...theme, variants: [{ mode, base, tokens: {} }] });
      const palette = await engine(new TextEncoder().encode(source));
      assert.notEqual(palette.bg_canvas, palette.text_primary, base);
    }
  }
  await assert.rejects(engine(new Uint8Array(262145)));
});
