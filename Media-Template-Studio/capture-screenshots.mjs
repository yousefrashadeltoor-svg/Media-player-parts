import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const gallery = path.join(root, "Media-Template-Studio");
const catalogPath = path.join(gallery, "public", "catalog.json");
const screenshots = path.join(gallery, "public", "screenshots");
fs.mkdirSync(screenshots, {recursive:true});
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const browser = await chromium.launch({headless:true});
const failures = [];
let captured = 0;

for (const item of catalog) {
  if (!item.preview || item.kind === "source-project") continue;
  const page = await browser.newPage({viewport:{width:1600,height:1200},deviceScaleFactor:1});
  let url = "";
  if (item.kind === "html") {
    const relative = item.preview.replace(/^\.\.\//, "");
    url = "http://127.0.0.1:4173/" + relative;
  } else if (item.kind === "react") {
    url = "http://127.0.0.1:4173/Media-Template-Studio/public/" + item.preview;
  } else {
    url = "http://127.0.0.1:4173/Media-Template-Studio/public/" + item.preview;
  }
  try {
    await page.goto(url, {waitUntil:"domcontentloaded",timeout:30000});
    await page.waitForTimeout(900);
    const errorText = await page.locator("body").innerText().catch(() => "");
    if (/Internal Server Error|Cannot GET|404 Not Found/i.test(errorText)) {
      throw new Error("Preview route returned an error page");
    }
    const output = path.join(screenshots, item.id + ".png");
    await page.screenshot({path:output,fullPage:true,animations:"disabled"});
    item.screenshot = "screenshots/" + item.id + ".png";
    item.screenshotStatus = "captured";
    captured++;
  } catch (error) {
    item.screenshot = "";
    item.screenshotStatus = "failed";
    failures.push({id:item.id,url,error:String(error)});
  } finally {
    await page.close();
  }
}
fs.writeFileSync(catalogPath, JSON.stringify(catalog,null,2));
fs.writeFileSync(path.join(gallery,"SCREENSHOT_REPORT.json"),JSON.stringify({
  catalogEntries:catalog.length,
  screenshotsCaptured:captured,
  screenshotsFailed:failures.length,
  failures
},null,2));
await browser.close();
console.log(JSON.stringify({captured,failed:failures.length,failures:failures.slice(0,12)},null,2));
if (captured === 0) process.exitCode = 1;
