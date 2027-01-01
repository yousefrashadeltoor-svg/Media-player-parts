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

for (const project of projects) {
  const dir = path.join(root, project.path);
  if (!fs.existsSync(path.join(dir, "package.json"))) throw new Error("Missing project manifest: " + project.path);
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
  if (!fs.existsSync(path.join(output, "index.html"))) throw new Error("Build did not emit index.html: " + output);
  const destination = path.join(publicRoot, "previews", "projects", project.slug);
  fs.rmSync(destination, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(output, destination, { recursive: true });
  console.log("Preview output: " + path.relative(root, destination));
}
console.log("All six complete projects produced static preview pages.");
