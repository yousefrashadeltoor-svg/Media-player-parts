import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicRoot = path.join(root, "Media-Template-Studio", "public");
const base = "/Media-player-parts";

const projects = [
  { slug: "folders-ui", path: "projects/folders-ui", kind: "next" },
  { slug: "infinite-scrolling-images", path: "projects/infinite-scrolling-images", kind: "next" },
  { slug: "chat-workspace-landing", path: "projects/chat-workspace-landing", kind: "next" },
  { slug: "music-player", path: "projects/music-player", kind: "next" },
  { slug: "music-player-templates", path: "Templates/Extracted/archive-05-develop-music-player-templates", kind: "vite" },
  { slug: "memories-gallery", path: "Templates/Extracted/archive-06-code", kind: "vite" }
];

function run(command, args, cwd, env) {
  const result = spawnSync(command, args, {
    cwd,
    env: { ...process.env, ...env },
    stdio: "inherit",
    maxBuffer: 32 * 1024 * 1024
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " failed in " + cwd + " with exit code " + result.status);
}

function walkFiles(directory) {
  const result = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...walkFiles(full));
    else if (entry.isFile()) result.push(full);
  }
  return result;
}

function rewritePreviewPaths(destination, projectBasePath) {
  const textExtensions = new Set([".html", ".css", ".js", ".mjs"]);
  let rewrittenFiles = 0;
  let removedAnalytics = 0;

  for (const file of walkFiles(destination)) {
    const extension = path.extname(file).toLowerCase();
    if (!textExtensions.has(extension)) continue;
    let content = fs.readFileSync(file, "utf8");
    const before = content;

    content = content.replace(
      /<script\b[^>]*_vercel\/insights\/script\.js[^>]*>\s*<\/script>/gi,
      ""
    );
    if (content !== before) removedAnalytics++;

    if (extension === ".html") {
      content = content.replace(
        /((?:src|href|poster|action|data-src|data-href)\s*=\s*)(["'])\/(?!\/|Media-player-parts\/)([^"']*)\2/gi,
        (_match, attribute, quote, assetPath) =>
          attribute + quote + projectBasePath + "/" + assetPath + quote
      );
      if (!/<base\b/i.test(content)) {
        content = content.replace(
          /<head\b[^>]*>/i,
          match => match + '<base href="' + projectBasePath + '/">'
        );
      }
    }

    if (extension === ".js" || extension === ".mjs") {
      content = content.replace(
        /(["'\x60])\/(?!\/|Media-player-parts\/)([^"'\x60\s)]+)\1/g,
        (_match, quote, assetPath) =>
          quote + projectBasePath + "/" + assetPath + quote
      );
      if (projectBasePath.includes("chat-workspace-landing")) {
        content = content
          .replace(/(["'\x60])\/privacy\1/g, (_match, quote) => quote + "#privacy" + quote)
          .replace(/(["'\x60])\/terms\1/g, (_match, quote) => quote + "#terms" + quote);
      }
    }

    content = content.replace(
      /url\(\s*(["']?)\/(?!\/|Media-player-parts\/)([^)'"]+)\1\s*\)/gi,
      (_match, quote, assetPath) =>
        "url(" + quote + projectBasePath + "/" + assetPath + quote + ")"
    );

    if (content !== before) {
      fs.writeFileSync(file, content, "utf8");
      rewrittenFiles++;
    }
  }

  console.log(JSON.stringify({
    projectBasePath,
    rewrittenFiles,
    analyticsScriptsRemoved: removedAnalytics
  }));
}

for (const project of projects) {
  const dir = path.join(root, project.path);
  if (!fs.existsSync(path.join(dir, "package.json"))) {
    throw new Error("Missing project manifest: " + project.path);
  }

  const basePath = base + "/previews/projects/" + project.slug;
  console.log("\n=== Building project preview: " + project.slug + " ===");
  run("npm", ["install", "--no-audit", "--no-fund", "--legacy-peer-deps"], dir, {});

  if (project.kind === "next") {
    run("npm", project.slug === "music-player" ? ["run", "build"] : ["run", "build", "--", "--webpack"], dir, {
      GALLERY_STATIC_EXPORT: "1",
      GALLERY_BASE_PATH: basePath,
      NEXT_TELEMETRY_DISABLED: "1"
    });
  } else {
    run("npm", ["run", "build"], dir, {
      GALLERY_BASE_PATH: basePath,
      FIGMA_PUBLIC_URL: basePath
    });
  }

  const output = path.join(dir, project.kind === "next" ? "out" : "dist");
  if (!fs.existsSync(path.join(output, "index.html"))) {
    throw new Error("Build did not emit index.html: " + output);
  }

  const destination = path.join(publicRoot, "previews", "projects", project.slug);
  fs.rmSync(destination, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(output, destination, { recursive: true });
  rewritePreviewPaths(destination, basePath);

  const lfsPointers = walkFiles(destination).filter(file => {
    const size = fs.statSync(file).size;
    if (size > 512 || size === 0) return false;
    try {
      return fs.readFileSync(file, "utf8").startsWith("version https://git-lfs.github.com/spec/v1");
    } catch {
      return false;
    }
  });
  if (lfsPointers.length) {
    throw new Error("Git LFS pointer files remain in preview output: " + lfsPointers.slice(0, 10).join(", "));
  }

  console.log("Preview output: " + path.relative(root, destination));
}
console.log("All six complete projects produced static preview pages.");
