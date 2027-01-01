#!/usr/bin/env python3
"""Audit template text for brand/person references and flag likely portrait assets."""
import json, re
from pathlib import Path

ROOT=Path.cwd()
SCAN=[ROOT/"projects"/"folders-ui",ROOT/"projects"/"infinite-scrolling-images",ROOT/"projects"/"chat-workspace-landing",
      ROOT/"projects"/"music-player",ROOT/"Templates"/"Extracted"]
TEXT_EXT={".html",".htm",".tsx",".ts",".jsx",".js",".css",".json",".md",".txt",".svg",".yml",".yaml"}
TERMS=[
 ("Amazon",r"\bAmazon\b"),("Spotify",r"\bSpotify\b"),("Google",r"\bGoogle(?: Fonts| Analytics| APIs)?\b"),
 ("YouTube",r"\bYouTube\b"),("Instagram",r"\bInstagram\b"),("TikTok",r"\bTikTok\b"),
 ("LinkedIn",r"\bLinkedIn\b"),("Vercel",r"\bVercel\b"),("v0",r"\bv0\.app\b"),
 ("Figma",r"\bFigma\b"),("Claude",r"\bClaude\b"),("OpenAI",r"\bOpenAI\b"),
 ("Apple",r"\bApple\b"),("Microsoft",r"\bMicrosoft\b"),("Adobe",r"\bAdobe\b"),
 ("Netflix",r"\bNetflix\b"),("Disney",r"\bDisney(?:\+)?\b"),("Twitch",r"\bTwitch\b"),
 ("Facebook",r"\bFacebook\b"),("Twitter",r"\bTwitter\b"),("Reddit",r"\bReddit\b"),
 ("HBO",r"\bHBO\b"),("Prime Video",r"\bPrime Video\b"),
 ("Fudail Zafar",r"\bFudail\s+Zafar\b"),("Metro Boomin",r"\bMetro\s+Boomin\b"),
 ("DenMine",r"\bDenMine\b"),("Juan",r"\bJuan\b"),
]
COMPILED=[(name,re.compile(pattern,re.I)) for name,pattern in TERMS]
IMAGE_EXT={".png",".jpg",".jpeg",".webp",".avif",".gif"}
PERSON_HINT=re.compile(r"(?:^|[-_\s])(me|avatar|portrait|profile|selfie|person|face|woman|man|collab|user)(?:[-_\s.]|$)",re.I)

def main():
    hits=[]; images=[]; total=0
    for base in SCAN:
        if not base.exists(): continue
        for p in base.rglob("*"):
            if not p.is_file() or any(x in {".git","node_modules",".next","dist","build"} for x in p.parts): continue
            total+=1
            rel=p.relative_to(ROOT).as_posix()
            if p.suffix.lower() in IMAGE_EXT:
                if PERSON_HINT.search(p.name): images.append({"path":rel,"reason":"filename suggests a portrait/avatar; visually inspect"})
                continue
            if p.suffix.lower() not in TEXT_EXT or p.stat().st_size>5_000_000: continue
            try: data=p.read_text(encoding="utf-8",errors="ignore")
            except Exception: continue
            found=[]
            for name,rx in COMPILED:
                for m in rx.finditer(data):
                    line=data.count("\n",0,m.start())+1
                    found.append({"term":name,"line":line,"sample":data[max(0,m.start()-65):min(len(data),m.end()+90)].replace("\n"," ")[:190]})
            if found: hits.append({"path":rel,"matches":found[:80],"match_count":len(found)})
    report={"files_scanned":total,"files_with_brand_or_person_text":len(hits),"portrait_suspect_assets":len(images),"text_hits":hits,"image_flags":images}
    (ROOT/"BRANDING_AND_IMAGE_AUDIT.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
    lines=["# Branding and image audit","",f"- Files scanned: {total}",f"- Files with possible company/platform/person references: {len(hits)}",f"- Image files flagged for visual review: {len(images)}","",
           "This is an automated candidate report, not a claim that every match is a visible brand or identifiable person.",""]
    for item in hits:
        lines += [f"## {item['path']} ({item['match_count']} matches)",""]
        for m in item["matches"][:25]:
            lines.append(f"- Line {m['line']}: {m['term']} — {m['sample']}")
        lines.append("")
    lines += ["## Images requiring visual review",""]
    lines += [f"- {x['path']}" for x in images] or ["- None flagged by filename."]
    (ROOT/"BRANDING_AND_IMAGE_AUDIT.md").write_text("\n".join(lines),encoding="utf-8")
    print(json.dumps({"files_scanned":total,"text_hits":len(hits),"image_flags":len(images)},ensure_ascii=False))

if __name__=="__main__": main()
