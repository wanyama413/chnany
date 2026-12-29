import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright";
const url = process.env.TEST_URL || "http://127.0.0.1:3000";
const read = async (name) =>
  JSON.parse(await readFile("data/" + name + ".json", "utf8"));
const [meta, posts, members] = await Promise.all(
  ["metadata", "articles", "profiles"].map(read),
);
const paths = [
  ...Object.keys(meta),
  ...posts.map((p) => p.url),
  ...members.map((p) => p.id),
];
const issues = [];
async function verify(path) {
  const res = await fetch(url + path, { redirect: "manual" });
  const text = await res.text();
  if (
    !res.ok ||
    !text.includes("<header") ||
    !text.includes("<footer") ||
    /jquery(?:\.min)?\.js/i.test(text) ||
    text.includes("NEXT_HTTP_ERROR_FALLBACK;404")
  )
    issues.push(path + " status " + res.status);
}
for (let i = 0; i < paths.length; i += 3)
  await Promise.all(paths.slice(i, i + 3).map(verify));
console.log("Page responses checked", paths.length, issues);
assert.deepEqual(issues, []);
for (let path of ["/api/contact", "/api/login"]) {
  const res = await fetch(url + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(res.status, 400);
}
console.log("Invalid submissions rejected");
if (process.argv.includes("--routes")) process.exit(0);
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    page.setDefaultTimeout(60000);
    page.on("pageerror", (e) => issues.push(e.message));
    const go = async (path) => {
      await page.goto(url + path, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1200);
      assert.equal(await page.evaluate(() => Boolean(window.jQuery)), false);
    };
    await go("/");
    await page.waitForSelector(".samar_post_slider_1.swiper-initialized");
    if (width === 390) {
      const menu = page.getByRole("button", { name: "Toggle navigation" });
      await menu.click();
      await page.waitForSelector(".header-nav.show");
      await page.waitForTimeout(800);
      assert.ok(
        (await page.locator('header a[href="/about-us"]').first().boundingBox())
          .x >= 0,
      );
      await page.keyboard.press("Escape");
      await page.waitForSelector(".header-nav.show", { state: "detached" });
    }
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.locator(".scroltop").click();
    await page.waitForFunction(() => window.scrollY === 0);
    console.log("Checking gallery", width);
    await go("/gallery");
    async function clickInView(locator) {
      await locator.evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      await page.waitForTimeout(1000);
      await locator.click();
    }
    const more = page.locator(".gallery-load-more-btn");
    for (let i = 0; i < 2; i++) {
      await clickInView(more.nth(i));
      assert.equal(
        await page.locator(".gallery-items").count(),
        28 + (i === 0 ? 2 : 4),
      );
      await clickInView(more.nth(i));
      assert.equal(await page.locator(".gallery-items").count(), 28);
    }
    await clickInView(page.locator(".gallery-items").first());
    await page.waitForSelector(".fancybox__container");
    const image = page
      .locator(".fancybox__slide.is-selected img.fancybox-image")
      .first();
    const src = await image.getAttribute("src");
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction((s) => {
      const img = document.querySelector(
        ".fancybox__slide.is-selected img.fancybox-image",
      );
      return (
        img?.complete && img.naturalWidth > 0 && img.getAttribute("src") !== s
      );
    }, src);
    await page.locator('button[title="Toggle thumbnails"]').click();
    await page.locator('button[title="Toggle thumbnails"]').click();
    await page.keyboard.press("Escape");
    await page.waitForSelector(".fancybox__container", { state: "detached" });
    console.log("Checking search", width);
    await go("/blog?page=2");
    assert.equal(
      await page.locator(".loadmore-content .dlab-blog").count(),
      24,
    );
    const search = page.locator("input[name=s]").first();
    await search.fill("unburdened");
    await search.press("Enter");
    await page.waitForURL("**/search?s=unburdened");
    await page.waitForSelector(".loadmore-content .dlab-blog");
    await go("/member/82/amy-burrill");
    await page.getByRole("button", { name: "More sharing options" }).click();
    await page.waitForSelector(".more-networks");
    await page.keyboard.press("Escape");
    await page.waitForSelector(".more-networks", { state: "detached" });
    await go("/contact-us");
    await page.locator("#phone").fill("2125550123");
    assert.equal(await page.locator("#phone").inputValue(), "(212) 555-0123");
    await go("/signin");
    await page.getByText("Lost your password?").click();
    await page.waitForURL("**/customer/forget-password");
    console.log("Interactions checked", width, issues);
    await page.close();
  }
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
