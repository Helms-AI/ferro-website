import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { chromium } from "playwright";
import { preview as serve } from "vite";

test("the built site shows its version in the footer and in version.json", async t => {
  const version = readFileSync("VERSION", "utf8").trim();
  const server = await serve({ preview: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.httpServer.close());
  const origin = server.resolvedUrls?.local[0];
  assert.ok(origin);
  const answer: unknown = await (await fetch(new URL("version.json", origin))).json();
  assert.deepEqual(answer, { version });
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.goto(origin);
  assert.equal(await page.locator("footer .footer-meta").innerText(), `Version ${version}`);
});
