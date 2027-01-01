#!/usr/bin/env python3
"""Generate a folder guide and direct-child file index for every repository directory."""
from __future__ import annotations
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKIP = {".git", ".github", "node_modules", ".next", ".turbo", "dist", "out", "build", "__pycache__"}
KINDS = {
    ".html":"HTML page or preview",".htm":"HTML page or preview",".tsx":"React and TypeScript component",
    ".jsx":"React component",".ts":"TypeScript source or configuration",".js":"JavaScript source or configuration",
    ".mjs":"JavaScript module or build script",".py":"Python automation script",".css":"Stylesheet",
    ".scss":"Sass stylesheet",".json":"Structured data or project configuration",".yaml":"YAML configuration",
    ".yml":"YAML automation workflow",".md":"Markdown documentation",".zip":"ZIP archive",
    ".png":"PNG image asset",".jpg":"JPEG image asset",".jpeg":"JPEG image asset",".webp":"WebP image asset",
    ".svg":"SVG vector asset",".mp4":"MP4 video asset",".mp3":"MP3 audio asset",".wav":"WAV audio asset",
    ".webm":"WebM video asset",".woff":"Web font asset",".woff2":"Web font asset",".toml":"TOML configuration",
    ".txt":"Plain-text note or data file"
}
PURPOSES = {
    "source-archives":"Original uploaded ZIP archives, grouped by collection and kept unchanged.",
    "templates":"Original template ZIP files and their accompanying source note.",
    "video-player-designs":"Original video-player archives and the separate standalone player designs.",
    "music-player-options":"Original ZIP for the additional music-player collection.",
    "memories-gallery":"Original ZIP for the memories-gallery source project.",
    "excluded":"Quarantined invalid file. It must not be opened, parsed or extracted.",
    "projects":"Complete source projects, each grouped under a stable English folder name.",
    "folders-ui":"Complete Folders UI application source, components, styling and static assets.",
    "infinite-scrolling-images":"Complete continuous-scrolling image-gallery application source and assets.",
    "chat-workspace-landing":"Complete chat-workspace landing interface source project.",
    "music-player":"Complete music-player interface project.",
    "Media-Template-Studio":"Active gallery UI, catalog, isolated preview builders, screenshots and individual download packages.",
    "preview-app":"Build source for the isolated React component preview bundle.",
    "Templates":"Extracted source collections, one directory for each original archive.",
    "Extracted":"Independent archive extraction folders. Do not merge files across archive groups.",
    "scripts":"Reproducible scripts for documentation, catalog creation, builds, previews, auditing and verification.",
    "docs":"Repository-wide reference documentation and policies.",
    "assets":"Shared visual assets used by the gallery.",
    "Backend":"Existing backend notes and reference material.",
    "experiments":"Earlier prototypes kept separately from the active gallery.",
    "early-portfolio":"Earlier portfolio prototype, retained for reference and not used by the active gallery."
}

def kind(path: Path) -> str:
    return KINDS.get(path.suffix.lower(), "File without recognized extension" if not path.suffix else path.suffix[1:].upper()+" file")

def describe(path: Path) -> str:
    name=path.name.lower()
    ext=path.suffix.lower()
    if name=="package.json": return "Project manifest: scripts and dependencies."
    if name in {"package-lock.json","pnpm-lock.yaml","yarn.lock"}: return "Dependency lockfile; keep aligned with the project manifest."
    if name in {"readme.md","folder_guide.md","file_index.md"}: return "Documentation and navigation for this directory."
    if name=="source_archive.md": return "Source archive provenance, checksum and extraction record."
    if ext in {".png",".jpg",".jpeg",".webp",".svg"}: return "Visual resource; confirm origin and reuse rights before redistribution."
    if ext==".zip": return "Original source archive or generated independent package."
    if ext in {".html",".htm"}: return "Standalone HTML interface, application page or preview."
    if ext in {".tsx",".jsx"}: return "React UI component or application screen."
    if ext in {".ts",".js",".mjs",".py"}: return "Application, build, audit or automation source."
    if ext in {".css",".scss"}: return "Visual layout, style and presentation rules."
    if ext in {".md",".txt"}: return "Documentation, provenance or plain-text source note."
    if ext in {".mp4",".mp3",".wav",".webm"}: return "Audio/video media resource used by the parent collection."
    if ext in {".json",".yaml",".yml",".toml"}: return "Structured project metadata or configuration."
    return "Repository file; see the nearest project guide for context."

def purpose(folder: Path) -> str:
    if folder==ROOT: return "Repository entry point for organized collections, project sources, build tooling, policies and the active gallery."
    if folder.name in PURPOSES: return PURPOSES[folder.name]
    parts=[p.lower() for p in folder.parts]
    if "components" in parts and "ui" in parts: return "Reusable low-level interface primitives used by the parent project."
    if "components" in parts: return "Reusable visual components and interaction units for the parent application."
    if "hooks" in parts: return "Reusable React hooks and shared stateful UI behavior."
    if "contexts" in parts: return "React context providers and shared application state."
    if "public" in parts or "assets" in parts: return "Static resources served by the parent project; check their rights and origins."
    if "src" in parts: return "Application source code, components, styles and project logic."
    if "app" in parts: return "Application routes, page composition and layouts."
    if folder.name.startswith("archive-"): return "One archive's independent extracted source; see SOURCE_ARCHIVE.md."
    return "Nested collection in the parent project. Its direct files and child folders are listed in FILE_INDEX.md."

def md_link(label: str, target: str) -> str:
    safe=label.replace("[","\\\\[").replace("]","\\\\]")
    return "["+safe+"](<"+target+">)"

def folder_guide(folder: Path, files: list[Path], dirs: list[Path]) -> str:
    counts=Counter(kind(p) for p in files)
    rel="." if folder==ROOT else folder.relative_to(ROOT).as_posix()
    lines=[
        "# Folder guide","",
        "**Path:** "+rel,"",
        "## Purpose","",
        purpose(folder),"",
        "## Contents","",
        "- Direct files: **"+str(len(files))+"**",
        "- Child directories: **"+str(len(dirs))+"**",
        "- Direct file index: [FILE_INDEX.md](<./FILE_INDEX.md>)"
    ]
    if any(p.name=="README.md" for p in files): lines.append("- Project overview: [README.md](<./README.md>)")
    if any(p.name=="SOURCE_ARCHIVE.md" for p in files): lines.append("- Provenance: [SOURCE_ARCHIVE.md](<./SOURCE_ARCHIVE.md>)")
    if any(p.name=="package.json" for p in files): lines.append("- Build scripts and dependencies: inspect [package.json](<./package.json>).")
    lines.extend(["","## File-type breakdown","","| Type | Count |","|---|---:|"])
    if counts:
        for name,count in sorted(counts.items()): lines.append("| "+name+" | "+str(count)+" |")
    else: lines.append("| No direct files | 0 |")
    lines.extend(["","## Navigation","","Every child directory has its own FOLDER_GUIDE.md and FILE_INDEX.md. Use the file index for direct-child links.","","## Rights and verification","","This guide describes paths and file formats; it does not certify functionality, authorship, licensing or redistribution rights. Review the repository's THIRD_PARTY_NOTICES.md before reuse.",""])
    return "\\n".join(lines)

def file_index(folder: Path, files: list[Path], dirs: list[Path]) -> str:
    rel="." if folder==ROOT else folder.relative_to(ROOT).as_posix()
    lines=["# File index","","**Directory:** "+rel,"","This index lists direct children only. Nested directories have their own index.",""]
    if dirs:
        lines.extend(["## Child directories","","| Directory | Purpose |","|---|---|"])
        for sub in dirs:
            lines.append("| "+md_link(sub.name+"/","./"+sub.name+"/")+" | "+purpose(sub)+" |")
        lines.append("")
    lines.extend(["## Files","","| File | Type | Size | Description |","|---|---|---:|---|"])
    if files:
        for p in files:
            lines.append("| "+md_link(p.name,"./"+p.name)+" | "+kind(p)+" | "+format(p.stat().st_size,",")+" bytes | "+describe(p).replace("|","\\\\|")+" |")
    else: lines.append("| — | — | — | No direct files. |")
    lines.extend(["","Generated direct-child index. The filename, path, type and byte size are inventory facts; descriptions are format-level hints.",""])
    return "\\n".join(lines)

def main() -> int:
    dirs=[ROOT]+[p for p in ROOT.rglob("*") if p.is_dir() and not any(part in SKIP for part in p.relative_to(ROOT).parts)]
    dirs.sort(key=lambda p:len(p.parts),reverse=True)
    generated=0
    for folder in dirs:
        if any(part in SKIP for part in folder.relative_to(ROOT).parts): continue
        guide=folder/"FOLDER_GUIDE.md"
        index=folder/"FILE_INDEX.md"
        guide.touch(exist_ok=True)
        index.touch(exist_ok=True)
        files=sorted([p for p in folder.iterdir() if p.is_file() and p.name!=".DS_Store"],key=lambda p:p.name.casefold())
        children=sorted([p for p in folder.iterdir() if p.is_dir() and p.name not in SKIP],key=lambda p:p.name.casefold())
        guide.write_text(folder_guide(folder,files,children),encoding="utf-8")
        index.write_text(file_index(folder,files,children),encoding="utf-8")
        generated+=2
    root_files=sorted([p for p in ROOT.iterdir() if p.is_file() and p.name!=".DS_Store"],key=lambda p:p.name.casefold())
    root_dirs=sorted([p for p in ROOT.iterdir() if p.is_dir() and p.name not in SKIP],key=lambda p:p.name.casefold())
    (ROOT/"REPOSITORY_GUIDE.md").write_text(folder_guide(ROOT,root_files,root_dirs),encoding="utf-8")
    print("Generated "+str(generated)+" Markdown folder guides and indexes for "+str(len(dirs))+" directories, plus REPOSITORY_GUIDE.md.")
    return 0

if __name__=="__main__":
    raise SystemExit(main())
