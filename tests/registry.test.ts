import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { themeRegistry, type Registry } from "../src/theme/registry.ts";
import { body, catalog, dark, entry, light, preview, theme } from "./fixtures.ts";

const signal = new AbortController().signal;
function fixture(data: object = catalog, file: string = body): Registry {
  return themeRegistry(undefined, async url =>
    String(url) === "/v1/catalog.json" ? Response.json(data) : new Response(file));
}
async function verify(data: object, overrides: object = {}): Promise<Awaited<ReturnType<Registry["download"]>>> {
  const bytes = JSON.stringify(data);
  const listing = { ...entry, size: Buffer.byteLength(bytes),
    sha256: createHash("sha256").update(bytes).digest("hex"), ...overrides };
  const client = fixture({ ...catalog, themes: [listing] }, bytes);
  const [item] = await client.catalog(signal);
  assert.ok(item);
  return client.download(item, signal);
}

test("same-origin catalog and explicit registry prefix both use public GETs", async () => {
  for (const base of [undefined, "", "https://registry.example/public/"]) {
    const requests: string[] = [];
    const client = themeRegistry(base, async (url, options) => {
      assert.equal(options?.credentials, "omit");
      assert.equal(options?.redirect, "error");
      assert.equal(options.signal, signal);
      requests.push(String(url));
      return requests.length === 1 ? Response.json(catalog) : new Response(body);
    });
    const [item] = await client.catalog(signal);
    assert.deepEqual(item, entry);
    const result = await client.download(item, signal);
    assert.equal(await result.file.text(), body);
    assert.equal(result.variants[0]?.tokens.focus_ring, preview.accent);
    assert.deepEqual(requests, ["v1/catalog.json", entry.path].map(path => (base || "/") + path));
  }
});
test("empty is distinct from offline, invalid, or ambiguous catalogs", async () => {
  assert.deepEqual(await fixture({ ...catalog, themes: [] }).catalog(signal), []);
  await assert.rejects(themeRegistry(undefined, async () => new Response(null, { status: 503 })).catalog(signal));
  for (const data of [{}, { ...catalog, revision: -1 }, { ...catalog, schema_version: 2 },
    { ...catalog, themes: [entry, entry] }]) {
    await assert.rejects(fixture(data).catalog(signal));
  }
});
test("rejects unsafe metadata, noncanonical paths, and invalid previews", async () => {
  for (const change of [
    { path: "https://elsewhere.example" }, { path: "../" + entry.path }, { author: "bob" },
    { author: "../../ada" }, { license: "private" }, { publisher: "pending" }, { id: "ada.Midnight" },
    { version: "01.0.0" }, { modes: ["dark", "dark"] }, { size: 262145 }, { size: 0 }, { sha256: "bad" },
    { preview: { ...preview, accent: "url(//example.org)" } }, { preview: { ...preview, css: "inherit" } }
  ]) {
    await assert.rejects(fixture({ ...catalog, themes: [{ ...entry, ...change }] }).catalog(signal), JSON.stringify(change));
  }
});
test("verifies exact bytes, including multibyte text, and never trusts a declared length", async () => {
  await assert.rejects(fixture(catalog, body + " ").download(entry, signal));
  await assert.rejects(fixture(catalog, body.slice(1)).download(entry, signal));
  await assert.rejects(fixture(catalog, body.replace("Midnight", "MIdnight")).download(entry, signal));
  const result = await verify({ ...theme, name: "Étoile" }, { name: "Étoile" });
  assert.equal(result.file.size, Buffer.byteLength(await result.file.text()));
});
test("binds the verified package to the approved identity, modes, preview and strict v1 schema", async () => {
  for (const change of [
    { id: "other" }, { name: "Other" }, { version: "1.0.1" }, { schema_version: 2 }, { contract_id: "other" },
    { script: "run" }, { variants: [] }, { variants: [dark] }, { variants: [dark, dark] },
    { variants: [{ ...dark, base: "paper" }, light] }, { variants: [{ ...dark, css: "" }, light] },
    { variants: [{ ...dark, tokens: { accent: "#123456" } }, light] }
  ]) {
    await assert.rejects(verify({ ...theme, ...change }), JSON.stringify(change));
  }
});
test("supports partial overrides, typed references and the extra token families", async () => {
  const tokens = { accent: preview.accent, chart_series_8: "{accent}", terminal_ansi_cyan: "{chart_series_8}",
    atom_button_radius_px: 24, dur_fast_ms: 5000, space_sm: 128, font_sans: "My Font_2-Bold" };
  const result = await verify({ ...theme, variants: [{ ...dark, tokens }, light,
    { mode: "high-contrast", base: "high-contrast", tokens: {} }] }, { modes: ["dark", "light", "high-contrast"] });
  assert.equal(result.variants[0]?.tokens.terminal_ansi_cyan, preview.accent);
});
test("rejects unsafe and unknown values even in a variant outside the preview", async () => {
  for (const tokens of [
    { custom: "#112233" }, { accent: "red" }, { accent: "url(x)" }, { font_sans: "A; color:red" },
    { font_mono: "A".repeat(65) }, { radius_sm: 25 }, { space_lg: -1 }, { dur_slow_ms: 5001 },
    { atom_input_radius_px: 1.5 }, { accent: "{danger}" }, { accent: "{accent}" },
    { accent: "{danger}", danger: "{accent}" }, { accent: "{font_sans}", font_sans: "Sans" },
    { radius_sm: "{space_md}", space_md: 42 }, { terminal_bg: "#fff" }, { chart_series_9: "#112233" }
  ]) {
    await assert.rejects(verify({ ...theme, variants: [dark, { ...light, tokens }] }), JSON.stringify(tokens));
  }
});

test("rejects unvalidated download locations and excessive allocations before fetching", async () => {
  let requests = 0;
  const client = themeRegistry(undefined, async () => {
    requests++;
    return new Response(body);
  });
  await assert.rejects(client.download({ ...entry, path: "../private.json" }, signal));
  await assert.rejects(client.download({ ...entry, size: 262145 }, signal));
  assert.equal(requests, 0);
});

test("released schema excludes empty slug segments, padded names and invalid family names", async () => {
  for (const slug of ["-night", "night-", "late--night"]) {
    const item = { ...entry, id: "ada." + slug, path: entry.path.replace("midnight", slug) };
    await assert.rejects(fixture({ ...catalog, themes: [item] }).catalog(signal), slug);
  }
  for (const name of [" Night", "Night "]) {
    await assert.rejects(fixture({ ...catalog, themes: [{ ...entry, name }] }).catalog(signal), name);
  }
  for (const family of [" Font", "Font ", "42", "_-"]) {
    const tokens = { font_sans: family };
    await assert.rejects(verify({ ...theme, variants: [dark, { ...light, tokens }] }), family);
  }
});
