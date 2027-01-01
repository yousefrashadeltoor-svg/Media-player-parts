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
let covers = 0;

const xml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&apos;"
})[c]);

for (const item of catalog) {
  if (!item.preview || item.kind === "source-project") {
    const svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">',
      '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#242b34"/><stop offset="1" stop-color="#11151c"/></linearGradient><linearGradient id="ac" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c8ff76"/><stop offset="1" stop-color="#7cae37"/></linearGradient></defs>',
      '<rect width="960" height="600" rx="30" fill="url(#bg)"/>',
      '<rect x="52" y="52" width="856" height="496" rx="24" fill="#ffffff" fill-opacity=".035" stroke="#ffffff" stroke-opacity=".12"/>',
      '<rect x="86" y="86" width="68" height="68" rx="20" fill="url(#ac)"/>',
      '<text x="120" y="132" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="800" fill="#1a2410">JM</text>',
      '<text x="86" y="250" font-family="Arial,sans-serif" font-size="18" letter-spacing="5" fill="#a4b48e">JOSEPH M.R.  /  SOURCE PROJECT</text>',
      '<text x="86" y="330" font-family="Arial,sans-serif" font-size="48" font-weight="700" fill="#f6f8f3">' + xml(item.title) + '</text>',
      '<text x="86" y="388" font-family="Arial,sans-serif" font-size="21" fill="#aab3bd">' + xml(item.categoryLabelAr) + ' · حزمة مصدر مستقلة</text>',
      '<text x="86" y="492" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="#87919b">SOURCE PACKAGE · NOT A LIVE SCREENSHOT</text>',
      '</svg>'
    ].join("");
    const output = path.join(screenshots, item.id + ".svg");
    fs.writeFileSync(output, svg, "utf8");
    item.screenshot = "screenshots/" + item.id + ".svg";
    item.screenshotStatus = "cover-created";
    covers++;
    continue;
  }

  const page = await browser.newPage({viewport:{width:1600,height:1200},deviceScaleFactor:1});
  let url = "";
  if (item.kind === "html") {
    const relative = item.preview.replace(/^\.\.\//, "");
    url = "http://127.0.0.1:4173/" + relative;
  } else {
    url = "http://127.0.0.1:4173/Media-Template-Studio/public/" + item.preview;
  }
  try {
    await page.goto(url, {waitUntil:"domcontentloaded",timeout:30000});
    await page.waitForTimeout(item.kind === "react" ? 1250 : 900);
    const errorText = await page.locator("body").innerText().catch(() => "");
    if (/Internal Server Error|Cannot GET|404 Not Found|Template preview unavailable/i.test(errorText)) {
      throw new Error("Preview route returned an error page");
    }
    const output = path.join(screenshots, item.id + ".png");
    await page.screenshot({path:output,fullPage:true,animations:"disabled"});
    item.screenshot = "screenshots/" + item.id + ".png";
    item.screenshotStatus = "captured";
    captured++;
  } catch (error) {
    const svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">',
      '<rect width="960" height="600" fill="#151a21"/>',
      '<rect x="40" y="40" width="880" height="520" rx="24" fill="#ffffff" fill-opacity=".04" stroke="#ffffff" stroke-opacity=".14"/>',
      '<text x="80" y="180" font-family="Arial,sans-serif" font-size="18" fill="#b5d48d">PREVIEW NOT VERIFIED</text>',
      '<text x="80" y="270" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#ffffff">' + xml(item.title) + '</text>',
      '<text x="80" y="330" font-family="Arial,sans-serif" font-size="20" fill="#9ca7b4">Source package is available. Live preview failed.</text>',
      '</svg>'
    ].join("");
    fs.writeFileSync(path.join(screenshots,item.id+".svg"),svg,"utf8");
    item.screenshot = "screenshots/" + item.id + ".svg";
    item.screenshotStatus = "preview-failed-cover";
    failures.push({id:item.id,url,error:String(error)});
  } finally {
    await page.close();
  }
}
fs.writeFileSync(catalogPath, JSON.stringify(catalog,null,2));
fs.writeFileSync(path.join(gallery,"SCREENSHOT_REPORT.json"),JSON.stringify({
  catalogEntries:catalog.length,
  screenshotsCaptured:captured,
  projectCoversCreated:covers,
  previewFailures:failures.length,
  failures
},null,2));
await browser.close();
console.log(JSON.stringify({captured,covers,failed:failures.length,failures:failures.slice(0,12)},null,2));
if (captured === 0) process.exitCode = 1;
