# استوديو قوالب الوسائط | Media Template Studio

<p align="right"><img src="../assets/brand/wordmark.svg" width="720" alt="استوديو قوالب الوسائط"></p>

**المطوّر والمنسّق:** Joseph M.R.  
**لغة التوثيق:** العربية أولًا، مع الاسم التقني بالإنجليزية بجوارها.

المعرض النشط للمستودع. يجمع صفحات HTML مستقلة، ومكونات React/TSX، ومشروعات واجهة كاملة في كتالوج قابل للبحث والتصفية والمعاينة والتنزيل.

## وظائف المعرض

- واجهة عربية RTL متجاوبة للحاسوب والتابلت والهاتف.
- بحث نصي وتصنيفات وفرز وعرض شبكي أو قائمة.
- معاينة حية معزولة للعناصر، مع عرض القالب المختار فقط وفصل الصور الكبيرة عن ملف JavaScript.
- لقطة PNG فعلية تُلتقط من رابط المعاينة نفسه.
- تنزيل مستقل لكل قالب مع ملفات المصدر وملف README وصورة المعاينة.
- تحديد عدة عناصر وتكوين حزمة ZIP مجمعة.
- روابط مباشرة لملفات المصدر وأدلة المستودع.
- رسالة واضحة وصورة احتياطية عند تعذر تحميل إطار المعاينة؛ وفشل المعاينة يمنع اعتماد البناء.

## بنية المخرجات

| المسار التقني                            | الاسم العربي          | الوظيفة                                               |
| ---------------------------------------- | --------------------- | ----------------------------------------------------- |
| <code>public/catalog.json</code>         | بيانات الكتالوج       | بيانات العناصر ومسارات المعاينة والتنزيل.             |
| <code>public/screenshots/</code>         | لقطات الشاشة          | صور PNG ملتقطة من صفحات فعلية.                        |
| <code>public/downloads/</code>           | حزم التنزيل           | ملفات ZIP مستقلة لكل عنصر.                            |
| <code>public/previews/react/</code>      | معاينات React         | حزمة IIFE معزولة وأصول صور مستقلة لتقليل حجم التحميل. |
| <code>public/previews/projects/</code>   | معاينات المشروعات     | نسخ ثابتة من المشروعات الستة.                         |
| <code>public/Templates/Extracted/</code> | القوالب الأصلية للعرض | نسخ HTML اللازمة للمعاينات المنشورة.                  |
| <code>src/</code>                        | مصدر المعرض           | واجهة الاستخدام والتفاعلات.                           |
| <code>preview-app/</code>                | أداة معاينة React     | مصدر بناء المكونات المعزولة.                          |

## تقنيات البناء والتوثيق

<code>Vite</code> · <code>React</code> · <code>Next.js</code> · <code>Playwright</code> · <code>Python</code> · <code>GitHub Actions</code> · <code>Prettier</code> · <code>markdownlint-cli2</code> · <code>SVG</code> · <code>Mermaid</code>

## إعادة البناء

يتطلب المسار Node.js 22+ وPython 3.12+ وChromium الخاص بـPlaywright.

```bash
npm install
npx playwright install chromium
python scripts/generate_repository_docs.py
npm run docs:format
npm run docs:lint
python scripts/build_studio_catalog.py --catalog-only
node scripts/build_project_previews.mjs
node Media-Template-Studio/capture-screenshots.mjs
python scripts/build_studio_catalog.py --packages-only
python scripts/check_gallery_integrity.py
```

## المصدر والحقوق

تبقى ملفات المصدر داخل مجموعاتها. ترخيص الجذر لا يلغي تراخيص الطرف الثالث أو حقوق الصور والخطوط. راجع <code>THIRD_PARTY_NOTICES.md</code> و<code>docs/ASSET_RIGHTS_AND_BRANDING.md</code> قبل إعادة الاستخدام.
