import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
const loadBrowser = createRequire(import.meta.url);
const { chromium } = loadBrowser(process.env.PLAYWRIGHT_MODULE || "playwright");

const base = process.env.SEO_TEST_URL || "http://localhost:3100";
async function main() {
  const browser = await chromium.launch({ headless: true, ...(process.env.SEO_BROWSER_CHANNEL ? { channel: process.env.SEO_BROWSER_CHANNEL } : {}) });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    let whatsapp = "";
    let submitted = 0;
    await context.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === "wa.me") { whatsapp = url.href; await route.fulfill({ status: 200, contentType: "text/html", body: "WhatsApp handoff intercepted for testing" }); }
      else if (url.hostname === "formspree.io") { submitted++; await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); }
      else if (url.origin !== new URL(base).origin) await route.abort();
      else await route.continue();
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => { errors.push(error.message); console.error("BROWSER ERROR:", error.message); });
    let urls = [];
    if (!process.env.SEO_CONTACT_ONLY) {
    const sitemapResponse = await page.request.get(`${base}/sitemap.xml`);
    assert.equal(sitemapResponse.status(), 200);
    const sitemap = await sitemapResponse.text();
    urls = await page.evaluate((xml) => [...new DOMParser().parseFromString(xml, "application/xml").querySelectorAll("loc")].map((node) => node.textContent), sitemap);
    assert.equal(urls.length, new Set(urls).size);
    assert.ok(urls.length >= 23);
    const titles = new Set();
    for (const url of urls) {
      assert.equal(new URL(url).origin, "https://www.kalyanicare.com");
      const pathname = new URL(url).pathname;
      const response = await page.goto(`${base}${pathname}`, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, pathname);
      assert.equal(await page.locator("h1").count(), 1, `${pathname}: one H1`);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      assert.equal(new URL(canonical).href, new URL(url).href, `${pathname}: canonical`);
      const robotsTag = page.locator('meta[name="robots"]');
      if (await robotsTag.count()) assert.ok(!(await robotsTag.getAttribute("content")).includes("noindex"));
      assert.ok(await page.locator('meta[name="description"]').getAttribute("content"));
      const title = await page.title();
      assert.ok(!titles.has(title), `duplicate title: ${title}`);
      titles.add(title);
      const badLinks = await page.locator('a[href*="nanny-service-in-baner"], a[href*="bhumkar-chowk"], a[href*="babysitting-in-"]').count();
      assert.equal(badLinks, 0, `${pathname}: retired links`);
      console.log(`OK ${pathname}`);
    }
    for (const pathname of ["/nanny-service-in-baner", "/nanny-service-in-bhumkar-chowk", "/babysitting-in-wakad", "/nanny-service-in-unpublished", "/services/house-cleaning", "/nanny-care/not-published"]) {
      assert.equal((await page.request.get(base + pathname)).status(), 404, pathname);
    }
    const robots = await (await page.request.get(`${base}/robots.txt`)).text();
    assert.ok(robots.includes("https://www.kalyanicare.com/sitemap.xml"));
    await fs.mkdir(path.resolve(".local/seo"), { recursive: true });
    for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      for (const pathname of ["/areas/411057", "/nanny-service-in-wakad", "/nanny-care/infant-care"]) {
        await page.goto(base + pathname, { waitUntil: "networkidle" });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${pathname}: horizontal overflow at ${viewport.width}`);
        const broken = await page.locator("main img").evaluateAll((images) => images.filter((image) => !image.complete || !image.naturalWidth).map((image) => image.src));
        assert.deepEqual(broken, []);
        const headingBox = await page.locator("h1").boundingBox();
        assert.ok(headingBox && headingBox.y > 85, `${pathname}: heading under fixed nav`);
        await page.screenshot({ path: `.local/seo/${pathname.replaceAll("/", "_")}-${viewport.width}.png`, fullPage: true });
      }
    }
    await page.goto(`${base}/areas/411057`);
    await page.getByRole("searchbox").fill("Blue Ridge");
    await page.getByRole("status").filter({ hasText: "1 matching areas" }).waitFor();
    await page.getByRole("searchbox").fill("unknown society");
    await page.getByText("Society not listed?").waitFor();
    }
    await page.goto(`${base}/nanny-service-in-wakad`, { waitUntil: "networkidle" });
    const events = [];
    page.on("console", (message) => {
      if (message.text().startsWith("SEO_EVENT:")) events.push(JSON.parse(message.text().slice("SEO_EVENT:".length)));
    });
    await page.evaluate(() => { window.gtag = (...args) => console.log("SEO_EVENT:" + JSON.stringify(args)); });
    await page.getByLabel("Society or building").fill("QA society");
    await page.getByLabel("Home PIN code").fill("411045");
    await page.getByLabel("Child's age", { exact: true }).selectOption("1-3 years");
    await page.getByLabel("Hours and weekdays").fill("Mon-Fri 9 am to 5 pm");
    await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
    await page.getByRole("alert").filter({ hasText: "411057" }).waitFor();
    assert.equal(whatsapp, "");
    await page.getByLabel("Home PIN code").fill("411057");
    await page.getByRole("button", { name: "Continue on WhatsApp" }).click();
    await page.waitForURL("https://wa.me/**");
    const handoff = new URL(whatsapp);
    assert.equal(handoff.pathname, "/919172475977");
    assert.ok(handoff.searchParams.get("text").includes("QA society"));
    assert.ok(handoff.searchParams.get("text").includes("/nanny-service-in-wakad"));
    assert.ok(events.some((event) => event[1] === "enquiry_handoff"));
    assert.ok(!JSON.stringify(events).includes("QA society"));
    await page.goto(base, { waitUntil: "networkidle" });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.locator("header").getByRole("link", { name: "Book a Nanny", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor({ state: "visible" });
    await dialog.getByLabel("Your Name").fill("QA Test");
    await dialog.getByLabel("WhatsApp / Phone").fill("9999999999");
    await dialog.getByLabel("Home PIN code").fill("411045");
    await dialog.getByLabel("Child's age and care hours").fill("2 years, weekdays");
    await dialog.getByRole("button", { name: "Send Enquiry" }).click();
    assert.equal(submitted, 0);
    await dialog.getByLabel("Home PIN code").fill("411057");
    await dialog.getByRole("button", { name: "Send Enquiry" }).click();
    await dialog.getByText("Enquiry Received!").waitFor();
    assert.equal(submitted, 1);
    assert.deepEqual(errors, []);
    console.log(process.env.SEO_CONTACT_ONLY ? "PASS: PIN validation, WhatsApp attribution and mocked form submission. No real enquiries sent." : `PASS: ${urls.length} sitemap pages; 6 retired/unknown routes; desktop/mobile layouts; search; PIN validation; WhatsApp attribution; mocked form submission. No real enquiries sent.`);
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
