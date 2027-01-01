import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const data = JSON.parse(fs.readFileSync(path.join(root, "data/templates.json"), "utf8"));
const out = path.join(root, "assets/previews");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const missing = [];
let ok = 0;

for (const item of data.templates) {
  const target = path.join(out, item.id + ".jpg");
  const page = await browser.newPage({ viewport: { width: 1440, height: 980 }, deviceScaleFactor: 1 });
  try {
    const url = new URL(item.preview, "http://127.0.0.1:4173/").toString();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(item.previewMode === "collection" ? 1800 : 1100);
    if (item.previewMode === "collection") {
      await page.locator("body").screenshot({ path: target, type: "jpeg", quality: 78 });
    } else {
      await page.screenshot({ path: target, type: "jpeg", quality: 78, fullPage: false });
    }
    ok++;
  } catch (error) {
    missing.push({ id: item.id, error: String(error).slice(0, 260) });
    console.error("PREVIEW_FAILED", item.id, String(error).slice(0, 260));
  } finally {
    await page.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(out, "_capture-report.json"), JSON.stringify({ total: data.templates.length, captured: ok, missing }, null, 2));
console.log(JSON.stringify({ total: data.templates.length, captured: ok, missing: missing.length }));
