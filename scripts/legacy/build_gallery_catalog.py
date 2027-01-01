#!/usr/bin/env python3
"""Build a human-readable, brand-neutral catalog from extracted source templates."""
from __future__ import annotations
import json
from pathlib import Path

ROOT = Path.cwd()
EX = ROOT / "Templates" / "Extracted"
OUT = ROOT / "Media-Template-Studio" / "public" / "catalog.json"

CAT = {
    "productivity": ("Productivity", "العمل والإنتاجية"),
    "music": ("Music", "الموسيقى"),
    "video": ("Video", "الفيديو"),
    "video-editing": ("Video editing", "تحرير الفيديو"),
    "photos": ("Photos", "الصور"),
    "documents": ("Documents", "المستندات"),
    "code": ("Code", "الأكواد"),
    "media": ("Media workspace", "مساحات الوسائط"),
    "gallery": ("Gallery", "المعارض"),
}

HTML30 = {
"01-lisso":("Document Workspace","documents","A focused document workspace layout."),
"02-borderline":("Floating Glass Audio Player","music","Compact floating audio controls with a glass visual treatment."),
"03-amazon":("Cinematic Video Player","video","A cinematic playback layout."),
"04-bts":("Tablet Editing Suite","video-editing","A tablet-oriented video editing workspace."),
"05-cutcut":("Browser Video Editor","video-editing","A browser-based editing interface."),
"06-viva":("Audio Recorder and Player","music","Audio recording and playback interface."),
"07-exporter":("Image Export Panel","photos","Image preview and export controls."),
"08-momo":("Creative Video Studio","video-editing","A creative video-production interface."),
"09-sense":("Calm Media Workspace","media","A quiet media browsing and playback layout."),
"10-pdflib":("PDF Library Reader","documents","A document library and PDF reading interface."),
"11-codepad":("Code Editor Workspace","code","A code editing interface with an assistant panel."),
"12-pdfdark":("Dark PDF Reader","documents","Dark document reading and annotation layout."),
"13-pdflight":("Light PDF Reader","documents","Light document reading layout."),
"14-musicon":("Music Library","music","A music browsing and collection layout."),
"15-torenno":("Video Editing Studio","video-editing","A compact video editing workspace."),
"16-faraway":("Liquid Glass Music Player","music","An atmospheric glass music player."),
"17-fever":("Classic Music Player","music","A classic playback interface."),
"18-kolya":("Glass Media Hub","media","A glass-styled media home screen."),
"19-musyc":("Music Streaming Interface","music","A contemporary music discovery and playback layout."),
"20-statue":("Immersive Now Playing","music","An immersive full-screen listening layout."),
"21-lumen":("Image Editing Workspace","photos","An image editing interface."),
"new-cinema":("Cinema and Episodes","video","A film and episode browsing interface."),
"new-course":("Learning Media Player","video","A lesson-oriented media player."),
"new-gallery":("Photo Gallery","photos","A photo collection and browsing interface."),
"new-hub":("Media Workspace Dashboard","media","A media hub for desktop and tablet."),
"new-ide":("Code Studio with Terminal","code","A light code workspace with an integrated terminal area."),
"new-layers":("Layered Image Editor","photos","A layer-oriented image editing layout."),
"new-signer":("PDF Signing Workspace","documents","Document signing and form layout."),
"new-vinyl":("Record Player Interface","music","A tablet-friendly record-player design."),
"new-podcast":("Podcast Editing Studio","music","A multi-track audio editing interface."),
}

REACT31 = {
"T01Lisso":("Productivity Dashboard","productivity","A structured dashboard and task workspace."),
"T02Spotify":("Favorite Tracks Widget","music","A focused music widget with queue and playback controls."),
"T03Amazon":("Cinematic Nature Player","video","A cinematic player layout with landscape artwork."),
"T04PadEditor":("Tablet Video Editor","video-editing","A touch-oriented editing workspace."),
"T05CutCut":("Creative Video Editor","video-editing","A creative editing interface with a media timeline."),
"T06Viva":("Audio Recorder and Player","music","A recording and playback interface."),
"T07Export":("Image Export Window","photos","A focused export and output settings panel."),
"T08Momo":("Creative Video Maker","video-editing","A video creation workspace."),
"T09Sense":("Relaxation Media App","media","A calm media and wellness-inspired layout."),
"T10PdfLibrary":("PDF Library","documents","A PDF collection and reader interface."),
"T11Code":("Code Editor with Assistant","code","A coding workspace with an assistant panel."),
"T12PdfDark":("Dark PDF Reader","documents","A dark document reader layout."),
"T13PdfLight":("Light PDF Reader","documents","A light document reader layout."),
"T14Musicon":("Music Library","music","A music library and player interface."),
"T15Torenno":("Video Editing Studio","video-editing","A compact editing layout."),
"T16FarAway":("Glass Music Player","music","An atmospheric glass playback interface."),
"T17WinPlayer":("Classic Music Player","music","A tactile classic-style music interface."),
"T18BlueHome":("Glass Music Dashboard","music","A glass-styled music home screen."),
"T19Musyc":("Music App Interface","music","A music browsing and playback interface."),
"T20BlueNow":("Glass Now Playing","music","A focused now-playing interface."),
"T21ImageEditor":("Image Editor","photos","A full image editing workspace."),
"E01Cinema":("Film and Series Player","video","A film and episode player layout."),
"E02Course":("Learning Media Player","video","A lesson and course player layout."),
"E03PhotoLibrary":("Photo Library","photos","A photo library with albums and browsing controls."),
"E04LayerStudio":("Layered Image Studio","photos","A visual editor with a layer-oriented layout."),
"E05PdfSign":("PDF Sign and Forms","documents","A form and document signing workspace."),
"E06Magazine":("Magazine Reader","documents","A two-page publication reading layout."),
"E07Notebook":("Interactive Notebook","code","A notebook-style workspace."),
"E08Review":("Code Review Workspace","code","A code review and terminal workspace."),
"E09Podcast":("Multi-track Podcast Studio","music","A multi-track audio production interface."),
"E10Vinyl":("Record Player","music","A record-player-inspired listening interface."),
}

CINE = {
"alabaster-light":("Alabaster Light","video"),"broadcast-live":("Broadcast Live","video"),
"cyber-hud":("Cyber HUD","video"),"island-pill":("Island Pill","video"),
"neo-brutal":("Neo Brutal","video"),"obsidian-cinema":("Obsidian Cinema","video"),
"pure-minimal":("Pure Minimal","video"),"reels-vertical":("Vertical Reels","video"),
"retro-vhs":("Retro Video","video"),"royal-aurum":("Royal Aurum","video"),
"studio-pro":("Studio Pro","video"),"vision-glass":("Vision Glass","video")
}
FRAME = {
"frame-aurora":("Aurora Frame","video"),"frame-brutal":("Brutal Frame","video"),
"frame-cinema":("Cinema Frame","video"),"frame-classic":("Classic Frame","video"),
"frame-editorial":("Editorial Frame","video"),"frame-glass":("Glass Frame","video"),
"frame-minimal":("Minimal Frame","video"),"frame-neon":("Neon Frame","video"),
"frame-orbit":("Orbit Frame","video"),"frame-sunset":("Sunset Frame","video")
}

def make(id, title, cat, desc, source, preview, kind):
    cat_en, cat_ar = CAT[cat]
    return {
        "id": id, "title": title, "category": cat,
        "categoryLabel": cat_en, "categoryLabelAr": cat_ar,
        "description": desc, "source": source,
        "preview": preview, "kind": kind,
        "screenshot": "screenshots/" + id + ".webp",
        "download": "downloads/" + id + ".zip",
        "status": "catalogued",
    }

def main():
    items=[]
    a1=EX/"archive-01-templates-30"
    for stem,(title,cat,desc) in HTML30.items():
        src=a1/(stem+".html")
        items.append(make("html-"+stem,title,cat,desc,src.relative_to(ROOT).as_posix(),"../"+src.relative_to(ROOT).as_posix(),"html"))
    a2=EX/"archive-02-templates-31"
    for comp,(title,cat,desc) in REACT31.items():
        src=a2/"src"/"templates"/(comp+".tsx")
        items.append(make("react-"+comp,title,cat,desc,src.relative_to(ROOT).as_posix(),"previews/react/index.html?id="+comp,"react"))
    a3=EX/"archive-03-cineframe-12-video-players"/"cineframe-12-templates"
    for stem,(title,cat) in CINE.items():
        src=a3/(stem+".html")
        items.append(make("cine-"+stem,title,cat,"An independent video-player visual design.",src.relative_to(ROOT).as_posix(),"../"+src.relative_to(ROOT).as_posix(),"html"))
    a4=EX/"archive-04-frame-10-video-players"/"frame-video-players"
    for stem,(title,cat) in FRAME.items():
        src=a4/(stem+".html")
        items.append(make("frame-"+stem,title,cat,"An independent video-player visual design.",src.relative_to(ROOT).as_posix(),src.relative_to(ROOT).as_posix(),"html"))
    music=EX/"archive-05-develop-music-player-templates"
    items.append(make("music-haze","Four-Skin Music Player","music",
        "One complete player design with four selectable visual skins.",
        music.relative_to(ROOT).as_posix(),"previews/music/index.html","project"))
    gallery=EX/"archive-06-code"
    items.append(make("memory-gallery","Memory Timeline Gallery","gallery",
        "A visual photo collection organized into time-based views.",
        gallery.relative_to(ROOT).as_posix(),"previews/memory/index.html","project"))
    root_projects=[
      ("project-folders","Folder Workspace","productivity","A project-folder dashboard source project.","Folders UI"),
      ("project-image-scroll","Infinite Image Gallery","gallery","An image browsing and time-machine source project.","Infinite Scrolling Images"),
      ("project-chat-landing","Conversational Landing Page","media","A conversational landing-page source project.","Polar.ai - Chatbot Landing Template"),
      ("project-music-screen","Music Player Screen","music","A dedicated music-player screen source project.","صفحة التشغيل music"),
    ]
    for id,title,cat,desc,folder in root_projects:
        items.append(make(id,title,cat,desc,folder,"","source-project"))
    items.sort(key=lambda x:(x["category"],x["title"].casefold(),x["id"]))
    OUT.parent.mkdir(parents=True,exist_ok=True)
    OUT.write_text(json.dumps(items,ensure_ascii=False,indent=2),encoding="utf-8")
    md=["# Template catalog","",f"- Catalogued entries: {len(items)}","- Original ZIP files remain unchanged.","- Source-only projects are marked as such and are not falsely presented as rendered previews.",""]
    for key,(en,ar) in CAT.items():
        group=[x for x in items if x["category"]==key]
        if not group: continue
        md += [f"## {en} / {ar} ({len(group)})",""]
        for x in group:
            md.append(f"- **{x['title']}** — {x['id']} · {x['kind']} · source: {x['source']}")
        md.append("")
    (OUT.parent.parent/"TEMPLATE_CATALOG.md").write_text("\n".join(md),encoding="utf-8")
    print(json.dumps({"catalog_entries":len(items),"by_category":{k:sum(1 for x in items if x["category"]==k) for k in CAT}},ensure_ascii=False))

if __name__=="__main__":
    main()
