import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const origin = process.env.TEST_URL || "http://127.0.0.1:3000";
const read = (n) => JSON.parse(fs.readFileSync("data/" + n + ".json", "utf8"));
const paths = [
  ...Object.keys(read("metadata")),
  ...read("articles").map((p) => p.url),
  ...read("profiles").map((p) => p.id),
];
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
// Isolate server-rendered structure and local CSS from remote media and scripts.
const p = await browser.newPage({ javaScriptEnabled: false });
await p.route("**/*", (r) =>
  ["image", "media"].includes(r.request().resourceType()) ||
  !r
    .request()
    .url()
    .startsWith(origin + "/")
    ? r.abort()
    : r.continue(),
);
const issues = [];
try {
  for (let path of paths) {
    const response = await p.goto(origin + path, {
      waitUntil: "load",
      timeout: 25000,
    });
    assert.equal(response.status(), 200, path);
    for (let width of [390, 1440]) {
      await p.setViewportSize({ width, height: 850 });
      const state = await p.evaluate(() => ({
        width: document.body.scrollWidth,
        main: document.querySelector(".page-content")?.innerText.trim().length,
        nav: document.querySelector("header")?.offsetHeight,
        footer: document.querySelector("footer")?.offsetHeight,
      }));
      if (state.width > width + 2 || !state.main || !state.nav || !state.footer)
        issues.push({ width, path, state });
    }
  }
  console.log("Checked", paths.length, "routes at both widths", issues);
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
