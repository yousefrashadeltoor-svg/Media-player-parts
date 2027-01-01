#!/usr/bin/env python3
from __future__ import annotations
import argparse, json, re, shutil, zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACTED = ROOT / "Templates" / "Extracted"
DATA = ROOT / "data"
DOWNLOADS = ROOT / "downloads"
PREVIEWS = ROOT / "assets" / "previews"

A1 = "archive-01-templates-30"
A2 = "archive-02-templates-31"
A3 = "archive-03-cineframe-12-video-players"
A4 = "archive-04-frame-10-video-players"
A5 = "archive-05-develop-music-player-templates"
A6 = "archive-06-code"

CATEGORIES = {
    "music": "مشغلات موسيقى",
    "video": "مشغلات فيديو",
    "edit": "محررات واستوديوهات",
    "photo": "صور ومعارض",
    "pdf": "PDF ومستندات",
    "code": "أكواد وأدوات",
    "media": "واجهات ميديا",
    "app": "تطبيقات كاملة",
}

A1_INFO = {
"01-lisso":("PDF Workspace","pdf","مساحة عمل للمستندات وملفات PDF."),
"02-borderline":("Glass Audio Widget","music","مشغل صوت مصغر بواجهة زجاجية."),
"03-amazon":("Cinematic Video Player","video","واجهة تشغيل فيديو سينمائية."),
"04-bts":("Tablet Video Editor","edit","واجهة تحرير فيديو محسنة للشاشات اللوحية."),
"05-cutcut":("Timeline Video Editor","edit","محرر فيديو بواجهة مسارات زمنية."),
"06-viva":("Audio Recorder Studio","music","واجهة تسجيل وتشغيل صوت."),
"07-exporter":("Image Export Studio","photo","واجهة تصدير ومعالجة الصور."),
"08-momo":("Video Creation Workspace","edit","مساحة عمل لإنشاء الفيديو."),
"09-sense":("Ambient Media Workspace","media","واجهة ميديا هادئة متعددة الأقسام."),
"10-pdflib":("PDF Library","pdf","مكتبة مستندات مع استعراض الملفات."),
"11-codepad":("Code Editor Workspace","code","واجهة محرر أكواد وأدوات مطور."),
"12-pdfdark":("Dark Document Reader","pdf","قارئ مستندات بواجهة داكنة."),
"13-pdflight":("Light Document Reader","pdf","قارئ مستندات بواجهة فاتحة."),
"14-musicon":("Music Library","music","مكتبة موسيقى وقائمة تشغيل."),
"15-torenno":("Video Editing Suite","edit","واجهة استوديو تحرير الفيديو."),
"16-faraway":("Glass Music Player","music","مشغل موسيقى زجاجي."),
"17-fever":("Classic Audio Player","music","مشغل صوت بطابع كلاسيكي."),
"18-kolya":("Glass Media Hub","media","مركز ميديا بواجهة زجاجية."),
"19-musyc":("Music Streaming Workspace","music","واجهة مكتبة وبث موسيقي."),
"20-statue":("Immersive Now Playing","music","واجهة تشغيل موسيقى غامرة."),
"21-lumen":("Image Editing Studio","photo","واجهة تحرير الصور."),
"new-cinema":("Cinema Player","video","مشغل أفلام بحيز عرض واسع."),
"new-course":("Course Video Player","video","مشغل فيديو تعليمي."),
"new-gallery":("Photo Gallery","photo","معرض صور ومشاهدات."),
"new-layers":("Layered Image Studio","photo","محرر صور يعتمد على الطبقات."),
"new-ide":("IDE and Terminal Workspace","code","واجهة محرر أكواد وطرفية."),
"new-signer":("PDF Signing Studio","pdf","واجهة توقيع وتعبئة مستندات."),
"new-vinyl":("Vinyl Music Player","music","مشغل موسيقى بتجربة أسطوانات."),
"new-podcast":("Podcast Editing Studio","edit","استوديو تحرير بودكاست."),
"new-hub":("Media Center","media","مركز ميديا للملفات والوسائط.")
}
CINE_INFO = {
"obsidian-cinema":("Obsidian Cinema","video"),"vision-glass":("Vision Glass","video"),
"royal-aurum":("Royal Aurum","video"),"studio-pro":("Studio Pro","video"),
"island-pill":("Island Pill","video"),"pure-minimal":("Pure Minimal","video"),
"alabaster-light":("Alabaster Light","video"),"neo-brutal":("Neo Brutal","video"),
"cyber-hud":("Cyber HUD","video"),"broadcast-live":("Broadcast Live","video"),
"reels-vertical":("Vertical Reels Player","video"),"retro-vhs":("Retro VHS Player","video")
}
FRAME_INFO = {
"frame-aurora":("Aurora Frame","video"),"frame-brutal":("Brutal Frame","video"),
"frame-cinema":("Cinema Frame","video"),"frame-classic":("Classic Frame","video"),
"frame-editorial":("Editorial Frame","video"),"frame-glass":("Glass Frame","video"),
"frame-minimal":("Minimal Frame","video"),"frame-neon":("Neon Frame","video"),
"frame-orbit":("Orbit Frame","video"),"frame-sunset":("Sunset Frame","video")
}
TSX_INFO = {
"T01Lisso":("Productivity Workspace","media"),"T02Spotify":("Favorite Tracks Widget","music"),
"T03Amazon":("Rainforest Video Player","video"),"T04PadEditor":("Tablet Video Editor","edit"),
"T05CutCut":("Timeline Editing Studio","edit"),"T06Viva":("Audio Recorder and Player","music"),
"T07Export":("Image Export Panel","photo"),"T08Momo":("Video Creator","edit"),
"T09Sense":("Ambient Media Workspace","media"),"T10PdfLibrary":("PDF Library","pdf"),
"T11Code":("Code Editor","code"),"T12PdfDark":("Dark PDF Reader","pdf"),
"T13PdfLight":("Light PDF Reader","pdf"),"T14Musicon":("Music Player","music"),
"T15Torenno":("Video Editing Timeline","edit"),"T16FarAway":("Glass Music Player","music"),
"T17WinPlayer":("Classic Wood Player","music"),"T18BlueHome":("Music Home Dashboard","media"),
"T19Musyc":("Music Stream Interface","media"),"T20BlueNow":("Now Playing Workspace","music"),
"T21ImageEditor":("Image Editor","photo"),"E01Cinema":("Cinema Player","video"),
"E02Course":("Learning Video Player","video"),"E03PhotoLibrary":("Photo Library","photo"),
"E04LayerStudio":("Layered Image Studio","photo"),"E05PdfSign":("PDF Signing Tool","pdf"),
"E06Magazine":("Magazine Reader","pdf"),"E07Notebook":("Interactive Notebook","code"),
"E08Review":("Code Review Workspace","code"),"E09Podcast":("Podcast Studio","edit"),
"E10Vinyl":("Vinyl Player","music")
}

def make_entry(template_id, title, category, description, group, kind, source, preview, preview_mode="direct", tags=None):
    return {
        "id": template_id, "slug": template_id, "title": title, "category": category,
        "categoryLabel": CATEGORIES[category], "description": description,
        "group": group, "kindLabel": kind, "source": source, "preview": preview,
        "previewMode": preview_mode, "screenshot": "assets/previews/" + template_id + ".jpg",
        "download": "downloads/" + template_id + ".zip", "tags": tags or []
    }

def collect():
    out = []
    root = EXTRACTED / A1
    for path in sorted(root.glob("*.html")):
        key = path.stem
        if key == "index": continue
        title, category, description = A1_INFO.get(key, (key.replace("-", " ").title(), "media", "قالب HTML مستقل من مجموعة الواجهات الأصلية."))
        out.append(make_entry("html-" + key, title, category, description, "HTML Collection 30", "HTML مستقل", path.relative_to(ROOT).as_posix(), path.relative_to(ROOT).as_posix(), tags=["html","standalone"]))
    p3 = EXTRACTED / A3 / "cineframe-12-templates"
    for path in sorted(p3.glob("*.html")):
        if path.stem == "index": continue
        title, category = CINE_INFO.get(path.stem, (path.stem.replace("-", " ").title(), "video"))
        out.append(make_entry("cine-" + path.stem, title, category, "قالب مشغل فيديو مستقل مع عناصر تحكم خاصة به.", "Video Player Collection 12", "HTML مستقل", path.relative_to(ROOT).as_posix(), path.relative_to(ROOT).as_posix(), tags=["video","player","html"]))
    p4 = EXTRACTED / A4 / "frame-video-players"
    for path in sorted(p4.glob("*.html")):
        title, category = FRAME_INFO.get(path.stem, (path.stem.replace("-", " ").title(), "video"))
        out.append(make_entry("frame-" + path.stem, title, category, "قالب مشغل فيديو مستقل من مجموعة الواجهات العشرة.", "Frame Player Collection 10", "HTML مستقل", path.relative_to(ROOT).as_posix(), path.relative_to(ROOT).as_posix(), tags=["video","player","html"]))
    p2 = EXTRACTED / A2 / "src" / "templates"
    for path in sorted(p2.glob("*.tsx")):
        key = path.stem
        if key not in TSX_INFO: continue
        title, category = TSX_INFO[key]
        short = re.match(r"([TE]\d{2})", key).group(1).lower()
        rel = path.relative_to(ROOT).as_posix()
        preview = (EXTRACTED / A2 / "open.html").relative_to(ROOT).as_posix() + "#" + short
        out.append(make_entry("react-" + key.lower(), title, category, "مكوّن واجهة قابل لإعادة الاستخدام مع مصدره وأصوله اللازمة.", "React Template Collection 31", "مكوّن React", rel, preview, "collection", tags=["react","tsx","component"]))
    out.append(make_entry("music-player-project", "Music Player Project", "music", "مشروع مشغل موسيقى كامل مع ملفات المصدر وأصول الواجهة.", "Complete Projects", "مشروع كامل", (EXTRACTED / A5).relative_to(ROOT).as_posix(), "previews/music/", "project", tags=["music","react","vite"]))
    out.append(make_entry("memories-gallery-project", "Memories Gallery Project", "photo", "مشروع معرض صور وذكريات كامل مع ملفات المصدر وأصوله.", "Complete Projects", "مشروع كامل", (EXTRACTED / A6).relative_to(ROOT).as_posix(), "previews/memories/", "project", tags=["gallery","react","vite"]))
    return out

def add_file(zf, source: Path, arcname: str):
    if source.is_file():
        zf.write(source, arcname)

def make_readme(entry):
    return (
        "# " + entry["title"] + "\n\n"
        "Template collection: " + entry["group"] + "\n\n"
        "Category: " + entry["categoryLabel"] + "\n\n"
        "This package contains the original source component/template and its listed local resources. "
        "The included preview image is provided for identification.\n\n"
        "Original repository path: " + entry["source"] + "\n"
    )

def package_html(entry, zf):
    source = ROOT / entry["source"]
    add_file(zf, source, "source/" + source.name)
    if source.parent.name == "frame-video-players":
        parent = source.parent
        for name in ["demo-cliffs.jpg", "demo-cliffs.mp4"]:
            add_file(zf, parent / name, "source/" + name)

def package_tsx(entry, zf):
    src_root = EXTRACTED / A2 / "src"
    source = ROOT / entry["source"]
    add_file(zf, source, "src/templates/" + source.name)
    add_file(zf, src_root / "kit.tsx", "src/kit.tsx")
    add_file(zf, src_root / "index.css", "src/index.css")
    text = source.read_text("utf-8", errors="replace")
    referenced = set(re.findall(r'["\']((?:t\d{2}|x)/[^"\']+)["\']', text))
    assets_root = src_root / "assets"
    for ref in sorted(referenced):
        candidate = assets_root / (ref + ".jpg")
        if candidate.exists():
            add_file(zf, candidate, "src/assets/" + ref + ".jpg")
    pkg = {
        "name": "joseph-mr-template-component",
        "private": True,
        "type": "module",
        "dependencies": {"react":"19.2.0","react-dom":"19.2.0","lucide-react":"^0.5.0"},
        "devDependencies": {"vite":"^7.0.0","typescript":"^5.0.0","@vitejs/plugin-react":"^5.0.0","tailwindcss":"^4.0.0","@tailwindcss/vite":"^4.0.0"}
    }
    zf.writestr("package.json", json.dumps(pkg, indent=2))
    zf.writestr("README.md", make_readme(entry) + "\nIntegration note: copy the included src files into a compatible React + Vite + Tailwind project and install the listed dependencies.\n")

def package_project(entry, zf):
    source = ROOT / entry["source"]
    skip = {".git", "node_modules", "dist", ".next", ".turbo", "__pycache__"}
    for path in sorted(source.rglob("*")):
        if not path.is_file() or any(part in skip for part in path.relative_to(source).parts):
            continue
        rel = path.relative_to(source).as_posix()
        if rel in {"AGENTS.md","CLAUDE.md"} or rel.startswith(".figma/"):
            continue
        zf.write(path, "project/" + rel)

def build_manifest(entries):
    DATA.mkdir(parents=True, exist_ok=True)
    payload = {
        "title": "Media Template Studio",
        "developer": "Joseph M.R.",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "count": len(entries),
        "groups": sorted({e["group"] for e in entries}),
        "templates": entries
    }
    (DATA / "templates.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

def build_packages(entries):
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    for entry in entries:
        dest = DOWNLOADS / (entry["slug"] + ".zip")
        with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=8) as zf:
            zf.writestr("README.md", make_readme(entry))
            if entry["kindLabel"] == "HTML مستقل":
                package_html(entry, zf)
            elif entry["kindLabel"] == "مكوّن React":
                package_tsx(entry, zf)
            else:
                package_project(entry, zf)
            screenshot = ROOT / entry["screenshot"]
            if screenshot.exists():
                add_file(zf, screenshot, "preview/" + screenshot.name)

def build_site():
    dist = ROOT / "dist"
    if dist.exists(): shutil.rmtree(dist)
    dist.mkdir(parents=True)
    for name in ["index.html","LICENSE","README.md"]:
        src = ROOT / name
        if src.exists(): shutil.copy2(src, dist / name)
    for name in ["studio.css","studio.js","joseph-mr.jpg","previews"]:
        src = ROOT / "assets" / name
        if src.exists():
            target = dist / "assets" / name
            if src.is_dir(): shutil.copytree(src, target)
            else:
                target.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(src, target)
    for name in ["data","downloads","Templates/Extracted","previews"]:
        src = ROOT / name
        if src.exists():
            target = dist / name
            shutil.copytree(src, target, dirs_exist_ok=True)
    (dist / ".nojekyll").write_text("", encoding="utf-8")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest-only", action="store_true")
    parser.add_argument("--packages-only", action="store_true")
    parser.add_argument("--site", action="store_true")
    args = parser.parse_args()
    entries = collect()
    build_manifest(entries)
    if not args.manifest_only:
        build_packages(entries)
    if args.site:
        build_site()
    print(json.dumps({"templates":len(entries),"groups":len({x["group"] for x in entries}),"packages":sum(1 for x in entries if (DOWNLOADS/(x["slug"]+".zip")).exists())},ensure_ascii=False))

if __name__ == "__main__":
    main()
