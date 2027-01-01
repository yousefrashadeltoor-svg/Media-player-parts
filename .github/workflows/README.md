# مسارات الأتمتة | GitHub Actions workflows

يحتوي هذا المجلد على تعريفات عمليات الأتمتة الخاصة بالمستودع.

## الملفات

- <code>pages.yml</code> — يبني المعرض على فرع <code>media-template-studio</code>، ويولّد أدلة المجلدات والفهارس، ويبني المعاينات والحزم ويختبرها، ثم يرفع مخرجات الموقع كـArtifact.
- <code>repository-prep.yml</code> — يجهّز جرد الأرشيفات وعمليات الاستخراج مع الحفاظ على فصل المصادر واستبعاد الملف غير الصالح.

ملف النشر الفعلي موجود على الفرع الافتراضي داخل المسار التقني <code>.github/workflows/pages-default-branch.yml</code>، ويستخدم Artifact ناتجًا عن بناء ناجح للنشر عبر بيئة <code>github-pages</code>.
