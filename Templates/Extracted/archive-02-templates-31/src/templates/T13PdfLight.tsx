import * as L from "lucide-react";
import { useState } from "react";
import { B, Canvas, Ic, T, Tablet, rnd } from "../kit";

const LN = "#e3e7ec", BL = "#2b6fa8";

export default function PdfReaderLight() {
  const [color, setColor] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(14);
  const [sec, setSec] = useState(3);
  const [warm, setWarm] = useState(false);
  const [hi, setHi] = useState<number[]>([0, 1, 2, 3]);
  const [mark, setMark] = useState(false);
  const cols = ["#2f7fc4", "#d84040", "#111111", "#35a860"];
  const tint = ["#ffeaa0", "#ffc9c9", "#d9d9d9", "#c5efd0"][color];
  const line = (y: number, text: string, i?: number, teal?: boolean) => (
    <div key={y} onClick={i !== undefined ? () => setHi(hi.includes(i) ? hi.filter((v) => v !== i) : [...hi, i]) : undefined} style={{ position: "absolute", left: 419, top: y - 9, width: 344, direction: "rtl", fontSize: 9.500, lineHeight: "17px", textAlign: "justify", textAlignLast: text.length > 55 ? "justify" : "right", whiteSpace: "nowrap", cursor: i !== undefined ? "pointer" : undefined }}>
      <span style={{ background: i !== undefined && hi.includes(i) ? (teal ? "#c6ecec" : i > 3 ? tint : "#fdeeb4") : "transparent" }}>{text}</span>
    </div>
  );
  const note = (x: number, y: number, c: string, t: string) => <div dir="rtl" style={{ position: "absolute", left: x, top: y, color: c, fontSize: 13, fontFamily: "'Aref Ruqaa', serif", whiteSpace: "nowrap" }}>{t}</div>;
  const mini = (y: number, n: number, kind: number) => (
    <div key={n}>
      {page === n && <B x={969} y={y - 4} w={72} h={101} r={7} bg="#dde6ef" />}
      <B x={974} y={y} w={62} h={78} r={3} bg="#fff" onClick={() => setPage(n)} style={{ border: page === n ? `2px solid ${BL}` : `1px solid ${LN}`, boxSizing: "border-box" }} />
      {Array.from({ length: kind ? 5 : 14 }, (_, i) => <B key={i} x={980} y={y + 9 + i * 4.400} w={32 + rnd(n + i) * 18} h={1.500} bg={!kind && n === 14 && i === 3 ? "#e5c34a" : "#9aa4b0"} style={{ pointerEvents: "none" }} />)}
      {kind === 1 && <svg style={{ position: "absolute", left: 980, top: y + 36 }} width="50" height="34" fill="none" stroke="#3a86b0"><path d="M0 0v32h50M3 28l12-8 9 3 10-13 14-7M3 30l14-4 12-9 16-9" /></svg>}
      {kind === 2 && Array.from({ length: 9 }, (_, i) => <B key={i} x={982 + i * 5.400} y={y + 68 - 8 - rnd(i) * 28} w={3.500} h={8 + rnd(i) * 28} bg="#3a86b0" />)}
      <T x={1005} y={y + 88} s={9} al="c" c="#555">{n.toLocaleString("ar-EG")}</T>
    </div>
  );
  return (
    <Canvas w={1344} h={756} font="'IBM Plex Sans Arabic', sans-serif" bg="radial-gradient(circle at 30% 0%,#fff,#eef0f2 60%,#e2e5e9)" style={{ color: "#1d232b" }}>
      <Tablet x={274} y={77} w={801} h={602} r={40} bez={24} screen="#fff">
        <B x={298} y={101} w={753} h={554} bg="#eef1f4" />
        <B x={298} y={101} w={753} h={49} bg="#fff" style={{ borderBottom: `1px solid ${LN}`, boxSizing: "border-box" }} />
        <B x={1014} y={114} w={22} h={22} r={5} bg="#2e7d8c" /><Ic n={L.FileText} x={1025} y={125} s={14} c="#fff" />
        <T x={1008} y={126} s={13} wt={700} al="r">قارئ PDF</T>
        <Ic n={L.Settings} x={882} y={125} s={15} /><Ic n={L.Printer} x={856} y={125} s={15} /><Ic n={L.Share2} x={830} y={125} s={14} /><Ic n={warm ? L.Moon : L.Sun} x={804} y={125} s={15} onClick={() => setWarm(!warm)} />
        <B x={791} y={114} w={1} h={22} bg={LN} />
        <Ic n={L.Plus} x={773} y={125} s={12} onClick={() => setZoom(Math.min(130, zoom + 10))} /><T x={749} y={126} s={10} al="c">{zoom}%</T><Ic n={L.Minus} x={726} y={125} s={12} onClick={() => setZoom(Math.max(70, zoom - 10))} />
        <B x={712} y={114} w={1} h={22} bg={LN} />
        <Ic n={L.Bookmark} x={695} y={125} s={14} fill={mark ? BL : "none"} c={mark ? BL : "#1d232b"} onClick={() => setMark(!mark)} /><T x={682} y={125} s={9.500} al="r">علامة مرجعية</T>
        <B x={623} y={114} w={1} h={22} bg={LN} />
        <B x={480} y={113} w={135} h={24} r={5} style={{ border: `1px solid #cfd5dc` }} /><Ic n={L.Search} x={602} y={125} s={12} />
        <input dir="rtl" placeholder="بحث في المستند..." style={{ position: "absolute", left: 485, top: 115, width: 108, height: 20, border: 0, outline: 0, fontSize: 9.500, fontFamily: "inherit" }} />
        <B x={313} y={113} w={23} h={24} r={4} bg="#e3e9f0" /><Ic n={L.PenLine} x={324} y={125} s={14} />
        {cols.map((c, i) => (<div key={c}>{color === i && <B x={341 + i * 21.800} y={115} w={20} h={20} r={10} style={{ border: `1.5px solid ${c}`, boxSizing: "border-box" }} />}<B x={344 + i * 21.800} y={118} w={14} h={14} r={7} bg={c} onClick={() => setColor(i)} /></div>))}
        <B x={434} y={118} w={1} h={14} bg={LN} />
        <B x={443} y={113} w={23} h={24} r={4} bg="#e3e9f0" /><Ic n={L.Highlighter} x={454} y={125} s={14} />

        <div style={{ position: "absolute", left: 298, top: 150, width: 578, height: 505, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: -298, top: -150, transform: `scale(${zoom / 100})`, transformOrigin: "591px 170px", transition: "transform .25s" }}>
            <B x={375} y={161} w={433} h={520} bg={warm ? "#fbf3e3" : "#fff"} style={{ boxShadow: "0 2px 14px #0001" }} />
            <T x={763} y={212} s={13.500} wt={700} al="r">تقرير الاستدامة والتنمية الاقتصادية - الفصل الثالث</T>
            <T x={763} y={232} s={11} al="r" c="#444">تقرير الاستدامة والتنمية الاقتصادية - القسم التمهيدي</T>
            <T x={763} y={253} s={9.500} al="r" c="#555">صفحة ١٤ من ٢٥٠</T>
            <T x={763} y={289} s={11.500} wt={700} al="r" style={{ background: "#fdeeb4" }}>الاستثمار المستدام</T>
            {line(312, "كمعت ماثلة استعمل المستند المستخدم العميل الاقتصادي، ونتدل الاستثمار المستدام", 0)}
            {line(329, "والتثمار الموكن لتعلية الحموضع الإلكترونية. لصميد التعاليمات على أحقاد تجميع", 1)}
            {line(346, "الاستثمار المردودي بطلوواً واصداً لعمل عدد وستوفي تحطر الأول تحقيق المواد مع", 5)}
            {line(362, "العتدمة العالمية المتحامة العتنمبية.", 6)}
            {line(386, "وكهلت الاتحاد الاتصالي للتجارات تنوشم النطاح المثمرات على ممر النعمال الجاعي", 7)}
            {line(403, "دعم لستمدم على ائن درار الاتصادية. استخدام امولقمة، ووفر مع هذا المعلة بماعية", 8)}
            {line(420, "وأندات على الندات التعليمية للتعمل المقالة.", 9)}
            <T x={763} y={456} s={11.500} wt={700} al="r" style={{ background: "#c6ecec" }}>النمو الاقتصادي</T>
            {line(480, "وأكد النمو الاقتصادي للمقرر انتجلية الاستدامة التتنمية الاقتصادية، حقى ومو بتاهم", 2, true)}
            {line(497, "قي النمو الاقتصادي في الحتمية يلوالر ار اكل قمتة بحلال النصامق الاقتصابة بالتلطح", 3, true)}
            {line(514, "الاقتصادي للعمل تعمودم من الحصورين المتناقونوين المطوية بين المنعمات الجموية.", 10)}
            {line(531, "إلى التريح المستدام. وانواتعمم الاحتحليان: والتي  ريم الربع القربع 11%  وستوكر من", 11)}
            {line(548, "مسئتنو:  الربع الأول 12%  ويذبع الربع القعامية.", 12)}
            <T x={763} y={584} s={11.500} wt={700} al="r">مؤشرات الأداء استصداد</T>
            {line(607, "وقالل مؤشرات الأداء للاستحاد الاقتصادية موقة العدير التثنتات، مؤشرات الاقتصادية", 13)}
            {line(624, "في لعمل التصول وولدة ولقيد المموا، حيث ان تتنجام المثلوات العتنمعة العالة على", 14)}
            {line(641, "مصيل يوثمر بامرهادة لإستقاز، إلى تنتقات العواصل من موالغ الدوار بربرز الاستنقاين.", 15)}
            <svg style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} width="1344" height="756" fill="none" strokeWidth="1.300" strokeLinecap="round">
              <path d="M414 304q-8 2-5 18t-5 16q9 2 6 16t4 16" stroke={BL} />
              <path d="M770 379q8 1 4 14t6 10q-8 2-5 10t-4 10M822 366q-10 28-40 36m7-7l-8 8 11 2" stroke={BL} />
              <path d="M554 414q50-5 90-4" stroke={BL} />
              <ellipse cx="514" cy="531" rx="46" ry="11" stroke={BL} />
              <ellipse cx="690" cy="548" rx="37" ry="11" stroke="#c94040" />
              <path d="M794 517q-10 8-23 6m6-6l-7 7 9 4" stroke="#c94040" />
            </svg>
            {note(320, 328, BL, "ملاحظة هامة!")}
            {note(802, 494, "#c94040", "مقارنة مع")}{note(800, 514, "#c94040", "الربع الأول")}
          </div>
        </div>
        <B x={876} y={150} w={175} h={505} bg="#fafbfc" style={{ borderLeft: `1px solid ${LN}` }} />
        <div style={{ position: "absolute", left: 0, top: 184, width: 1344, height: 370, overflow: "hidden" }}><div style={{ position: "absolute", top: -184 }}>{mini(141, 13, 0)}{mini(245, 14, 0)}{mini(349, 15, 1)}{mini(453, 16, 2)}</div></div>
        <Ic n={L.ChevronsLeft} x={893} y={167} s={14} /><T x={1036} y={167} s={10} wt={700} al="r">جدول المحتويات والصفحات</T>
        <B x={876} y={184} w={175} h={1} bg={LN} />
        <B x={887} y={555} w={148} h={1} bg={LN} />
        <B x={886} y={562 + sec * 21} w={150} h={21} r={5} bg="#e2e9f1" style={{ transition: "top .25s" }} />
        {["المقدمة", "الفصل الأول: الإطار العام", "الفصل الثاني: التحليل الإحصائي", "الفصل الثالث: مؤشرات الأداء"].map((t, i) => <T key={t} x={1030} y={572 + i * 21} s={9} al="r" onClick={() => setSec(i)}>{t}</T>)}
      </Tablet>
    </Canvas>
  );
}
