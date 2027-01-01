#!/usr/bin/env python3
from __future__ import annotations
import argparse, json, re, shutil, zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EX = ROOT / 'Templates' / 'Extracted'
GALLERY = ROOT / 'Media-Template-Studio'
PUBLIC = GALLERY / 'public'
CATALOG = PUBLIC / 'catalog.json'
DOWNLOADS = PUBLIC / 'downloads'
SCREENSHOTS = PUBLIC / 'screenshots'

CATEGORIES = {
 'productivity': 'الإنتاجية', 'music': 'مشغلات موسيقى', 'video': 'مشغلات فيديو',
 'video-editing': 'تحرير الفيديو', 'photos': 'الصور', 'documents': 'المستندات',
 'code': 'الأكواد', 'media': 'مساحات الوسائط', 'gallery': 'معارض الصور'
}

A1 = {
 '01-lisso': ('مساحة عمل المستندات PDF', 'documents', 'واجهة مستندات وPDF مستقلة.'),
 '02-borderline': ('مشغل صوت زجاجي', 'music', 'مشغل صوت مصغر بواجهة زجاجية.'),
 '03-amazon': ('مشغل فيديو سينمائي', 'video', 'واجهة تشغيل فيديو سينمائية.'),
 '04-bts': ('محرر فيديو للتابلت', 'video-editing', 'واجهة تحرير فيديو للشاشات اللوحية.'),
 '05-cutcut': ('محرر فيديو بمسارات زمنية', 'video-editing', 'محرر فيديو بواجهة Timeline.'),
 '06-viva': ('استوديو تسجيل الصوت', 'music', 'واجهة تسجيل وتشغيل صوت.'),
 '07-exporter': ('استوديو تصدير الصور', 'photos', 'واجهة تصدير ومعالجة الصور.'),
 '08-momo': ('مساحة إنشاء الفيديو', 'video-editing', 'واجهة إنشاء وتحضير الفيديو.'),
 '09-sense': ('مساحة ميديا هادئة', 'media', 'واجهة وسائط متعددة الأقسام.'),
 '10-pdflib': ('مكتبة PDF', 'documents', 'مكتبة مستندات مع استعراض الملفات.'),
 '11-codepad': ('محرر أكواد', 'code', 'واجهة محرر أكواد وأدوات مطور.'),
 '12-pdfdark': ('قارئ مستندات داكن', 'documents', 'قارئ PDF بواجهة داكنة.'),
 '13-pdflight': ('قارئ مستندات فاتح', 'documents', 'قارئ PDF بواجهة فاتحة.'),
 '14-musicon': ('مكتبة موسيقى', 'music', 'مكتبة موسيقى وقائمة تشغيل.'),
 '15-torenno': ('استوديو تحرير الفيديو', 'video-editing', 'واجهة تحرير فيديو.'),
 '16-faraway': ('مشغل موسيقى زجاجي', 'music', 'مشغل موسيقى بخلفية مرئية.'),
 '17-fever': ('مشغل صوت كلاسيكي', 'music', 'مشغل صوت بتصميم كلاسيكي.'),
 '18-kolya': ('مركز وسائط زجاجي', 'media', 'مركز ميديا بواجهة زجاجية.'),
 '19-musyc': ('مساحة بث موسيقي', 'music', 'واجهة مكتبة موسيقى.'),
 '20-statue': ('واجهة التشغيل الغامرة', 'music', 'واجهة Now Playing مستقلة.'),
 '21-lumen': ('استوديو تحرير الصور', 'photos', 'واجهة تحرير الصور.'),
 'new-cinema': ('مشغل سينما', 'video', 'مشغل أفلام ومسلسلات.'),
 'new-course': ('مشغل الدروس', 'video', 'مشغل فيديو تعليمي.'),
 'new-gallery': ('معرض الصور', 'gallery', 'معرض وعارض صور.'),
 'new-layers': ('استوديو تحرير بالطبقات', 'photos', 'محرر صور بالطبقات.'),
 'new-ide': ('مساحة IDE', 'code', 'محرر أكواد وأدوات طرفية.'),
 'new-signer': ('استوديو توقيع PDF', 'documents', 'واجهة توقيع وتعبئة PDF.'),
 'new-vinyl': ('مشغل الأسطوانات', 'music', 'واجهة تشغيل موسيقى كلاسيكية.'),
 'new-podcast': ('استوديو البودكاست', 'video-editing', 'واجهة تحرير بودكاست.'),
 'new-hub': ('مركز الوسائط', 'media', 'مركز وسائط للكمبيوتر والتابلت.')
}

CINE = {
 'obsidian-cinema':'أوبسيديان سينما','vision-glass':'فيجن جلاس','royal-aurum':'أوروم الملكي',
 'studio-pro':'استوديو برو','island-pill':'الجزيرة العائمة','pure-minimal':'مينيمال نقي',
 'alabaster-light':'ألاباستر لايت','neo-brutal':'نيو بروتال','cyber-hud':'سايبر HUD',
 'broadcast-live':'واجهة البث','reels-vertical':'مشغل عمودي','retro-vhs':'مشغل ريترو VHS'
}

FRAME = {
 'cinema':'سينما','glass':'زجاج','minimal':'مينيمال','classic':'كلاسيكي',
 'neon':'نيون','studio':'استوديو','retro':'ريترو','orbit':'أوربت'
}

REACT = {
 'T01Lisso':('لوحة إنتاجية','productivity'), 'T02Spotify':('ودجت الأغاني المفضلة','music'),
 'T03Amazon':('مشغل فيديو الغابة','video'), 'T04PadEditor':('محرر فيديو للتابلت','video-editing'),
 'T05CutCut':('استوديو تحرير الفيديو','video-editing'), 'T06Viva':('مسجل ومشغل صوت','music'),
 'T07Export':('لوحة تصدير الصور','photos'), 'T08Momo':('منشئ الفيديو','video-editing'),
 'T09Sense':('مساحة ميديا','media'), 'T10PdfLibrary':('مكتبة PDF','documents'),
 'T11Code':('محرر أكواد','code'), 'T12PdfDark':('قارئ PDF داكن','documents'),
 'T13PdfLight':('قارئ PDF فاتح','documents'), 'T14Musicon':('مشغل موسيقى','music'),
 'T15Torenno':('مساحة تحرير فيديو','video-editing'), 'T16FarAway':('مشغل موسيقى زجاجي','music'),
 'T17WinPlayer':('مشغل كلاسيكي','music'), 'T18BlueHome':('لوحة الموسيقى الرئيسية','media'),
 'T19Musyc':('واجهة بث الموسيقى','music'), 'T20BlueNow':('واجهة التشغيل الآن','music'),
 'T21ImageEditor':('محرر الصور','photos'), 'E01Cinema':('مشغل سينما','video'),
 'E02Course':('مشغل تعليمي','video'), 'E03PhotoLibrary':('مكتبة الصور','gallery'),
 'E04LayerStudio':('استوديو صور بالطبقات','photos'), 'E05PdfSign':('توقيع PDF','documents'),
 'E06Magazine':('قارئ المجلات','documents'), 'E07Notebook':('دفتر تفاعلي','code'),
 'E08Review':('مراجعة الأكواد','code'), 'E09Podcast':('استوديو بودكاست','video-editing'),
 'E10Vinyl':('مشغل الأسطوانات','music')
}

PROJECTS = [
 ('projects/folders-ui','project-folders-ui','واجهة إدارة المجلدات','productivity','مشروع واجهة كامل لإدارة مساحات ومجلدات المشاريع.','folders-ui'),
 ('projects/infinite-scrolling-images','project-infinite-scrolling-images','معرض الصور بالتمرير','gallery','مشروع مستقل لعرض الصور والتمرير المستمر.','infinite-scrolling-images'),
 ('projects/chat-workspace-landing','project-chat-workspace-landing','واجهة مساحة دردشة','media','قالب واجهة هبوط ودردشة تفاعلية.','chat-workspace-landing'),
 ('projects/music-player','project-music-player','مشغل الموسيقى الرئيسي','music','مشروع واجهة مشغل الموسيقى.','music-player'),
 ('archive-05-develop-music-player-templates','project-music-player-templates','مشروع مشغل موسيقى مستقل','music','مشروع Vite وReact لمشغل موسيقى.','music-player-templates'),
 ('archive-06-code','project-memories-gallery','معرض الذكريات','gallery','مشروع معرض صور وذكريات كامل.','memories-gallery')
]

def entry(id, title, category, desc, group, kind, source, preview=''):
    return {'id':id,'title':title,'description':desc,'category':category,
      'categoryLabelAr':CATEGORIES[category],'kind':kind,'source':source,
      'preview':preview,'download':'downloads/'+id+'.zip','screenshot':''}

def collect():
    rows=[]
    a1=EX/'archive-01-templates-30'
    for p in sorted(a1.glob('*.html')):
        if p.stem=='index': continue
        title,cat,desc=A1.get(p.stem,(p.stem.replace('-',' ').title(),'media','قالب HTML مستقل.'))
        rel=p.relative_to(ROOT).as_posix()
        rows.append(entry('html-'+p.stem,title,cat,desc,'HTML Collection 30','html',rel,rel))
    a3=EX/'archive-03-cineframe-12-video-players'/'cineframe-12-templates'
    for p in sorted(a3.glob('*.html')):
        if p.stem=='index': continue
        rel=p.relative_to(ROOT).as_posix()
        title=CINE.get(p.stem,p.stem.replace('-',' ').title())
        rows.append(entry('cine-'+p.stem,title,'video','مشغل فيديو مستقل مع عناصر تحكم متخصصة.','CineFrame 12','html',rel,rel))
    a4=EX/'archive-04-frame-10-video-players'/'frame-video-players'
    for p in sorted(a4.glob('*.html')):
        title=FRAME.get(p.stem.replace('frame-',''),p.stem.replace('-',' ').title())
        rel=p.relative_to(ROOT).as_posix()
        rows.append(entry('frame-'+p.stem,title+' — مشغل فيديو','video','قالب مشغل فيديو مستقل من مجموعة Frame.','Frame Video Players 10','html',rel,rel))
    a2=EX/'archive-02-templates-31'/'src'/'templates'
    for p in sorted(a2.glob('*.tsx')):
        if p.stem not in REACT: continue
        title,cat=REACT[p.stem]
        rel=p.relative_to(ROOT).as_posix()
        preview='previews/react/'+p.stem+'/index.html'
        rows.append(entry('react-'+p.stem.lower(),title,cat,'مكوّن React أصلي مع مصدره وأصوله المرتبطة.', 'React Template Collection 31','react',rel,preview))
    for folder,item_id,title,cat,desc,preview_slug in PROJECTS:
        if folder.startswith('archive-05'): source=(EX/'archive-05-develop-music-player-templates')
        elif folder.startswith('archive-06'): source=(EX/'archive-06-code')
        else: source=ROOT/folder
        if not source.exists():
            raise FileNotFoundError(f"Complete project source is missing: {folder}")
        rel=source.relative_to(ROOT).as_posix()
        preview='previews/projects/'+preview_slug+'/index.html'
        rows.append(entry(item_id,title,cat,desc,'Complete Source Projects','project',rel,preview))
    return rows

def write_catalog(rows):
    PUBLIC.mkdir(parents=True,exist_ok=True)
    prior={}
    if CATALOG.exists():
        try:
            previous=json.loads(CATALOG.read_text('utf-8'))
            prior={item.get('id'):item for item in previous if isinstance(item,dict)}
        except Exception:
            prior={}
    for item in rows:
        old=prior.get(item['id'],{})
        item['screenshot']=old.get('screenshot',item.get('screenshot',''))
        if old.get('screenshotStatus'): item['screenshotStatus']=old['screenshotStatus']
        if old.get('previewStatus'): item['previewStatus']=old['previewStatus']
        if old.get('previewWarnings'): item['previewWarnings']=old['previewWarnings']
    DOWNLOADS.mkdir(parents=True,exist_ok=True)
    SCREENSHOTS.mkdir(parents=True,exist_ok=True)
    (PUBLIC/'previews').mkdir(parents=True,exist_ok=True)
    CATALOG.write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
    return rows

def add_file(zf, source, arcname):
    if source.is_file(): zf.write(source,arcname)

def package_source(entry,zf):
    source=ROOT/entry['source']
    skip={'.git','node_modules','dist','.next','.turbo','__pycache__'}
    for p in sorted(source.rglob('*')):
        if not p.is_file() or any(part in skip for part in p.relative_to(source).parts): continue
        rel=p.relative_to(source).as_posix()
        if rel in {'AGENTS.md','CLAUDE.md'}: continue
        if rel.startswith('.figma/') and rel != '.figma/make/site.json': continue
        zf.write(p,'project/'+rel)

def package_html(entry,zf):
    source=ROOT/entry['source']
    add_file(zf,source,'source/'+source.name)
    if source.parent.name=='frame-video-players':
        add_file(zf,source.parent/'demo-cliffs.jpg','source/demo-cliffs.jpg')
        add_file(zf,source.parent/'demo-cliffs.mp4','source/demo-cliffs.mp4')

def package_react(entry,zf):
    source=ROOT/entry['source']
    base=EX/'archive-02-templates-31'/'src'
    add_file(zf,source,'src/templates/'+source.name)
    add_file(zf,base/'kit.tsx','src/kit.tsx')
    add_file(zf,base/'index.css','src/index.css')
    text=source.read_text('utf-8',errors='replace')
    refs=set(re.findall(r"""["']((?:t\d{2}|x)/[^"']+)["']""",text))
    asset_dirs={ref.split('/')[0] for ref in refs}
    for directory in sorted(asset_dirs):
        folder=base/'assets'/directory
        if folder.exists():
            for asset in sorted(folder.rglob('*.jpg')):
                add_file(zf,asset,'src/assets/'+directory+'/'+asset.relative_to(folder).as_posix())
    key=source.stem
    main_source=(
        'import React from "react";\n'
        'import { createRoot } from "react-dom/client";\n'
        'import "./index.css";\n'
        'import Template from "./templates/'+key+'.tsx";\n'
        'createRoot(document.getElementById("root")!).render(<Template />);\n'
    )
    zf.writestr('src/main.tsx',main_source)
    zf.writestr('index.html',
        '<!doctype html><html><head><meta charset="UTF-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>'+entry['title']+'</title></head><body style="margin:0">'
        '<div id="root"></div><script type="module" src="./src/main.tsx"></script>'
        '</body></html>')
    zf.writestr('vite.config.js',
        'import { defineConfig } from "vite";\n'
        'import react from "@vitejs/plugin-react";\n'
        'import tailwindcss from "@tailwindcss/vite";\n'
        'export default defineConfig({base:"./",plugins:[react(),tailwindcss()]});\n')
    pkg={
      'name':'joseph-mr-'+entry['id'],'private':True,'version':'1.0.0','type':'module',
      'scripts':{'dev':'vite','build':'vite build','preview':'vite preview'},
      'dependencies':{'react':'19.2.0','react-dom':'19.2.0','lucide-react':'^0.577.0'},
      'devDependencies':{'vite':'^7.3.1','@vitejs/plugin-react':'^5.1.1',
        '@tailwindcss/vite':'^4.1.17','tailwindcss':'^4.1.17','typescript':'^5.9.3'}
    }
    zf.writestr('package.json',json.dumps(pkg,ensure_ascii=False,indent=2))
    zf.writestr('source/README.md',
      '# '+entry['title']+'\n\n'+entry['description']+
      '\n\n## Contents\n- Original TSX component\n- Shared component kit and stylesheet\n'
      '- Referenced local image assets\n- Vite entry point and configuration\n\n'
      '## Run locally\nInstall dependencies with npm install, then run npm run dev. '
      'Create a production bundle with npm run build.\n')

def build_packages(rows):
    for item in rows:
        dest=DOWNLOADS/(item['id']+'.zip')
        with zipfile.ZipFile(dest,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=8) as zf:
            zf.writestr('README.md','# '+item['title']+'\n\n'+item['description']+'\n\nOriginal source path: '+item['source']+'\n')
            if item['kind']=='html': package_html(item,zf)
            elif item['kind']=='react': package_react(item,zf)
            else: package_source(item,zf)
            screenshot=PUBLIC/item['screenshot'] if item['screenshot'] else None
            if screenshot and screenshot.exists(): add_file(zf,screenshot,'preview/'+screenshot.name)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--catalog-only',action='store_true')
    parser.add_argument('--packages-only',action='store_true')
    args=parser.parse_args()
    rows=collect()
    rows=write_catalog(rows)
    if not args.catalog_only: build_packages(rows)
    print(json.dumps({'catalog_entries':len(rows),'packages':sum(1 for x in rows if (DOWNLOADS/(x['id']+'.zip')).exists())},ensure_ascii=False))

if __name__=='__main__': main()