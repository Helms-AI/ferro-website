import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { test } from "node:test";
import { chromium } from "playwright";
import { preview as serve } from "vite";
import { entry, preview, theme } from "./fixtures.ts";
import { releaseAsset } from "../tools/theme-release.ts";

const output = resolve(process.env.GALLERY_DIR ?? "dist-gallery");
const recipe = JSON.stringify({ ...theme, id: "obsidian", name: "Obsidian",
  variants: [{ mode: "dark", base: "obsidian", tokens: {} }] });
const obsidian = { bg_canvas: "#0b0f17", bg_surface: "#121826", text_primary: "#e6edf3", accent: "#38bdf8" };
const midnight = releaseAsset("midnight.ferro-theme.json").toString("utf8");

function digest(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

test("only gallery assets are present in the static directory", async () => {
  const paths = await readdir(output, { recursive: true });
  for (const path of paths) {
    assert.match(path, /^(index\.html|assets|assets\/[a-zA-Z0-9_-]+\.(js|css))$/);
    if (path !== "assets") {
      assert.doesNotMatch(await readFile(resolve(output, path), "utf8"),
        /fonts\.google|github\.com\/Helms-AI|\/media\/|\/Users\/|killacoda|Systems speed|ada\.midnight|Night palette/);
    }
  }
});

test("standalone root, filtered selection, empty base recipe, released Midnight and invalid packages", async t => {
  const server = await serve({ configFile: false, build: { outDir: output }, preview: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.httpServer.close());
  const origin = server.resolvedUrls?.local[0];
  assert.ok(origin);
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(3000);
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  const base = { ...entry, name: "Obsidian", id: "ada.obsidian", path: entry.path.replace("midnight", "obsidian"),
    modes: ["dark"], size: Buffer.byteLength(recipe), sha256: digest(recipe), preview: obsidian };
  let file = midnight;
  await page.route("**/*", route => {
    const url = route.request().url();
    if (!url.startsWith(origin)) { errors.push(url); return route.abort(); }
    const path = url.slice(origin.length);
    if (path.startsWith("v1/")) requests.push(path);
    if (path === "v1/catalog.json") {
      const published = { ...entry, modes: ["dark", "light", "high-contrast"], preview,
        size: Buffer.byteLength(file), sha256: digest(file) };
      return route.fulfill({ json: { schema_version: 1, revision: 3, themes: [base, published] } });
    }
    if (path === entry.path || path === base.path) return route.fulfill({ body: path === entry.path ? file : recipe });
    return route.continue();
  });
  await page.goto(origin);
  const main = page.getByRole("main");
  assert.equal(await main.getByRole("heading", { level: 1 }).innerText(), "Themes");
  const filter = main.getByRole("combobox", { name: "Mode" });
  await filter.selectOption("light");
  const baseLink = main.getByRole("link", { name: /Obsidian/ });
  assert.equal(await baseLink.count(), 0);
  await filter.selectOption("all");
  assert.deepEqual(requests, ["v1/catalog.json"]);
  await baseLink.press("Enter");
  const download = main.getByRole("link", { name: "Download theme" });
  await download.waitFor();
  assert.match(await main.innerText(), /#38bdf8/);
  await main.getByRole("link", { name: "All themes" }).click();
  await main.getByRole("link", { name: /Midnight/ }).press("Enter");
  await download.waitFor();
  assert.equal(page.url(), origin + "#/themes/ada/midnight");
  await main.getByRole("radio", { name: "Dark" }).press("ArrowRight");
  await main.getByRole("radio", { name: "Canvas" }).check();
  assert.match(await main.innerText(), /#f8fafc/);
  await main.getByRole("radio", { name: "Light" }).press("ArrowRight");
  await main.getByRole("radio", { name: "Accent" }).check();
  assert.match(await main.innerText(), /#ffd400/);
  for (const width of [320, 390, 820, 1440]) {
    await page.setViewportSize({ width, height: 820 });
    assert.ok(await page.evaluate(() => Array.from(document.querySelectorAll("main *, header *"))
      .every(el => el.getBoundingClientRect().right <= innerWidth + 1)));
  }
  const event = page.waitForEvent("download");
  await download.click();
  const saved = await event;
  assert.equal(saved.suggestedFilename(), "ada.midnight.ferro-theme.json");
  assert.equal(await readFile(await saved.path(), "utf8"), midnight);
  await page.context().grantPermissions(["clipboard-write", "clipboard-read"]);
  await main.getByRole("button", { name: "Copy link" }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), page.url());
  await page.reload();
  await download.waitFor();
  for (file of [midnight.replace('"radius_sm": 6', '"radius_sm": 6, "terminal_selection_bg":"#f1f5f9"'),
    midnight.replace('"tokens": {}', '"tokens": {"text_primary":"#000000"}'),
    midnight.replace('"name":', '"name":"duplicate","name":')]) {
    await page.reload();
    await main.getByRole("alert").or(download).waitFor();
    assert.equal(await download.count(), 0);
    assert.match(await main.getByRole("alert").innerText(), /couldn.t verify/i);
  }
  assert.deepEqual(errors, []);
});
