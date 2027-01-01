#!/usr/bin/env python3
"""Generate Arabic-first bilingual folder guides and file indexes."""
from __future__ import annotations
import os
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKIP = {".git", ".github", "node_modules", ".next", ".turbo", "dist", "out", "build", "__pycache__", ".vercel", ".cache"}

AR = {
 "source-archives":"أرشيفات الملفات الأصلية",
 "templates":"القوالب",
 "video-player-designs":"تصميمات مشغلات الفيديو",
 "music-player-options":"خيارات مشغلات الموسيقى",
 "memories-gallery":"معرض الذكريات",
 "excluded":"الملفات المستبعدة",
 "projects":"المشروعات والتطبيقات",
 "folders-ui":"واجهة إدارة المجلدات",
 "infinite-scrolling-images":"معرض الصور بالتمرير المستمر",
 "chat-workspace-landing":"واجهة مساحة الدردشة",
 "music-player":"مشغل الموسيقى",
 "Media-Template-Studio":"استوديو قوالب الوسائط",
 "preview-app":"تطبيق معاينة مكونات React",
 "Templates":"مجموعات القوالب",
 "Extracted":"الملفات المستخرجة",
 "archive-01-templates-30":"المجموعة 01 — ثلاثون قالب HTML",
 "archive-02-templates-31":"المجموعة 02 — قوالب React وواجهات إضافية",
 "archive-03-cineframe-12-video-players":"المجموعة 03 — اثنا عشر تصميمًا من CineFrame",
 "archive-04-frame-10-video-players":"المجموعة 04 — عشرة تصميمات Frame",
 "archive-05-develop-music-player-templates":"المجموعة 05 — مشروعات مشغلات الموسيقى",
 "archive-06-code":"المجموعة 06 — مشروع معرض الذكريات",
 "cineframe-12-templates":"قوالب CineFrame الاثنا عشر",
 "frame-video-players":"مشغلات الفيديو العشرة",
 "Backend":"المرجع الخلفي والبنية الخلفية",
 "assets":"الأصول والوسائط",
 "docs":"مركز التوثيق",
 "experiments":"التجارب والنماذج الأولية",
 "early-portfolio":"النموذج الأولي للمعرض",
 "scripts":"أدوات الأتمتة والبناء",
 "legacy":"الأدوات القديمة المحفوظة",
 "app":"التطبيق والمسارات",
 "components":"المكونات البرمجية",
 "ui":"عناصر واجهة المستخدم",
 "project-folder":"مكونات مجلدات المشروعات",
 "contexts":"سياقات التطبيق والحالة المشتركة",
 "hooks":"خطافات React",
 "lib":"المكتبات المساعدة والمنطق المشترك",
 "public":"الأصول والملفات العامة",
 "icons":"الأيقونات",
 "images":"الصور",
 "styles":"ملفات الأنماط والتنسيق",
 "src":"المصدر البرمجي",
 "player":"مكونات مشغل الوسائط",
 "utils":"الأدوات المساعدة",
 ".figma":"إعدادات Figma",
 "make":"إعدادات Figma Make",
 "motion":"إعدادات الحركة",
 "t01":"أصول القالب 01","t02":"أصول القالب 02","t03":"أصول القالب 03",
 "t04":"أصول القالب 04","t05":"أصول القالب 05","t06":"أصول القالب 06","t07":"أصول القالب 07",
 "t08":"أصول القالب 08","t09":"أصول القالب 09","t10":"أصول القالب 10","t11":"أصول القالب 11",
 "t12":"أصول القالب 12","t13":"أصول القالب 13",
 "t14":"أصول القالب 14","t15":"أصول القالب 15","t16":"أصول القالب 16",
 "t17":"أصول القالب 17","t18":"أصول القالب 18","t19":"أصول القالب 19",
 "t20":"أصول القالب 20","t21":"أصول القالب 21","x":"أصول مشتركة بين القوالب"
}
TOKENS = {
 "source":"مصدر","sources":"مصادر","archive":"أرشيف","archives":"أرشيفات",
 "template":"قالب","templates":"قوالب","video":"فيديو","player":"مشغل","players":"مشغلات",
 "music":"موسيقى","project":"مشروع","projects":"مشروعات","folder":"مجلد","folders":"مجلدات",
 "ui":"واجهة","infinite":"مستمر","scrolling":"تمرير","images":"صور","image":"صورة",
 "chat":"دردشة","workspace":"مساحة عمل","landing":"صفحة هبوط","studio":"استوديو",
 "preview":"معاينة","previews":"معاينات","app":"تطبيق","assets":"أصول","public":"عام",
 "src":"مصدر","extracted":"مستخرج","code":"كود","docs":"توثيق","scripts":"أدوات برمجية",
 "backend":"خلفية","experiments":"تجارب","early":"أولي","portfolio":"معرض أعمال",
 "icons":"أيقونات","components":"مكونات","hooks":"خطافات","contexts":"سياقات",
 "lib":"مكتبات مساعدة","styles":"أنماط","style":"نمط","design":"تصميم","designs":"تصميمات",
 "frame":"إطار","cineframe":"سينما فريم","memories":"ذكريات","gallery":"معرض",
 "excluded":"مستبعد","legacy":"قديم","utils":"أدوات مساعدة","make":"إنشاء","motion":"حركة",
 "data":"بيانات","config":"إعدادات","types":"أنواع","type":"نوع","fonts":"خطوط",
 "font":"خط","readme":"دليل تعريفي","index":"فهرس","guide":"دليل","report":"تقرير",
 "extraction":"استخراج","audit":"مراجعة","brand":"هوية بصرية","branding":"علامة تجارية",
 "rights":"حقوق","system":"نظام","file":"ملف","files":"ملفات","format":"تنسيق",
 "formats":"تنسيقات","repository":"مستودع","map":"خريطة","documentation":"توثيق",
 "notes":"ملاحظات","workflow":"سير عمل","workflows":"مسارات العمل","pages":"صفحات",
 "page":"صفحة","project":"مشروع","studio":"استوديو"
}
FILE_TITLES = {
 "README.md":"الدليل التعريفي للمجلد",
 "FOLDER_GUIDE.md":"دليل المجلد ومحتوياته",
 "FILE_INDEX.md":"فهرس الملفات والروابط",
 "SOURCE_ARCHIVE.md":"بطاقة مصدر الأرشيف",
 "AGENTS.md":"تعليمات وكيل التطوير",
 "CLAUDE.md":"تعليمات Claude",
 "LICENSE":"ملف الترخيص",
 "package.json":"تعريف المشروع والحزم والأوامر",
 "package-lock.json":"قفل إصدارات الاعتماديات",
 "pnpm-lock.yaml":"قفل إصدارات حزم pnpm",
 "yarn.lock":"قفل إصدارات حزم Yarn",
 "index.html":"صفحة الدخول أو المعاينة الرئيسية",
 "main.js":"نقطة تشغيل JavaScript الرئيسية",
 "main.tsx":"نقطة تشغيل واجهة React",
 "App.tsx":"المكوّن الرئيسي للتطبيق",
 "index.css":"ملف الأنماط العام",
 "next.config.mjs":"إعدادات بناء Next.js",
 "vite.config.ts":"إعدادات بناء Vite",
 "vite.config.js":"إعدادات بناء Vite",
 "catalog.json":"بيانات فهرس القوالب",
 "SCREENSHOT_REPORT.json":"تقرير اختبارات لقطات المعاينة",
 "ARCHIVE_EXTRACTION_REPORT.md":"تقرير استخراج الأرشيفات",
 "THIRD_PARTY_NOTICES.md":"إشعارات تراخيص الأطراف الثالثة",
 "REPOSITORY_GUIDE.md":"الدليل العام للمستودع",
 "REPOSITORY_MAP.md":"خريطة بنية المستودع",
 "SOURCE_ARCHIVES.md":"سجل الأرشيفات الأصلية وبصماتها",
 "PREVIEW_SYSTEM.md":"دليل نظام المعاينات",
 "FILE_TYPES.md":"مرجع أنواع الملفات والامتدادات",
 "ASSET_RIGHTS_AND_BRANDING.md":"سياسة الأصول والعلامات والحقوق",
 "generate_repository_docs.py":"مولّد أدلة المجلدات وفهارس الملفات",
 "build_studio_catalog.py":"مولّد كتالوج المعرض وحزم التنزيل",
 "build_project_previews.mjs":"أداة بناء معاينات المشروعات الكاملة",
 "capture-screenshots.mjs":"أداة التقاط لقطات المعاينة والتحقق منها",
 "pages.yml":"سير بناء المعرض والتحقق منه",
 "pages-default-branch.yml":"سير نشر الموقع عبر الفرع الرئيسي",
 "repository-prep.yml":"سير تجهيز الأرشيفات وفهرستها",
 "mark.svg":"الشعار الرمزي لاستوديو القوالب",
 "wordmark.svg":"الشعار النصي العربي والإنجليزي",
 ".markdownlint-cli2.jsonc":"إعدادات فحص مستندات Markdown",
 ".prettierrc.json":"إعدادات التنسيق الموحد للمستندات",
 ".prettierignore":"قائمة الملفات المستثناة من التنسيق",
 "open.html":"صفحة معاينة مكونات React",
 "source-notes.md":"ملاحظات مصدر القوالب"
}
KINDS = {
 ".html":"صفحة ويب مستقلة / HTML",".htm":"صفحة ويب مستقلة / HTML",
 ".tsx":"مكوّن React وTypeScript / TSX",".jsx":"مكوّن React / JSX",
 ".ts":"مصدر TypeScript / TS",".js":"مصدر JavaScript / JS",".mjs":"وحدة JavaScript / MJS",
 ".py":"أداة أو سكربت Python",".css":"ملف تنسيقات / CSS",".scss":"ملف تنسيقات Sass / SCSS",
 ".json":"بيانات أو إعدادات منظمة / JSON",".yaml":"إعدادات YAML",".yml":"سير أتمتة GitHub Actions / YAML",
 ".md":"مستند Markdown",".zip":"أرشيف مضغوط / ZIP",".png":"صورة PNG",".jpg":"صورة JPEG",
 ".jpeg":"صورة JPEG",".webp":"صورة WebP",".svg":"رسم متجهي SVG",".mp4":"فيديو MP4",
 ".mp3":"ملف صوت MP3",".wav":"ملف صوت WAV",".webm":"وسائط WebM",".woff":"خط ويب WOFF",
 ".woff2":"خط ويب WOFF2",".toml":"ملف إعدادات TOML",".txt":"ملف نصي"
}
PURPOSES = {
 "source-archives":"يضم النسخ الأصلية من الأرشيفات المرفوعة، موزعة حسب نوع المجموعة. تُحفظ هذه الملفات كما وردت دون خلطها بنسخ الاستخراج.",
 "templates":"يحتوي على أرشيفات القوالب الأصلية وملاحظات المصدر المصاحبة لها.",
 "video-player-designs":"يضم أرشيفات تصميمات مشغلات الفيديو وملفات التصميم المستقلة المرتبطة بها.",
 "music-player-options":"يضم الأرشيف الأصلي لمشروعات وتصميمات مشغلات الموسيقى الإضافية.",
 "memories-gallery":"يضم أرشيف المصدر الأصلي لمشروع معرض الذكريات.",
 "excluded":"منطقة عزل لملف غير صالح تم استبعاده صراحةً. لا يُفتح ولا يُقرأ ولا يُستخرج.",
 "projects":"مجموعة المشروعات الكاملة. كل مشروع مستقل بمصدره واعتمادياته وأصوله ودليل استخدامه.",
 "folders-ui":"المصدر الكامل لواجهة تنظيم مساحات العمل والمجلدات، بما يشمل المكونات والسياقات والخطافات والأصول.",
 "infinite-scrolling-images":"مشروع كامل لمعرض صور بتمرير مستمر، مع الصفحات والمكونات والأصول وأنماط العرض.",
 "chat-workspace-landing":"مشروع واجهة هبوط ومساحة دردشة، مع المكونات المرئية والأيقونات والأصول.",
 "music-player":"مشروع واجهة مشغل الموسيقى، مع الصفحات والمكونات والمنطق والأصول السمعية والبصرية.",
 "Media-Template-Studio":"المعرض النشط للمستودع؛ يحتوي على واجهة التصفح والكتالوج ومعاينات القوالب ولقطات الشاشة وحزم التنزيل.",
 "preview-app":"مصدر البناء الذي يحوّل مكونات React المنفردة إلى صفحة معاينة معزولة وآمنة داخل إطار العرض.",
 "Templates":"المجموعة الأم لنسخ القوالب المستخرجة من الأرشيفات الأصلية.",
 "Extracted":"يضم ست مجموعات مستقلة من الملفات المستخرجة. لكل أرشيف مجلد منفصل للحفاظ على المصدر والبنية.",
 "Backend":"ملاحظات البنية الخلفية والحدود التقنية للمشروع؛ المعرض الحالي موقع ثابت ولا يحتاج خادم API.",
 "assets":"الأصول المشتركة، مثل الصور والشعار والأيقونات والخطوط.",
 "docs":"مركز التوثيق الذي يشرح البنية والتشغيل والمعاينات والحقوق ومصادر الملفات.",
 "experiments":"نماذج وتجارب سابقة محفوظة بعيدًا عن التطبيق النشط.",
 "early-portfolio":"نسخة مبكرة من واجهة المعرض محفوظة للرجوع إليها، وليست واجهة النشر الأساسية.",
 "scripts":"أدوات الأتمتة والتوثيق وتجهيز الكتالوج وبناء المعاينات واختبار سلامة الملفات.",
 "legacy":"أدوات سابقة محفوظة للمراجعة، ولا تمثل مسار البناء الأساسي الحالي.",
 "app":"مسارات التطبيق وصفحاته وتخطيطاته الرئيسية.",
 "components":"مكونات واجهة قابلة لإعادة الاستخدام بدل تكرار عناصر الشاشة في كل صفحة.",
 "ui":"عناصر واجهة أساسية، مثل الأزرار والقوائم وعناصر التحكم.",
 "contexts":"موفّرات الحالة المشتركة والسياقات التي تربط أجزاء التطبيق.",
 "hooks":"خطافات React لإعادة استخدام السلوك والحالة والتفاعلات.",
 "lib":"منطق مساعد وبيانات ووظائف مشتركة يستخدمها التطبيق.",
 "public":"ملفات ثابتة تُقدَّم مباشرة للمتصفح، مثل الصور والأيقونات والوسائط.",
 "icons":"أيقونات ورسوم صغيرة تُستخدم داخل الواجهات.",
 "images":"صور ثابتة ومواد بصرية تستخدمها الصفحات والمكونات.",
 "styles":"قواعد التنسيق والألوان والخطوط والتخطيط.",
 "src":"المصدر البرمجي الفعلي للمشروع.",
 "player":"مكونات وسلوكيات تشغيل الوسائط.",
 "utils":"دوال مساعدة صغيرة لتنظيم المنطق المتكرر.",
 ".figma":"ملفات مساعدة وإعدادات مولّدة لبيئة Figma Make وCode Layers.",
 "make":"إعدادات وأدوات Figma Make.",
 "motion":"ملفات مرتبطة بإعدادات الحركة والتأثيرات."
}

def file_kind(path: Path) -> str:
    if path.name.lower() in {"package-lock.json","pnpm-lock.yaml","yarn.lock"}:
        return "قفل إصدارات الاعتماديات / Lockfile"
    return KINDS.get(path.suffix.lower(), "ملف دون امتداد معروف" if not path.suffix else "ملف " + path.suffix[1:].upper())

def split_tokens(name: str) -> list[str]:
    value=re.sub(r"([a-z0-9])([A-Z])",r"\1-\2",name)
    value=value.replace("_","-").replace(".","-")
    return [x for x in value.split("-") if x]

def arabic_name(name: str, is_folder: bool=False) -> str:
    if name in AR: return AR[name]
    if name in FILE_TITLES: return FILE_TITLES[name]
    stem=Path(name).stem if not is_folder else name
    tokens=split_tokens(stem)
    words=[TOKENS.get(token.lower()) for token in tokens]
    words=[word for word in words if word]
    if words: return " ".join(words)
    return ("مجموعة غير مصنفة" if is_folder else "عنصر تقني غير مصنف") 

def folder_label(folder: Path) -> str:
    return arabic_name(folder.name, True)

def file_label(path: Path) -> str:
    name=path.name
    if name in FILE_TITLES: return FILE_TITLES[name]
    stem=path.stem
    if re.match(r"^\d{2}-",stem):
        return "قالب رقم "+stem[:2]+" — "+arabic_name(stem[3:])
    if re.match(r"^T\d{2}",stem): return "مكوّن القالب رقم "+stem[1:3]
    if re.match(r"^E\d{2}",stem): return "مكوّن الواجهة رقم "+stem[1:3]
    return "ملف "+file_kind(path)+" — "+arabic_name(stem)

def describe_file(path: Path) -> str:
    name=path.name.lower(); ext=path.suffix.lower()
    if name=="package.json": return "يعرّف اسم المشروع وأوامره واعتماديات التشغيل والبناء."
    if name in {"package-lock.json","pnpm-lock.yaml","yarn.lock"}: return "يثبّت شجرة الاعتماديات بإصدارات محددة لضمان تكرار البناء."
    if name in {"readme.md","folder_guide.md","file_index.md"}: return "مستند عربي للتعريف بالمجلد والتنقل بين ملفاته ومحتوياته."
    if name=="source_archive.md": return "يوثق مسار الأرشيف الأصلي وبصمة SHA-256 وحجم الاستخراج."
    if ext in {".png",".jpg",".jpeg",".webp",".svg"}: return "أصل بصري؛ يجب مراجعة مصدره وحقوق استخدامه قبل إعادة التوزيع."
    if ext==".zip": return "أرشيف مصدر أصلي أو حزمة تنزيل مستقلة."
    if ext in {".html",".htm"}: return "صفحة HTML مستقلة أو نقطة دخول لمعاينة واجهة."
    if ext in {".tsx",".jsx"}: return "مكوّن واجهة أو شاشة مبنية باستخدام React."
    if ext in {".ts",".js",".mjs",".py"}: return "مصدر برمجي أو أداة بناء أو فحص أو أتمتة."
    if ext in {".css",".scss"}: return "قواعد التنسيق المرئي والتخطيط والخطوط والألوان."
    if ext in {".md",".txt"}: return "توثيق أو سجل مصدر أو ملاحظات نصية."
    if ext in {".mp4",".mp3",".wav",".webm"}: return "ملف وسائط يستخدمه المشروع أو القالب."
    if ext in {".json",".yaml",".yml",".toml"}: return "بيانات منظمة أو إعدادات للمشروع أو مسار الأتمتة."
    return "ملف ضمن المشروع؛ راجع دليل المجلد لفهم علاقته ببقية الملفات."

def purpose(folder: Path) -> str:
    if folder==ROOT: return "نقطة الدخول الرئيسية للمستودع؛ تجمع الأرشيفات والمشروعات والأدوات والتوثيق والمعرض المنشور."
    if folder.name in PURPOSES: return PURPOSES[folder.name]
    parts=[p.lower() for p in folder.parts]
    if "components" in parts and "ui" in parts: return "عناصر واجهة أساسية قابلة لإعادة الاستخدام في المشروع الأم."
    if "components" in parts: return "مكونات مرئية وتفاعلية مستقلة تستدعيها صفحات التطبيق."
    if "hooks" in parts: return "خطافات React لمشاركة الحالة والسلوك بين المكونات."
    if "contexts" in parts: return "سياقات React لإدارة الحالة المشتركة."
    if "assets" in parts or "public" in parts: return "ملفات ثابتة وأصول مرئية مرتبطة بالمشروع الأم."
    if "src" in parts: return "ملفات المصدر البرمجي ومكونات الواجهة والمنطق."
    if "app" in parts: return "صفحات ومسارات وتخطيطات التطبيق."
    if folder.name.startswith("archive-"): return "نسخة مستقلة مستخرجة من أرشيف واحد؛ راجع سجل المصدر ولا تخلطها بمجموعات أخرى."
    return "مجموعة فرعية داخل المشروع الأم؛ يوضح الفهرس الملفات المباشرة والمجلدات التابعة."

def icon_for(folder: Path) -> str:
    name=folder.name.lower()
    if "archive" in name or name in {"templates","extracted","excluded"}: return "archive.svg"
    if name in {"projects","folders-ui","music-player","infinite-scrolling-images","chat-workspace-landing"}: return "project.svg"
    if name in {"docs","scripts","backend"}: return "documentation.svg"
    if name in {"media-template-studio","preview-app"}: return "gallery.svg"
    if name in {"assets","images","icons","public"}: return "assets.svg"
    return "folder.svg"

def relative_icon(folder: Path) -> str:
    target=ROOT/"assets"/"brand"/"icons"/icon_for(folder)
    return Path(os.path.relpath(target,folder)).as_posix()

def md_link(label: str, target: str) -> str:
    return "[" + label + "](<" + target + ">)"

def folder_guide(folder: Path, files: list[Path], children: list[Path]) -> str:
    counts=Counter(file_kind(p) for p in files)
    rel="." if folder==ROOT else folder.relative_to(ROOT).as_posix()
    icon=relative_icon(folder)
    lines=[
        "# دليل المجلد | Folder guide","",
        "<p align=\"right\">",
        f'  <img src="{icon}" width="34" height="34" alt="أيقونة المجلد" />',
        "  <strong>توثيق عربي أولًا · اسم تقني محفوظ</strong>",
        "</p>","",
        f"**المسار التقني / Path:** <code>{rel}</code>","",
        "> [!NOTE]",
        "> الاسم العربي للقراءة والفهم، أما الاسم الإنجليزي فيُحفظ كما هو عند استخدام المسارات أو الاستيرادات البرمجية.","",
        "## 🎯 الغرض من المجلد / Purpose","",purpose(folder),"",
        "## 📦 ملخص المحتويات / Contents","",
        "| البيان | القيمة |","|---|---:|",
        f"| الملفات المباشرة | **{len(files)}** |",
        f"| المجلدات الفرعية | **{len(children)}** |",
        f"| أنواع الملفات | **{len(counts)}** |",
        "| فهرس الملفات | [فتح الفهرس العربي — <code>FILE_INDEX.md</code>](<./FILE_INDEX.md>) |",
    ]
    if any(p.name=="README.md" for p in files):
        lines.append("| دليل المشروع | [قراءة README — الدليل التعريفي](<./README.md>) |")
    if any(p.name=="SOURCE_ARCHIVE.md" for p in files):
        lines.append("| بطاقة المصدر | [قراءة SOURCE_ARCHIVE — سجل المصدر](<./SOURCE_ARCHIVE.md>) |")
    if any(p.name=="package.json" for p in files):
        lines.append("| تعريف الحزمة | [فتح package.json — إعدادات المشروع](<./package.json>) |")
    lines.extend(["","## 🧩 أنواع الملفات / File types","","| النوع | العدد |","|---|---:|"])
    if counts:
        for name,count in sorted(counts.items()): lines.append(f"| {name} | {count} |")
    else: lines.append("| لا توجد ملفات مباشرة | 0 |")
    lines.extend([
        "","## 🧭 التنقل / Navigation",
        "افتح <code>FILE_INDEX.md</code> للوصول إلى كل ملف ومجلد فرعي. لكل مجلد تابع دليل وفهرس مستقلان.",
        "","## 🛡️ الدقة والحقوق / Accuracy & rights",
        "هذا الدليل مولّد من بنية المستودع وامتدادات الملفات وأحجامها. لا يثبت وحده سلامة التشغيل أو ملكية الأصول أو ترخيص إعادة التوزيع. راجع <code>THIRD_PARTY_NOTICES.md</code> وملفات المصدر قبل إعادة الاستخدام.",
        "","<sub>توثيق مولّد · العربية أولًا · المسارات التقنية محفوظة كما هي.</sub>",""
    ])
    return "\n".join(lines)

def file_index(folder: Path, files: list[Path], children: list[Path]) -> str:
    rel="." if folder==ROOT else folder.relative_to(ROOT).as_posix()
    icon=relative_icon(folder)
    lines=[
        "# فهرس الملفات | File index","",
        "<p align=\"right\">",
        f'  <img src="{icon}" width="30" height="30" alt="أيقونة الفهرس" />',
        "  <strong>دليل تصفح الملفات والمجلدات</strong>",
        "</p>","",
        f"**المجلد الحالي / Directory:** <code>{rel}</code>","",
        "> [!TIP]",
        "> الاسم العربي يشرح وظيفة العنصر، والاسم الإنجليزي بين <code>...</code> هو الاسم الفعلي المستخدم في المستودع.",""
    ]
    if children:
        lines.extend(["## 📁 المجلدات الفرعية / Child directories","","| المجلد بالعربية — الاسم التقني | الغرض |","|---|---|"])
        for sub in children:
            label=folder_label(sub)
            lines.append(f"| {md_link(label+' — <code>'+sub.name+'/</code>','./'+sub.name+'/')} | {purpose(sub)} |")
        lines.append("")
    navigation_docs=[p for p in files if p.name in {"FOLDER_GUIDE.md","FILE_INDEX.md"}]
    content_files=[p for p in files if p.name not in {"FOLDER_GUIDE.md","FILE_INDEX.md"}]
    lines.extend(["## 🧭 ملفات الدليل والتنقل / Navigation documents",""])
    for path in navigation_docs:
        label=file_label(path)
        lines.append("- "+md_link(label+" — <code>"+path.name+"</code>","./"+path.name))
    lines.extend(["","## 📄 الملفات / Files","","| الملف بالعربية — الاسم التقني | النوع | الحجم | الوظيفة |","|---|---|---:|---|"])
    if content_files:
        for path in content_files:
            label=file_label(path)
            lines.append(
                f"| {md_link(label+' — <code>'+path.name+'</code>','./'+path.name)} | "
                f"{file_kind(path)} | {format(path.stat().st_size,',')} بايت | {describe_file(path)} |"
            )
    else:
        lines.append("| — | — | — | لا توجد ملفات محتوى مباشرة داخل هذا المجلد. |")
    lines.extend([
        "","## 🧠 طريقة قراءة الفهرس / How to read",
        "- **الاسم العربي:** تعريف سريع يساعدك على فهم دور العنصر.",
        "- **الاسم التقني:** الاسم الأصلي كما يظهر في المستودع، ولا يتغير عند النسخ أو الاستيراد.",
        "- **النوع والحجم:** معلومات جرد مأخوذة من الملف.",
        "- **الوظيفة:** وصف مختصر حسب نوع الملف وموقعه؛ راجع محتوى المصدر عند الحاجة إلى تفاصيل تنفيذية.",
        "","<sub>فهرس مباشر للمجلد الحالي — الملفات داخل المجلدات المتداخلة لها فهارس مستقلة.</sub>",""
    ])
    return "\n".join(lines)

def main() -> int:
    folders=[ROOT]+[p for p in ROOT.rglob("*") if p.is_dir() and not any(part in SKIP for part in p.relative_to(ROOT).parts)]
    folders.sort(key=lambda p:len(p.parts),reverse=True)
    generated=0
    for folder in folders:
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
    print(f"تم إنشاء {generated} ملف دليل وفهرس لـ {len(folders)} مجلدًا، بالعربية أولًا.")
    return 0

if __name__=="__main__":
    raise SystemExit(main())
