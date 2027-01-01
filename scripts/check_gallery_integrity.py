#!/usr/bin/env python3
from __future__ import annotations
import json, sys, zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
GALLERY=ROOT/'Media-Template-Studio'
PUBLIC=GALLERY/'public'
catalog=json.loads((PUBLIC/'catalog.json').read_text('utf-8'))
report_path=GALLERY/'SCREENSHOT_REPORT.json'
if not report_path.exists(): raise SystemExit('Missing screenshot report')
report=json.loads(report_path.read_text('utf-8'))
errors=[]
for item in catalog:
    ident=item.get('id','<unknown>')
    if not item.get('preview'): errors.append((ident,'preview','empty route'))
    if item.get('previewStatus')!='verified': errors.append((ident,'previewStatus',item.get('previewStatus')))
    for field in ('download','screenshot'):
        value=item.get(field)
        if not value:
            errors.append((ident,field,'empty'))
            continue
        path=PUBLIC/value
        if not path.exists(): errors.append((ident,field,'missing file '+str(path)))
    zip_path=PUBLIC/item.get('download','')
    if zip_path.exists():
        try:
            with zipfile.ZipFile(zip_path) as archive:
                bad=archive.testzip()
                names=set(archive.namelist())
                if bad: errors.append((ident,'zip','CRC error '+bad))
                if 'README.md' not in names: errors.append((ident,'zip','README.md missing'))
                if not any(n.startswith('preview/') for n in names): errors.append((ident,'zip','preview missing'))
        except Exception as exc: errors.append((ident,'zip',str(exc)))
    if item.get('kind')=='project' and item.get('preview'):
        if not (PUBLIC/item['preview']).exists(): errors.append((ident,'project-preview','missing output html'))
packages=list((PUBLIC/'downloads').glob('*.zip'))
images=list((PUBLIC/'screenshots').glob('*.png'))
if report.get('catalogEntries')!=len(catalog): errors.append(('report','catalogEntries',report.get('catalogEntries')))
if report.get('livePreviewsVerified')!=len(catalog): errors.append(('report','verified',report.get('livePreviewsVerified')))
if report.get('previewFailures')!=0: errors.append(('report','failures',report.get('previewFailures')))
summary={'catalog_entries':len(catalog),'packages':len(packages),'screenshots':len(images),'verified_previews':report.get('livePreviewsVerified'),'preview_failures':report.get('previewFailures'),'errors':errors}
print(json.dumps(summary,ensure_ascii=False,indent=2))
if errors or len(packages)!=len(catalog) or len(images)!=len(catalog): sys.exit(1)
