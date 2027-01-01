import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const gallery = path.join(root, "Media-Template-Studio");
const catalogPath = path.join(gallery, "public", "catalog.json");
const screenshots = path.join(gallery, "public", "screenshots");
fs.mkdirSync(screenshots, { recursive: true });
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1600, height: 1200 },
  deviceScaleFactor: 1,
  ignoreHTTPSErrors: true
});
const failures = [];
let captured = 0;

function getUrl(item) {
  if (!item.preview) throw new Error("No preview route in catalog.");
  if (item.kind === "html") return "http://127.0.0.1:4173/" + item.preview.replace(/^\.\//, "");
  if (item.kind === "project") return "http://127.0.0.1:4173/Media-player-parts/" + item.preview;
  return "http://127.0.0.1:4173/Media-Template-Studio/public/" + item.preview;
}

for (let i = 0; i < catalog.length; i++) {
  const item = catalog[i];
  const url = getUrl(item);
  const page = await context.newPage();
  const pageErrors = [];
  const localErrors = [];
  page.on("pageerror", error => pageErrors.push(String(error).slice(0, 500)));
  page.on("response", response => {
    try {
      const parsed = new URL(response.url());
      if (parsed.hostname === "127.0.0.1" && response.status() >= 400) {
        localErrors.push({ status: response.status(), url: response.url() });
      }
    } catch {}
  });

  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
    if (!response || response.status() >= 400) {
      throw new Error("HTTP status " + (response ? response.status() : "no response"));
    }
    await page.locator("body").waitFor({ state: "attached", timeout: 5000 });

    if (item.kind === "react") {
      await page.waitForFunction(() => {
        const canvas = document.querySelector("#root .tpl");
        if (!canvas) return false;
        const rect = canvas.getBoundingClientRect();
        return rect.width > 0 && rect.height > 80;
      }, null, { timeout: 20000 });
    } else if (item.kind === "project") {
      await page.waitForFunction(() => {
        const root = document.querySelector("#__next") || document.querySelector("#root") ||
          document.querySelector("main") || document.body;
        return root && root.children.length > 0 && root.getBoundingClientRect().height > 80;
      }, null, { timeout: 15000 });
    }

    await page.waitForTimeout(300);
    const text = await page.locator("body").innerText().catch(() => "");
    if (/Template preview unavailable|Internal Server Error|Cannot GET|404 Not Found|Application error|تعذّر تحميل معاينة القالب/i.test(text)) {
      throw new Error("Preview rendered an error page: " + text.slice(0, 250));
    }
    const badImages = await page.locator("img").evaluateAll(images => images
      .filter(img => img.currentSrc && img.currentSrc.startsWith("http://127.0.0.1") &&
        img.complete && img.naturalWidth === 0)
      .map(img => img.currentSrc));
    if (localErrors.length) {
      throw new Error("Local resources returned HTTP errors: " + JSON.stringify(localErrors.slice(0, 8)));
    }
    if (badImages.length) {
      throw new Error("Broken local images: " + JSON.stringify(badImages.slice(0, 8)));
    }
    if (pageErrors.length) {
      throw new Error("Runtime exception: " + pageErrors.slice(0, 3).join(" | "));
    }

    const visible = await page.locator("body").evaluate(body => {
      const rect = body.getBoundingClientRect();
      return body.children.length > 0 && rect.width > 0 && rect.height > 80;
    });
    if (!visible) throw new Error("Preview is visually empty.");

    const output = path.join(screenshots, item.id + ".png");
    await page.screenshot({ path: output, fullPage: false, animations: "disabled", timeout: 15000 });
    item.screenshot = "screenshots/" + item.id + ".png";
    item.screenshotStatus = "captured";
    item.previewStatus = "verified";
    captured++;
    console.log("PREVIEW_OK " + item.id);
  } catch (error) {
    failures.push({ index: i + 1, id: item.id, kind: item.kind, url, error: String(error).slice(0, 1500) });
    item.screenshot = "";
    item.screenshotStatus = "failed";
    item.previewStatus = "failed";
    console.error("PREVIEW_FAILED " + item.id + " " + String(error).slice(0, 1000));
  } finally {
    await page.close();
  }
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), "utf8");
const report = {
  catalogEntries: catalog.length,
  screenshotsCaptured: captured,
  livePreviewsVerified: catalog.filter(item => item.previewStatus === "verified").length,
  previewFailures: failures.length,
  failures
};
fs.writeFileSync(path.join(gallery, "SCREENSHOT_REPORT.json"), JSON.stringify(report, null, 2), "utf8");
await context.close();
await browser.close();
console.log(JSON.stringify(report, null, 2));
if (failures.length || captured !== catalog.length) process.exitCode = 1;
