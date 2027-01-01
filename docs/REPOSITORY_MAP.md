# خريطة المستودع | Repository map

## المجموعات الرئيسية

| الرمز                                                                 | الاسم العربي      | المسار التقني                       | المسؤولية                                     |
| --------------------------------------------------------------------- | ----------------- | ----------------------------------- | --------------------------------------------- |
| <img src="../assets/brand/icons/archive.svg" width="24" alt="">       | الأرشيفات الأصلية | <code>source-archives/</code>       | حفظ ملفات ZIP الأصلية دون تغيير.              |
| <img src="../assets/brand/icons/archive.svg" width="24" alt="">       | الملفات المستخرجة | <code>Templates/Extracted/</code>   | ست مجموعات مستقلة، واحدة لكل أرشيف.           |
| <img src="../assets/brand/icons/project.svg" width="24" alt="">       | المشروعات الكاملة | <code>projects/</code>              | تطبيقات واجهة مستقلة.                         |
| <img src="../assets/brand/icons/gallery.svg" width="24" alt="">       | استوديو المعرض    | <code>Media-Template-Studio/</code> | واجهة التصفح والكتالوج والمعاينات والتنزيلات. |
| <img src="../assets/brand/icons/code.svg" width="24" alt="">          | أدوات الأتمتة     | <code>scripts/</code>               | التوثيق والبناء والاختبار والتقارير.          |
| <img src="../assets/brand/icons/documentation.svg" width="24" alt=""> | مركز التوثيق      | <code>docs/</code>                  | الأدلة والسياسات وخرائط المصدر.               |
| <img src="../assets/brand/icons/assets.svg" width="24" alt="">        | الأصول المشتركة   | <code>assets/</code>                | الشعار والأيقونات والصور.                     |
| <img src="../assets/brand/icons/folder.svg" width="24" alt="">        | التجارب السابقة   | <code>experiments/</code>           | نماذج محفوظة خارج مسار النشر.                 |
| <img src="../assets/brand/icons/folder.svg" width="24" alt="">        | مرجع الخلفية      | <code>Backend/</code>               | توضيح حدود المعرض الثابت.                     |

## مجموعات الأرشيفات

| الرقم | الاسم العربي            | مجلد الاستخراج التقني                                                       | المحتوى                          |
| ----: | ----------------------- | --------------------------------------------------------------------------- | -------------------------------- |
|    01 | ثلاثون قالب HTML        | <code>Templates/Extracted/archive-01-templates-30/</code>                   | صفحات HTML مستقلة.               |
|    02 | قوالب React وملفاتها    | <code>Templates/Extracted/archive-02-templates-31/</code>                   | مكونات TSX وأصول الصور والأنماط. |
|    03 | تصميمات CineFrame       | <code>Templates/Extracted/archive-03-cineframe-12-video-players/</code>     | اثنا عشر تصميمًا لمشغلات الفيديو. |
|    04 | تصميمات Frame           | <code>Templates/Extracted/archive-04-frame-10-video-players/</code>         | عشرة تصميمات لمشغلات الفيديو.    |
|    05 | مشروعات مشغلات الموسيقى | <code>Templates/Extracted/archive-05-develop-music-player-templates/</code> | مشروع React/Vite وملفاته.        |
|    06 | معرض الذكريات           | <code>Templates/Extracted/archive-06-code/</code>                           | مشروع واجهة مستقل وأصوله.        |

## المشروعات الكاملة

- **واجهة إدارة المجلدات** — <code>projects/folders-ui/</code>
- **معرض الصور بالتمرير المستمر** — <code>projects/infinite-scrolling-images/</code>
- **واجهة مساحة الدردشة** — <code>projects/chat-workspace-landing/</code>
- **مشغل الموسيقى** — <code>projects/music-player/</code>

المجموعتان الخامسة والسادسة ما زالتا داخل مجلدي الاستخراج حتى تظل صلتهما بالأرشيفين الأصليين واضحة.

## مخطط انتقال المصادر

```mermaid
flowchart TD
    A["الأرشيف الأصلي<br/>Original ZIP"] --> B["مجلد استخراج مستقل<br/>Extracted folder"]
    B --> C["فهرس القوالب<br/>Catalog metadata"]
    B --> D["المشروع الكامل أو المكوّن"]
    C --> E["المعرض"]
    D --> F["بناء معاينة ثابتة"]
    F --> E
    E --> G["حزم تنزيل منفردة ومجمعة"]
    E --> H["GitHub Pages"]
```

## قواعد التنظيم

1. لا تُدمج مجموعتان في مجلد استخراج واحد.
2. لا تُعدّل الأرشيفات الأصلية عند تحديث النسخ المستخرجة.
3. لا تغيّر أسماء الملفات الداخلية إذا كانت مستخدمة في imports أو الروابط.
4. كل مجلد يحتوي على <code>FOLDER_GUIDE.md</code> و<code>FILE_INDEX.md</code>.
5. الملف غير الصالح محفوظ في <code>source-archives/excluded/</code> ولا يدخل في مسار الاستخراج.
