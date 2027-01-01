import fs from "node:fs";
import path from "node:path";
import { build } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = process.cwd();
const sourceRoot = path.join(root, "Templates/Extracted/archive-02-templates-31/src");
const templatesDir = path.join(sourceRoot, "templates");
const publicRoot = path.join(root, "Media-Template-Studio/public/previews/react");
const sharedKit = path.join(sourceRoot, "kit.tsx");
const sharedCss = path.join(sourceRoot, "index.css");
const previewCss = path.join(root, "Media-Template-Studio/preview-app/preview.css");

for (const file of [templatesDir, sharedKit, sharedCss, previewCss]) {
  if (!fs.existsSync(file)) throw new Error("Required React preview source is missing: " + file);
}

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);
}

function walkFiles(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(fullPath));
    else if (entry.isFile()) files.push(fullPath);
  }
  return files;
}


function collectLocalTemplateModules(entryFile) {
  const collected = new Set();

  function visit(file) {
    const resolved = path.resolve(file);
    if (!resolved.startsWith(templatesDir + path.sep) || !fs.existsSync(resolved) || collected.has(resolved)) {
      return;
    }

    collected.add(resolved);
    const source = fs.readFileSync(resolved, "utf8");
    const imports = /(?:import|export)\s+(?:[\s\S]*?\s+from\s*)?["'](\.{1,2}\/[^"']+)["']/g;

    for (const match of source.matchAll(imports)) {
      const basePath = path.resolve(path.dirname(resolved), match[1]);
      const candidates = [
        basePath + ".tsx",
        basePath + ".ts",
        path.join(basePath, "index.tsx"),
        path.join(basePath, "index.ts")
      ];
      const dependency = candidates.find((candidate) =>
        candidate.startsWith(templatesDir + path.sep) &&
        fs.existsSync(candidate) &&
        fs.statSync(candidate).isFile()
      );
      if (dependency) visit(dependency);
    }
  }

  visit(entryFile);
  return [...collected];
}

function collectReferencedAssets(source) {
  const refs = new Set();
  const expression = /(["'\x60])((?:t\d{2}|x)\/[^"'\x60]+)\1/g;
  for (const match of source.matchAll(expression)) refs.add(match[2]);
  return refs;
}

function copyReferencedAssets(source, workspace, templateName) {
  const assetSource = path.join(sourceRoot, "assets");
  const assetTarget = path.join(workspace, "src/assets");
  const refs = collectReferencedAssets(fs.readFileSync(source, "utf8"));
  let copied = 0;

  for (const ref of refs) {
    const dynamicAt = ref.indexOf("\${");
    const cleanRef = dynamicAt >= 0 ? ref.slice(0, dynamicAt) : ref;
    const folderOnly = cleanRef.endsWith("/");
    const folderName = folderOnly ? cleanRef.slice(0, -1) : path.dirname(cleanRef);
    const filenamePrefix = folderOnly ? "" : path.basename(cleanRef);
    const fromFolder = path.join(assetSource, folderName);

    if (!fromFolder.startsWith(assetSource + path.sep) || !fs.existsSync(fromFolder)) {
      throw new Error("Missing image folder for " + templateName + ": " + ref);
    }

    const candidates = dynamicAt >= 0
      ? listFiles(fromFolder).filter((name) => name.startsWith(filenamePrefix) && path.extname(name).toLowerCase() === ".jpg")
      : [filenamePrefix + ".jpg"];

    if (!candidates.length) {
      throw new Error("No matching image files for " + templateName + ": " + ref);
    }

    for (const filename of candidates) {
      const input = path.join(fromFolder, filename);
      const output = path.join(assetTarget, folderName, filename);
      if (!fs.existsSync(input)) {
        throw new Error("Missing referenced image for " + templateName + ": " + path.relative(root, input));
      }
      fs.mkdirSync(path.dirname(output), { recursive: true });
      fs.copyFileSync(input, output);
      copied++;
    }
  }

  return copied;
}

async function buildTemplate(sourceFile, templateName) {
  const workspace = fs.mkdtempSync(path.join(path.dirname(previewCss), ".build-" + templateName.toLowerCase() + "-"));
  const output = path.join(publicRoot, templateName);
  const componentFile = path.join(workspace, "src/templates", templateName + ".tsx");

  try {
    fs.mkdirSync(path.dirname(componentFile), { recursive: true });
    const componentFiles = collectLocalTemplateModules(sourceFile);
    for (const file of componentFiles) {
      const relative = path.relative(templatesDir, file);
      const target = path.join(workspace, "src/templates", relative);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(file, target);
    }
    fs.copyFileSync(sharedKit, path.join(workspace, "src/kit.tsx"));
    fs.copyFileSync(sharedCss, path.join(workspace, "src/index.css"));
    fs.copyFileSync(previewCss, path.join(workspace, "preview.css"));
    const assetCount = componentFiles.reduce(
      (total, file) => total + copyReferencedAssets(file, workspace, templateName),
      0
    );

    const entry = [
      'import React from "react";',
      'import { createRoot } from "react-dom/client";',
      'import "./src/index.css";',
      'import "./preview.css";',
      'import Template from "./src/templates/' + templateName + '.tsx";',
      'const root = document.getElementById("root");',
      'if (!root) throw new Error("Preview root element is missing.");',
      'createRoot(root).render(React.createElement(Template));',
      'function fitCanvas() {',
      '  const canvas = document.querySelector(".tpl");',
      '  if (!canvas) return;',
      '  canvas.style.transform = "none";',
      '  canvas.style.transformOrigin = "top center";',
      '  const width = canvas.offsetWidth || 1200;',
      '  const height = canvas.offsetHeight || 900;',
      '  const scale = Math.min(1, Math.max(0.35, (window.innerWidth - 24) / width));',
      '  canvas.style.transform = "scale(" + scale + ")";',
      '  canvas.style.marginBottom = (height * scale - height) + "px";',
      '}',
      'const observer = new MutationObserver(() => {',
      '  if (document.querySelector(".tpl")) { fitCanvas(); observer.disconnect(); }',
      '});',
      'observer.observe(root, { childList: true, subtree: true });',
      'window.addEventListener("resize", fitCanvas, { passive: true });'
    ].join("\n");
    fs.writeFileSync(path.join(workspace, "main.tsx"), entry, "utf8");
    fs.writeFileSync(path.join(workspace, "index.html"), [
      "<!doctype html>",
      '<html lang="ar" dir="rtl"><head><meta charset="UTF-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<meta name="robots" content="noindex,nofollow">',
      '<title>Template preview</title></head>',
      '<body style="margin:0"><div id="root"></div>',
      '<script type="module" src="./main.tsx"></script></body></html>'
    ].join(""), "utf8");

    fs.mkdirSync(output, { recursive: true });

    await build({
      configFile: false,
      root: workspace,
      base: "./",
      plugins: [react(), tailwindcss()],
      build: {
        outDir: output,
        emptyOutDir: true,
        cssCodeSplit: false,
        assetsInlineLimit: 0,
        rollupOptions: {
          input: path.join(workspace, "index.html"),
          output: { inlineDynamicImports: true }
        }
      }
    });

    const jsFiles = walkFiles(output).filter((file) => file.endsWith(".js"));
    if (jsFiles.length !== 1) {
      throw new Error("Expected one bundled JavaScript file for " + templateName + ", found " + jsFiles.length);
    }
    const jsPath = jsFiles[0];
    const jsRelative = path.relative(output, jsPath).split(path.sep).join("/");
    const htmlPath = path.join(output, "index.html");
    const builtHtml = fs.readFileSync(htmlPath, "utf8");
    const scriptSources = [];
    let searchFrom = 0;
    while (true) {
      const tagStart = builtHtml.indexOf("<script", searchFrom);
      if (tagStart < 0) break;
      const tagEnd = builtHtml.indexOf(">", tagStart);
      if (tagEnd < 0) break;
      const openingTag = builtHtml.slice(tagStart, tagEnd + 1);
      const sourceMarker = openingTag.indexOf("src=");
      if (sourceMarker >= 0) {
        let valueStart = sourceMarker + 4;
        while ([" ", "\\t", "\\n", "\\r"].includes(openingTag[valueStart] || "")) valueStart++;
        const quote = openingTag[valueStart];
        if (quote === '"' || quote === "'") {
          const valueEnd = openingTag.indexOf(quote, valueStart + 1);
          if (valueEnd > valueStart) {
            scriptSources.push(openingTag.slice(valueStart + 1, valueEnd));
          }
        }
      }
      searchFrom = tagEnd + 1;
    }
    if (scriptSources.length !== 1) {
      throw new Error("Expected one external script reference for " + templateName + ", found " + scriptSources.length);
    }
    const resolvedScript = path.resolve(output, scriptSources[0]);
    if (resolvedScript !== path.resolve(jsPath) || !fs.existsSync(resolvedScript)) {
      throw new Error("Built HTML JavaScript path does not match the emitted bundle for " + templateName +
        ": " + scriptSources[0]);
    }

    const cssFiles = walkFiles(output).filter((file) => file.endsWith(".css"));
    const cssBytes = cssFiles.reduce((sum, file) => sum + fs.statSync(file).size, 0);
    const processShim = '<script>globalThis.process = globalThis.process || { env: { NODE_ENV: "production" }, browser: true };</script>';
    const headClose = builtHtml.toLowerCase().indexOf("</head>");
    if (headClose < 0) throw new Error("Preview HTML has no closing head element: " + templateName);
    const html = builtHtml.slice(0, headClose) + processShim + builtHtml.slice(headClose);
    if (html === builtHtml || !html.includes(jsRelative)) {
      throw new Error("Preview runtime shim or JavaScript reference is missing for " + templateName);
    }
    fs.writeFileSync(htmlPath, html, "utf8");



    const assetFiles = walkFiles(output).filter((file) => path.relative(output, file).split(path.sep)[0] === "assets").length;
    console.log(JSON.stringify({
      template: templateName,
      referencedImages: assetCount,
      externalAssetFiles: assetFiles,
      htmlBytes: Buffer.byteLength(html),
      javascriptBytes: Buffer.byteLength(js),
      cssBytes
    }));
  } finally {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
}

function listTree(directory) {
  let count = 0;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    count += entry.isDirectory() ? listTree(full) : 1;
  }
  return count;
}

const catalogSource = fs.readFileSync(path.join(root, "scripts/build_studio_catalog.py"), "utf8");
const catalogMapStart = catalogSource.indexOf("REACT = {");
const catalogMapEnd = catalogSource.indexOf("\n}", catalogMapStart);
if (catalogMapStart < 0 || catalogMapEnd < 0) {
  throw new Error("The registered React catalog map could not be found.");
}
const catalogReactBlock = catalogSource.slice(catalogMapStart, catalogMapEnd);
const registeredNames = new Set(
  [...catalogReactBlock.matchAll(/'([A-Za-z][A-Za-z0-9]*)'\s*:/g)].map(match => match[1])
);
const allTemplateFiles = fs.readdirSync(templatesDir).filter(name => name.endsWith(".tsx"));
const templateFiles = allTemplateFiles
  .filter(name => registeredNames.has(path.basename(name, ".tsx")))
  .sort();
const missingSources = [...registeredNames].filter(name => !templateFiles.includes(name + ".tsx"));
if (missingSources.length || templateFiles.length !== registeredNames.size || registeredNames.size !== 31) {
  throw new Error(
    "Catalog/source mismatch. Registered: " + registeredNames.size +
    "; matched: " + templateFiles.length +
    "; missing sources: " + missingSources.join(", ")
  );
}
console.log(JSON.stringify({
  registeredReactTemplates: templateFiles.length,
  excludedUnregisteredSourceFiles: allTemplateFiles.length - templateFiles.length
}));

fs.rmSync(publicRoot, { recursive: true, force: true });
fs.mkdirSync(publicRoot, { recursive: true });

for (const filename of templateFiles) {
  const sourceFile = path.join(templatesDir, filename);
  await buildTemplate(sourceFile, path.basename(filename, ".tsx"));
}

console.log("Built 31 independent, asset-scoped React template previews.");
