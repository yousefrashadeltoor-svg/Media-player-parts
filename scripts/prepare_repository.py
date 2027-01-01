#!/usr/bin/env python3
"""Safely inventory and independently extract every usable ZIP archive."""
from __future__ import annotations
import hashlib, json, re, sys, zipfile
from collections import Counter
from pathlib import Path, PurePosixPath

ROOT = Path.cwd()
OUT = ROOT / "Templates" / "Extracted"
EXCLUDED_NAME = "EXCLUDED-INVALID-ARCHIVE-DO-NOT-OPEN.txt"
MAX_TOTAL_UNCOMPRESSED = 2 * 1024 * 1024 * 1024
MAX_MEMBER_SIZE = 512 * 1024 * 1024
SKIP_DIRS = {".git", "node_modules", ".next", "dist", "build", "__pycache__"}

def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def safe_slug(name: str, index: int) -> str:
    stable = {
        "templates-30.zip": "archive-01-templates-30",
        "templates-31.zip": "archive-02-templates-31",
        "cineframe-12-video-players.zip": "archive-03-cineframe-12-video-players",
        "frame-10-video-players.zip": "archive-04-frame-10-video-players",
        "develop-music-player-templates.zip": "archive-05-develop-music-player-templates",
        "code.zip": "archive-06-code",
    }
    if name in stable:
        return stable[name]
    stem = Path(name).stem
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", stem).strip("-").lower() or "archive"
    return f"archive-{index:02d}-{slug[:48]}"

def safe_member_path(name: str) -> PurePosixPath:
    p = PurePosixPath(name.replace("\\", "/"))
    if p.is_absolute() or any(part in ("..", "") for part in p.parts):
        raise ValueError(f"Unsafe archive path: {name!r}")
    if p.parts and re.match(r"^[A-Za-z]:", p.parts[0]):
        raise ValueError(f"Drive path in archive: {name!r}")
    return p

def describe_dir(folder: Path, archive_label: str) -> str:
    files = sorted(p.name for p in folder.iterdir() if p.is_file() and p.name != "FOLDER_GUIDE.md")
    dirs = sorted(p.name for p in folder.iterdir() if p.is_dir())
    types = Counter(Path(n).suffix.lower() or "[no extension]" for n in files)
    names = set(files)
    hints = []
    if "package.json" in names: hints.append("JavaScript/TypeScript project or package.")
    if "index.html" in names or "index.htm" in names: hints.append("Contains an HTML entry page.")
    if any(n.lower().endswith((".tsx", ".jsx")) for n in files): hints.append("Contains React-style component source.")
    if any(n.lower().endswith((".css", ".scss")) for n in files): hints.append("Contains styling resources.")
    if any(n.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".avif")) for n in files): hints.append("Contains image assets.")
    if any(n.lower().endswith((".mp3", ".wav", ".ogg", ".mp4", ".webm")) for n in files): hints.append("Contains audio or video assets.")
    if not hints: hints.append("Folder purpose requires source-level review; no behavior is inferred from its name.")
    lines = [
        f"# Folder guide: {folder.name or 'root'}", "",
        f"Archive/source group: {archive_label}.", "",
        "## Purpose", *[f"- {h}" for h in hints], "",
        "## Direct subfolders", *([f"- {n}/" for n in dirs] or ["- None."]), "",
        "## Direct files", *([f"- {n}" for n in files] or ["- None."]), "",
        "## File types", *([f"- {ext}: {count}" for ext, count in sorted(types.items())] or ["- No direct files."]), "",
        "This guide is an inventory aid. It does not claim that listed controls or code paths have been tested.", ""
    ]
    return "\n".join(lines)

def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    archives = []
    for p in ROOT.rglob("*"):
        if not p.is_file() or p.name == EXCLUDED_NAME:
            continue
        if any(part in SKIP_DIRS for part in p.relative_to(ROOT).parts):
            continue
        if p.suffix.lower() == ".zip":
            archives.append(p)
    archives.sort(key=lambda p: p.relative_to(ROOT).as_posix().casefold())
    results = []
    total_all = 0

    for idx, archive in enumerate(archives, 1):
        rel = archive.relative_to(ROOT).as_posix()
        entry = {
            "index": idx, "source": rel, "bytes": archive.stat().st_size,
            "sha256": sha256(archive), "status": "pending", "files": 0,
            "expanded_bytes": 0, "extensions": {}, "entrypoints": [],
            "directories": [], "errors": []
        }
        target = OUT / safe_slug(archive.name, idx)
        try:
            with zipfile.ZipFile(archive) as zf:
                bad = zf.testzip()
                if bad:
                    raise RuntimeError(f"CRC validation failed at {bad}")
                infos = [i for i in zf.infolist() if not i.is_dir()]
                expanded = sum(i.file_size for i in infos)
                if expanded > MAX_TOTAL_UNCOMPRESSED:
                    raise RuntimeError(f"Archive expands beyond safety ceiling: {expanded} bytes")
                if any(i.file_size > MAX_MEMBER_SIZE for i in infos):
                    raise RuntimeError("An archive member exceeds the per-file safety ceiling")
                if total_all + expanded > MAX_TOTAL_UNCOMPRESSED:
                    raise RuntimeError("Combined extraction exceeds the safety ceiling")
                exts = Counter()
                file_paths = []
                for info in infos:
                    member = safe_member_path(info.filename)
                    mode = (info.external_attr >> 16) & 0o170000
                    if mode == 0o120000:
                        entry["errors"].append(f"Skipped symbolic link: {info.filename}")
                        continue
                    dest = target.joinpath(*member.parts)
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    with zf.open(info) as src, dest.open("wb") as dst:
                        while True:
                            chunk = src.read(1024 * 1024)
                            if not chunk: break
                            dst.write(chunk)
                    file_paths.append(dest)
                    exts[dest.suffix.lower() or "[no extension]"] += 1
                entry["files"] = len(file_paths)
                entry["expanded_bytes"] = expanded
                entry["extensions"] = dict(sorted(exts.items()))
                total_all += expanded
                html_files = [p for p in file_paths if p.suffix.lower() in (".html", ".htm")]
                entry["entrypoints"] = sorted(
                    p.relative_to(target).as_posix() for p in html_files
                    if p.name.lower() in ("index.html", "index.htm", "demo.html", "preview.html")
                )
                entry["html_files"] = sorted(p.relative_to(target).as_posix() for p in html_files)
                entry["directories"] = sorted(
                    p.relative_to(target).as_posix() for p in target.rglob("*") if p.is_dir()
                )
                all_dirs = sorted([target] + [p for p in target.rglob("*") if p.is_dir()], key=lambda x: len(x.parts), reverse=True)
                for folder in all_dirs:
                    guide = folder / "FOLDER_GUIDE.md"
                    if not guide.exists():
                        guide.write_text(describe_dir(folder, rel), encoding="utf-8")
                (target / "SOURCE_ARCHIVE.md").write_text(
                    "# Source archive\n\n"
                    f"- Original path: {rel}\n"
                    f"- SHA-256: {entry['sha256']}\n"
                    f"- Compressed size: {entry['bytes']} bytes\n"
                    f"- Extracted file count: {entry['files']}\n"
                    f"- Expanded size: {entry['expanded_bytes']} bytes\n\n"
                    "The original ZIP remains unchanged in its original repository path.\n",
                    encoding="utf-8"
                )
                entry["status"] = "extracted"
        except Exception as exc:
            entry["status"] = "blocked"
            entry["errors"].append(str(exc))
        results.append(entry)

    manifest = {
        "generated_by": "scripts/prepare_repository.py",
        "excluded_invalid_archive": EXCLUDED_NAME,
        "archives_found": len(archives),
        "archives_extracted": sum(x["status"] == "extracted" for x in results),
        "archives_blocked": sum(x["status"] != "extracted" for x in results),
        "total_expanded_bytes": total_all,
        "archives": results
    }
    (ROOT / "repository-audit.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    lines = [
        "# Repository archive extraction audit", "",
        f"- ZIP archives found: {manifest['archives_found']}",
        f"- Successfully extracted: {manifest['archives_extracted']}",
        f"- Blocked/failed: {manifest['archives_blocked']}",
        f"- Total expanded bytes: {manifest['total_expanded_bytes']:,}",
        f"- Explicitly excluded invalid file: {EXCLUDED_NAME} (not opened or read).", "",
        "Each archive is extracted into its own directory under Templates/Extracted/; source ZIPs are retained unchanged.", ""
    ]
    for item in results:
        lines += [
            f"## {item['index']}. {item['source']}", "",
            f"- Status: {item['status']}",
            f"- SHA-256: {item['sha256']}",
            f"- Compressed: {item['bytes']:,} bytes; expanded: {item['expanded_bytes']:,} bytes",
            f"- Files extracted: {item['files']}",
            f"- File types: {', '.join(f'{k}: {v}' for k,v in item['extensions'].items()) or 'none'}",
            f"- Preview/entry files: {', '.join(item.get('entrypoints', [])) or 'none identified'}"
        ]
        if item["errors"]:
            lines += ["- Issues:"] + [f"  - {e}" for e in item["errors"]]
        lines.append("")
    (ROOT / "ARCHIVE_EXTRACTION_REPORT.md").write_text("\n".join(lines), encoding="utf-8")
    print(json.dumps({
        "archives_found": manifest["archives_found"],
        "archives_extracted": manifest["archives_extracted"],
        "archives_blocked": manifest["archives_blocked"],
        "expanded_bytes": total_all
    }, ensure_ascii=False))
    return 0 if manifest["archives_blocked"] == 0 else 2

if __name__ == "__main__":
    sys.exit(main())
