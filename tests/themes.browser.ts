import { createHash } from "node:crypto";
import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { chromium, type Page } from "playwright";
import { preview as serve } from "vite";
import { body, catalog, entry, light, preview } from "./fixtures.ts";

async function fits(page: Page): Promise<void> {
  for (const width of [1920, 1440, 1024, 820, 720, 641, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(() =>
      Array.from(document.querySelectorAll("header a, main *, footer a"))
        .filter(el => el.getBoundingClientRect().right > innerWidth + 1)
        .map(el => el.tagName + "." + el.className));
    assert.deepEqual(overflow, [], `Overflow at ${width}px: ${overflow.join(", ")}`);
  }
}

test("gallery, keyboard navigation, specimen, sharing and verified download", async t => {
  const server = await serve({ preview: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.httpServer.close());
  const origin = server.resolvedUrls?.local[0];
  assert.ok(origin);
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(2500);
  let state: "valid" | "offline" | "empty" | "corrupt" = "valid";
  let files = 0;
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/*", route => {
    const url = route.request().url();
    if (!url.startsWith(origin)) return route.abort();
    if (url === origin + "v1/catalog.json") {
      if (state === "offline") return route.fulfill({ status: 503 });
      return route.fulfill({ json: state === "empty" ? { ...catalog, themes: [] } : catalog });
    }
    if (url === origin + entry.path) {
      files++;
      return route.fulfill({ body: state === "corrupt" ? body.replace("Midnight", "Midnighx") : body });
    }
    return route.continue();
  });
  await page.goto(origin + "#/themes");
  const main = page.getByRole("main");
  assert.equal(await main.getByRole("heading", { level: 1 }).innerText(), "Themes");
  assert.equal(await page.locator('nav a[aria-current="page"]').innerText(), "Themes");
  const card = main.getByRole("link", { name: /Midnight/ });
  await card.waitFor();
  assert.equal(files, 0);
  await fits(page);
  await card.press("Enter");
  const download = main.getByRole("link", { name: "Download theme" });
  await download.waitFor();
  assert.equal(page.url(), origin + "#/themes/ada/midnight");
  assert.match(await main.innerText(), /ada/);
  assert.match(await main.innerText(), /CC0-1.0/);
  assert.match(await main.innerText(), new RegExp(preview.accent));
  await main.getByRole("radio", { name: "Dark" }).press("ArrowRight");
  assert.match(await main.innerText(), new RegExp(light.tokens.accent));
  await main.getByRole("radio", { name: "Surface" }).press("Space");
  assert.match(await main.innerText(), new RegExp(light.tokens.bg_surface));
  await fits(page);
  await page.context().grantPermissions(["clipboard-write", "clipboard-read"]);
  await main.getByRole("button", { name: "Copy link" }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), page.url());
  const event = page.waitForEvent("download");
  await download.click();
  const file = await event;
  assert.equal(file.suggestedFilename(), "ada.midnight.ferro-theme.json");
  assert.equal(await readFile(await file.path(), "utf8"), body);
  assert.equal(files, 1);
  await page.locator(".skip-link").press("Enter");
  assert.equal(page.url(), origin + "#/themes/ada/midnight");
  state = "corrupt";
  await page.reload();
  await main.getByText(/couldn.t verify/i).waitFor();
  assert.equal(await download.count(), 0);
  state = "valid";
  await main.getByRole("button", { name: "Try again" }).click();
  await download.waitFor();
  await page.goto(origin + "#/themes/ada/missing");
  await main.getByText(/theme not found/i).waitFor();
  assert.equal(await download.count(), 0);
  assert.equal(files, 3);
  state = "offline";
  await page.goto(origin + "#/themes");
  await main.getByRole("button", { name: "Try again" }).waitFor();
  state = "empty";
  await main.getByRole("button", { name: "Try again" }).click();
  await main.getByText(/no themes yet/i).waitFor();
  assert.deepEqual(errors, []);
});

test("low-contrast themes keep exact swatches and readable controls", async t => {
  const server = await serve({ preview: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.httpServer.close());
  const origin = server.resolvedUrls?.local[0];
  assert.ok(origin);
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 720, height: 820 } });
  const flat = { ...preview, text_primary: preview.bg_surface };
  const bytes = body.replace(preview.text_primary, flat.text_primary);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  await page.route("**/*", route => {
    const url = route.request().url();
    if (!url.startsWith(origin)) return route.abort();
    if (url === origin + "v1/catalog.json") return route.fulfill({
      json: { ...catalog, themes: [{ ...entry, sha256, preview: flat }] }
    });
    if (url === origin + entry.path) return route.fulfill({ body: bytes });
    return route.continue();
  });
  await page.goto(origin + "#/themes/ada/midnight");
  await page.getByRole("radio", { name: "Text", exact: true }).check();
  assert.match(await page.getByRole("main").innerText(), new RegExp(flat.text_primary));
  const [ink, surface] = await page.locator(".color-inspector").evaluate(el => {
    const style = getComputedStyle(el);
    return [style.color, style.backgroundColor];
  });
  assert.notEqual(ink, surface);
  assert.ok(await page.getByRole("link", { name: "Evaluate" }).isVisible());
});
