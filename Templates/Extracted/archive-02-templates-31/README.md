# مكتبة القوالب المحمّلة | Extracted template library

<p align="right"><img src="../../../assets/brand/mark.svg" width="58" alt="شعار استوديو قوالب الوسائط"></p>

تضم هذه المجموعة **31 مكوّن واجهة وتصميمًا** مع ملفات الصور والأنماط المرتبطة بها. الاسم التقني ومسار TSX مكتوبان بجوار الاسم العربي حتى يسهل الوصول إلى المصدر دون تغيير الاستيرادات.

## دليل القوالب

|   # | الاسم العربي                             | الاسم التقني / مسار المصدر       | المقاس المرجعي |
| --: | ---------------------------------------- | -------------------------------- | -------------: |
|  01 | لوحة مهام وإنتاجية — Lisso               | <code>T01Lisso.tsx</code>        |      1504×1128 |
|  02 | ودجت الأغاني المفضلة                     | <code>T02Spotify.tsx</code>      |      1200×1200 |
|  03 | واجهة مشغل فيديو Amazon Rainforest       | <code>T03Amazon.tsx</code>       |       1200×853 |
|  04 | محرر فيديو للتابلت                       | <code>T04PadEditor.tsx</code>    |       1200×926 |
|  05 | محرر فيديو ذكي — CutCut                  | <code>T05CutCut.tsx</code>       |      1372×1029 |
|  06 | مسجل ومشغل Viva La Vida                  | <code>T06Viva.tsx</code>         |      1200×1500 |
|  07 | نافذة تصدير الصور                        | <code>T07Export.tsx</code>       |        640×480 |
|  08 | صانع الفيديو — Momo                      | <code>T08Momo.tsx</code>         |       1200×900 |
|  09 | التأمل والوسائط — Sense                  | <code>T09Sense.tsx</code>        |      1372×1029 |
|  10 | مكتبة ملفات PDF                          | <code>T10PdfLibrary.tsx</code>   |       1344×756 |
|  11 | محرر الأكواد ومساعد AI                   | <code>T11Code.tsx</code>         |       1344×756 |
|  12 | قارئ ومحرر PDF — داكن                    | <code>T12PdfDark.tsx</code>      |       1344×756 |
|  13 | قارئ ومحرر PDF — فاتح                    | <code>T13PdfLight.tsx</code>     |       1344×756 |
|  14 | مشغل موسيقى — Musicon                    | <code>T14Musicon.tsx</code>      |       1200×853 |
|  15 | محرر فيديو — Torenno                     | <code>T15Torenno.tsx</code>      |        618×464 |
|  16 | مشغل بتصميم زجاجي — Far Away             | <code>T16FarAway.tsx</code>      |      1568×1192 |
|  17 | مشغل كلاسيكي بلمسة خشبية                 | <code>T17WinPlayer.tsx</code>    |       1200×764 |
|  18 | واجهة رئيسية لمشغل موسيقى زجاجي          | <code>T18BlueHome.tsx</code>     |       1200×900 |
|  19 | تطبيق موسيقى — Musyc                     | <code>T19Musyc.tsx</code>        |       1200×900 |
|  20 | شاشة التشغيل لمشغل موسيقى زجاجي          | <code>T20BlueNow.tsx</code>      |       1200×900 |
|  21 | محرر الصور                               | <code>T21ImageEditor.tsx</code>  |      1568×1176 |
|  22 | مشغل الأفلام والمسلسلات — Cinema         | <code>E01Cinema.tsx</code>       |       1440×900 |
|  23 | مشغل الدروس التعليمية — Course           | <code>E02Course.tsx</code>       |       1440×900 |
|  24 | مكتبة الصور — Photo Library              | <code>E03PhotoLibrary.tsx</code> |       1440×900 |
|  25 | محرر صور متعدد الطبقات — Layer Studio    | <code>E04LayerStudio.tsx</code>  |      1366×1024 |
|  26 | توقيع وتعبئة PDF                         | <code>E05PdfSign.tsx</code>      |       1440×960 |
|  27 | قارئ مجلة بصفحتين — Magazine             | <code>E06Magazine.tsx</code>     |       1366×950 |
|  28 | دفتر Python تفاعلي — Notebook            | <code>E07Notebook.tsx</code>     |       1440×960 |
|  29 | مراجعة الأكواد والطرفية — Review         | <code>E08Review.tsx</code>       |       1440×960 |
|  30 | استوديو بودكاست متعدد المسارات — Podcast | <code>E09Podcast.tsx</code>      |       1440×900 |
|  31 | مشغل أسطوانات — Vinyl                    | <code>E10Vinyl.tsx</code>        |       1366×900 |

## المعاينة المستقلة

افتح <code>open.html</code> لمعاينة المجموعة محليًا. قد تعتمد بعض الخطوط في المصدر على خدمات خارجية عند الاتصال بالإنترنت.

## الاستخدام داخل React وVite

1. ثبّت الاعتماديات المطلوبة حسب <code>package.json</code>.
2. انقل مجلد <code>src/</code> مع الأصول المرتبطة به.
3. استورد <code>index.css</code> من نقطة دخول التطبيق.
4. استورد المكوّن المطلوب من <code>src/templates/</code> واعرضه داخل React.

```tsx
import Template from "./templates/T01Lisso"

export default function Page() {
  return <Template />
}
```

> [!NOTE]
> أسماء الملفات والمكونات تظل كما هي في المصدر؛ الترجمة هنا لأغراض الفهم والفهرسة فقط.
