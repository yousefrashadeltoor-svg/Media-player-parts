import * as L from "lucide-react";
import { useState } from "react";
import { B, Canvas, Ic, T, Tablet, rnd } from "../kit";

const LN = "#2a3039", CY = "#4cc3d9";
const toc = ["المقدمة", "الفصل الأول: الإطار العام", "الفصل الثاني: التحليل الإحصائي", "الفصل الثالث: مؤشرات الأداء"];
const tabs = [["تقرير الاستدامة والتنمية الاقتصادية - الفصل ٣.pdf", 774, 240], ["دراسة السوق العقاري 2026.pdf", 617, 157], ["أهداف التنمية المستدامة.pdf", 460, 157]] as const;

export default function PdfReaderDark() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(14);
  const [zoom, setZoom] = useState(100);
  const [tool, setTool] = useState(0);
  const [color, setColor] = useState("#4cc3d9");
  const [sec, setSec] = useState(3);
  const [night, setNight] = useState(true);
  const [marks, setMarks] = useState<number[]>([0, 1, 2, 3]);
  const [mark, setMark] = useState(false);
  const ar = (n: number) => n.toLocaleString("ar-EG");
  const paper = night ? "#1d222a" : "#f7f5ef", ink = night ? "#e4e7ec" : "#1c1f24";
  const line = (y: number, text: string, hl?: string, i?: number) => (
    <div key={y} onClick={i !== undefined ? () => setMarks(marks.includes(i) ? marks.filter((m) => m !== i) : [...marks, i]) : undefined} style={{ position: "absolute", left: 799 - 406, top: y - 9, direction: "rtl", fontSize: 10.200, lineHeight: "18px", whiteSpace: "nowrap", width: 406, textAlign: "justify", textAlignLast: text.length > 55 ? "justify" : "right", cursor: i !== undefined ? "pointer" : undefined }}>
      <span style={{ background: hl && i !== undefined && marks.includes(i) ? hl : "transparent", padding: "1px 0" }}>{text}</span>
    </div>
  );
  const mini = (x: number, y: number, n: number) => (
    <div key={n}>
      <B x={x} y={y} w={74} h={106} r={4} bg="#232932" onClick={() => setPage(n)} style={{ border: page === n ? "2px solid #c9d1dc" : `1px solid ${LN}`, boxSizing: "border-box", boxShadow: page === n ? "0 0 12px #fff4" : "none" }} />
      {Array.from({ length: 18 }, (_, i) => <B key={i} x={x + 8} y={y + 10 + i * 4.700} w={40 + rnd(n * 20 + i) * 18} h={1.600} bg={n === 14 && [3, 4, 9].includes(i) ? ["#8a7a2a", "#2a7a8a", "#8a4a3a"][i % 3] : "#7b8494"} style={{ pointerEvents: "none" }} />)}
      {page === n && <B x={x + 28} y={y + 111} w={18} h={15} r={3} bg="#3a414d" />}
      <T x={x + 37} y={y + 119} s={9} al="c" c="#c5cad1">{ar(n)}</T>
    </div>
  );
  return (
    <Canvas w={1344} h={756} font="'IBM Plex Sans Arabic', sans-serif" bg="linear-gradient(135deg,#3a424d,#2b3038 60%,#23272e)" style={{ color: "#dfe3e8" }}>
      <Tablet x={222} y={65} w={900} h={626} r={42} bez={28} screen="#111418">
        <B x={250} y={93} w={844} h={570} bg="#14171d" />
        <B x={250} y={93} w={844} h={35} bg="#0f1217" />
        <Ic n={L.Plus} x={269} y={113} s={13} />
        <Ic n={L.Folder} x={1071} y={113} s={13} /><T x={1057} y={113} s={10} al="r">المكتبة</T>
        {tabs.map(([t, x, w], i) => (
          <div key={t}>
            <B x={x} y={99} w={w} h={29} r="7px 7px 0 0" bg={tab === i ? "#242a34" : "transparent"} onClick={() => setTab(i)} style={{ borderBottom: tab === i ? `2px solid ${CY}` : "none", boxSizing: "border-box" }} />
            <T x={x + w / 2 + (tab === i ? 8 : 0)} y={113} s={9.500} al="c" wt={tab === i ? 600 : 400} c={tab === i ? "#fff" : "#9aa1ab"} onClick={() => setTab(i)}>{t}</T>
            {tab === i && <Ic n={L.X} x={x + 14} y={113} s={11} />}
          </div>
        ))}
        <B x={250} y={128} w={844} h={43} bg="#1b1f27" style={{ borderBottom: `1px solid ${LN}` }} />
        <Ic n={L.FileText} x={1069} y={150} s={16} /><T x={1054} y={150} s={13} wt={700} al="r">قارئ PDF</T>
        <Ic n={L.ChevronRight} x={963} y={150} s={14} onClick={() => setPage(Math.max(1, page - 1))} />
        <T x={912} y={150} s={10} al="c">صفحة {ar(page)} من ٣٥٠</T>
        <Ic n={L.ChevronLeft} x={861} y={150} s={14} onClick={() => setPage(Math.min(350, page + 1))} />
        <Ic n={L.Bookmark} x={818} y={150} s={14} c={mark ? CY : "#dfe3e8"} fill={mark ? CY : "none"} onClick={() => setMark(!mark)} /><T x={806} y={150} s={10} al="r">علامة مرجعية</T>
        <B x={512} y={137} w={216} h={26} r={6} style={{ border: `1px solid ${LN}` }} /><Ic n={L.Search} x={712} y={150} s={13} c="#9aa1ab" />
        <input dir="rtl" placeholder="بحث في المستند..." style={{ position: "absolute", left: 520, top: 139, width: 182, height: 22, background: "transparent", border: 0, outline: 0, color: "#eee", fontSize: 10, fontFamily: "inherit" }} />
        <Ic n={L.Plus} x={440} y={150} s={13} onClick={() => setZoom(Math.min(130, zoom + 10))} /><T x={410} y={150} s={10} al="c">{zoom}%</T><Ic n={L.Minus} x={381} y={150} s={13} onClick={() => setZoom(Math.max(70, zoom - 10))} />
        <B x={324} y={137} w={26} h={26} r={7} bg="#2d3440" onClick={() => setNight(!night)} /><Ic n={night ? L.Moon : L.Sun} x={337} y={150} s={14} style={{ pointerEvents: "none" }} />
        <Ic n={L.Share} x={306} y={149} s={14} /><Ic n={L.Settings} x={275} y={150} s={15} />

        <div style={{ position: "absolute", left: 250, top: 171, width: 650, height: 492, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: -250, top: -171, transform: `scale(${zoom / 100})`, transformOrigin: "593px 190px", transition: "transform .25s", color: ink }}>
            <B x={343} y={189} w={501} h={480} r={3} bg={paper} style={{ boxShadow: "0 4px 24px #0008" }} />
            <T x={799} y={246} s={16.500} wt={700} al="r">تقرير الاستدامة والتنمية الاقتصادية - الفصل الثالث</T>
            {line(282, "تقرير الاستدامة والتنمية الاقتصادية - الفصل الثالث: التفوق والتنمية المحمية الاقتصادية على")}
            {line(300, "مدى تعدد التحديات، وذلك الاستثمار في البنية المنيعة للفصل القائمة من قطاع المستثمرين.")}
            {line(318, "السنوي والدولي ولأكثر رأس المال الدولي مقسوماً من متكرر، تتحرك إلى الزيادة على الميول")}
            {line(335, "وتشمل التوعية في تعميق ومن أكبر النقل تغير وذلك تبعاً من التحول التقني من خلال")}
            {line(353, "العوامل الاقتصادية والتقسيمات الجديدة.")}
            <T x={799} y={390} s={12.500} wt={700} al="r">الاستثمار المستدام</T>
            {line(418, "الاستثمار المستدام المهني للأنظمة المتخصصة التي ستحدد في مركز التطوير الحوافز", "#7a6a2299", 0)}
            {line(436, "للمنشآت خلال بالتقنية والهندسية الاقتصادية، النظام والتنمية لتعمير الإسلام في المجتمعات.", "#1f6f8099", 1)}
            {line(454, "وأرفق المركز الوطنية، كما يعمل على أن الدعم المالي يعمل المقومات المدنية المسلمة", "#7a3a2c99", 2)}
            {line(471, "والمخصص للعمالة المؤقتة التجزئة القنوات تمديد العملية الفعلي للملفات الإنمائي في الاستثمار")}
            {line(489, "المستدام.")}
            <T x={799} y={527} s={12.500} wt={700} al="r">النمو الاقتصادي</T>
            {line(555, "تشكل النمو الاقتصادي في النمو المزمع أن تعمل لمدة 1026 طالباً مع تصور والرجوع إلى")}
            {line(573, "نتائج  ١٢٪ نمو سنوي  وقسمت العام محايدين من  ١٣٪ نمو سنوي  وما مع الأرقام المتعددة")}
            {line(590, "لأهداف الاستدامة في نجاح العقاري العام العام.")}
            {line(608, "وستعدت أمام مؤشرات الاقتصاد. النمو التنمية الاقتصادية في البيئية والعمل انتقل لضعيفة", "#7a3a2c99", 3)}
            {line(625, "مؤشرات ومال تضوع على العالم، أمرين الوصل الائتمانيات تلحق، وبدأ مؤشرات الأداء المحدثة")}
            {line(643, "الجديدة في مدى الدولي القادم.")}
            <svg style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} width="1344" height="756" fill="none" strokeWidth="1.500" strokeLinecap="round">
              <path d="M806 410q7 1 4 14t4 12q-7 2-4 12t-4 12" stroke={CY} />
              <path d="M806 546q9 1 6 20t4 8q-7 3-4 12t-6 14" stroke="#f08a80" />
              <ellipse cx="734" cy="573" rx="36" ry="10" stroke="#f08a80" transform="rotate(-2 734 573)" />
              <ellipse cx="546" cy="573" rx="34" ry="11" stroke={CY} />
              <path d="M388 406q4 20 22 26m-7-7l8 8-11 1M605 511q40-6 76-2M458 641q30 3 66-2" stroke={CY} />
            </svg>
            <div style={{ position: "absolute", left: 360, top: 377, transform: "rotate(-14deg)", fontSize: 13, color: CY, fontFamily: "'Aref Ruqaa', serif", whiteSpace: "nowrap" }}>ملاحظة هامة!</div>
            <div style={{ position: "absolute", left: 604, top: 486, transform: "rotate(-4deg)", fontSize: 13, color: CY, fontFamily: "'Aref Ruqaa', serif", whiteSpace: "nowrap" }}>مهم جداً للتحليل</div>
          </div>
        </div>
        <B x={267} y={254} w={37} h={328} r={19} bg="#262c36" style={{ boxShadow: "0 8px 20px #0008" }} />
        <B x={271} y={[259, 334, 368, 401, 434, 468][tool]} w={29} h={29} r={8} bg="#394250" style={{ transition: "top .2s" }} />
        {[L.PenLine, L.Highlighter, L.Eraser, L.Slash, L.Lasso, L.Type].map((I, i) => <Ic key={i} n={I} x={285} y={[273, 349, 383, 417, 450, 485][i]} s={16} c={i === 0 ? color : "#dfe3e8"} onClick={() => setTool(i)} />)}
        {[["#4cc3d9", 279, 298], ["#f08080", 291, 298], ["#f08080", 279, 310], ["#f5d060", 291, 310], ["#ffffff", 279, 322]].map(([c, x, y], i) => <B key={i} x={(x as number) - 4} y={(y as number) - 4} w={8} h={8} r={4} bg={c as string} onClick={() => setColor(c as string)} />)}
        <B x={275} y={507} w={21} h={1} bg="#4a5261" />
        <Ic n={L.Undo2} x={285} y={526} s={15} onClick={() => setMarks([0, 1, 2, 3])} /><Ic n={L.Redo2} x={285} y={560} s={15} c="#6b7280" />

        <B x={900} y={171} w={194} h={492} bg="#1b1f27" style={{ borderLeft: `1px solid ${LN}` }} />
        <T x={1081} y={193} s={10.500} wt={700} al="r">جدول المحتويات والصفحات</T>
        <Ic n={L.ChevronsRight} x={922} y={193} s={14} />
        <B x={900} y={213} w={194} h={1} bg={LN} />
        {mini(1003, 227, 14)}{mini(917, 227, 13)}{mini(1003, 367, 16)}{mini(917, 367, 15)}
        <B x={900} y={506} w={194} h={1} bg={LN} />
        <T x={1081} y={527} s={10.500} wt={700} al="r">فهرس المحتويات</T>
        <B x={913} y={542 + sec * 27.300} w={168} h={26} r={6} bg="#1f4a57" style={{ transition: "top .25s" }} />
        {toc.map((t, i) => <T key={t} x={1072} y={555 + i * 27.300} s={9.500} al="r" c={sec === i ? CY : "#c5cad1"} onClick={() => setSec(i)}>{t}</T>)}
      </Tablet>
    </Canvas>
  );
}
