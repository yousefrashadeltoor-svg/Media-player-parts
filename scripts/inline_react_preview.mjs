import fs from "node:fs";
import path from "node:path";

const output = path.resolve("Media-Template-Studio/public/previews/react");
const jsFile = path.join(output, "preview-app.js");
const cssFile = path.join(output, "preview-app.css");
if (!fs.existsSync(jsFile)) throw new Error("React preview bundle is missing: " + jsFile);
const js = fs.readFileSync(jsFile, "utf8").replace(/<\/script/gi, "<\\/script");
const css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf8").replace(/<\/style/gi, "<\\/style") : "";
const processShim = "globalThis.process = globalThis.process || { env: { NODE_ENV: 'production' }, browser: true };";
const html = [
  "<!doctype html>",
  '<html lang="en"><head><meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1">',
  '<meta name="robots" content="noindex,nofollow">',
  "<title>Isolated React Component Preview</title>",
  "<style>" + css + "</style></head>",
  '<body style="margin:0"><div id="root"></div>',
  "<script>" + processShim + js + "</script></body></html>"
].join("");
fs.writeFileSync(path.join(output, "index.html"), html, "utf8");
console.log(JSON.stringify({ entry: "previews/react/index.html", scriptBytes: Buffer.byteLength(js), stylesheetBytes: Buffer.byteLength(css) }));
