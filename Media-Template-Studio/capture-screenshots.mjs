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
  await page.route("**/_vercel/insights/script.js", route =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "/* static Pages preview: analytics disabled */" })
  );
  const pageErrors = [];
  const consoleErrors = [];
  const localErrors = [];
  const failedRequests = [];

  page.on("pageerror", error => pageErrors.push(String(error).slice(0, 700)));
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text().slice(0, 700));
  });
  page.on("requestfailed", request => {
    failedRequests.push({
      url: request.url(),
      error: request.failure()?.errorText || "request failed"
    });
  });
  page.on("response", response => {
    try {
      const parsed = new URL(response.url());
      if (parsed.hostname === "127.0.0.1" && response.status() >= 400 &&
          !parsed.pathname.startsWith("/_vercel/")) {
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
        return document.querySelector("#root .tpl") ||
          document.querySelector("#root .preview-error");
      }, null, { timeout: 15000 });

      const previewError = await page.locator("#root .preview-error").count();
      if (previewError) {
        const errorText = await page.locator("#root .preview-error").innerText();
        throw new Error("React component renderer failed: " + errorText);
      }

      const canvas = page.locator("#root .tpl").first();
      const bounds = await canvas.boundingBox();
      if (!bounds || bounds.width <= 0 || bounds.height <= 80) {
        throw new Error("React template canvas is not visibly rendered.");
      }
    } else if (item.kind === "project") {
      await page.waitForFunction(() => {
        const root = document.querySelector("#__next") || document.querySelector("#root") ||
          document.querySelector("main") || document.body;
        return root && root.children.length > 0 && root.getBoundingClientRect().height > 80;
      }, null, { timeout: 15000 });
    }

    await page.waitForTimeout(500);
    const bodyText = await page.locator("body").innerText().catch(() => "");
    if (/Template preview unavailable|Internal Server Error|Cannot GET|404 Not Found|Application error|تعذّر تحميل معاينة القالب/i.test(bodyText)) {
      throw new Error("Preview rendered an error page: " + bodyText.slice(0, 250));
    }

    const badImages = await page.locator("img").evaluateAll(images => images
      .filter(img => img.currentSrc && img.currentSrc.startsWith("http://127.0.0.1") &&
        img.complete && img.naturalWidth === 0)
      .map(img => img.currentSrc));

    if (localErrors.length) {
      throw new Error("Local resources returned HTTP errors: " + JSON.stringify(localErrors.slice(0, 10)));
    }
    if (badImages.length) {
      throw new Error("Broken local images: " + JSON.stringify(badImages.slice(0, 10)));
    }
    const recoverableHydrationWarnings = pageErrors.filter(message =>
      /Minified React error #418/.test(message)
    );
    const fatalPageErrors = pageErrors.filter(message =>
      !/Minified React error #418/.test(message)
    );
    if (fatalPageErrors.length) {
      throw new Error("Runtime exceptions: " + fatalPageErrors.slice(0, 4).join(" | "));
    }
    if (consoleErrors.length) {
      throw new Error("Browser console errors: " + consoleErrors.slice(0, 4).join(" | "));
    }

    const visible = await page.locator("body").evaluate((body, kind) => {
      const rect = body.getBoundingClientRect();
      const textLength = (body.innerText || "").trim().length;
      const media = [...body.querySelectorAll("img,video,canvas,svg,[role=img]")].some(element => {
        const box = element.getBoundingClientRect();
        if (box.width < 24 || box.height < 24) return false;
        if (element instanceof HTMLImageElement) return element.complete && element.naturalWidth > 0;
        if (element instanceof HTMLVideoElement) return element.readyState >= 2;
        return true;
      });

      // Image-only project previews can have a valid full-size canvas before lazy images finish decoding.
      const projectRoot = document.querySelector("#__next") || document.querySelector("#root") ||
        document.querySelector("main");
      const projectCanvas = kind === "project" && projectRoot &&
        projectRoot.children.length > 0 &&
        projectRoot.getBoundingClientRect().height > 80 &&
        projectRoot.getBoundingClientRect().width > 80;

      return body.children.length > 0 && rect.width > 0 && rect.height > 80 &&
        (textLength > 20 || media || projectCanvas);
    }, item.kind);
    if (!visible) throw new Error("Preview is visually empty or did not recover after hydration.");

    if (recoverableHydrationWarnings.length) {
      item.previewWarnings = recoverableHydrationWarnings.slice(0, 3);
      console.warn("PREVIEW_RECOVERED_HYDRATION " + item.id);
    } else {
      delete item.previewWarnings;
    }

    const output = path.join(screenshots, item.id + ".png");
    await page.screenshot({ path: output, fullPage: false, animations: "disabled", timeout: 15000 });
    item.screenshot = "screenshots/" + item.id + ".png";
    item.screenshotStatus = "captured";
    item.previewStatus = "verified";
    captured++;
    console.log("PREVIEW_OK " + item.id);
  } catch (error) {
    const diagnostics = {
      pageErrors: pageErrors.slice(0, 4),
      consoleErrors: consoleErrors.slice(0, 4),
      localErrors: localErrors.slice(0, 8),
      failedRequests: failedRequests.slice(0, 6)
    };
    failures.push({
      index: i + 1,
      id: item.id,
      kind: item.kind,
      url,
      error: String(error).slice(0, 1200),
      diagnostics
    });
    item.screenshot = "";
    item.screenshotStatus = "failed";
    item.previewStatus = "failed";
    console.error("PREVIEW_FAILED " + item.id + " " + String(error).slice(0, 900));
    console.error("PREVIEW_DIAGNOSTICS " + item.id + " " + JSON.stringify(diagnostics));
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
  recoverableHydrationWarnings: catalog.filter(item => item.previewWarnings?.length).length,
  failures
};
fs.writeFileSync(path.join(gallery, "SCREENSHOT_REPORT.json"), JSON.stringify(report, null, 2), "utf8");
await context.close();
await browser.close();
console.log(JSON.stringify(report, null, 2));
if (failures.length || captured !== catalog.length) process.exitCode = 1;
