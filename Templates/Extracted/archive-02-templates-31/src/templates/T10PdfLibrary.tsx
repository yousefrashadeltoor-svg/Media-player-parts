import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, T, Tablet } from "../kit";

const CY = "#06b6d4", LN = "#2a3038";
const folders = [
  { x: 749, c: "#f0776c", d: "#4a2e33", f: "#d9534f", t: "تقارير الأعمال", n: "٨ ملفات" },
  { x: 588, c: "#f4b350", d: "#453a2a", f: "#eaa53a", t: "الكتب والمراجع", n: "١٨ ملفاً" },
  { x: 428, c: "#7b74e8", d: "#2f2e52", f: "#6c63d8", t: "الأبحاث والأوراق العلمية", n: "١٢ ملفاً" },
  { x: 267, c: "#35b8cc", d: "#1d3b47", f: "#2596aa", t: "الدراسة والملخصات", n: "٢٤ ملفاً" },
];
const docs = [
  { x: 695, y: 346, i: 2, t: "أهداف التنمية المستدامة - الأمم المتحدة", p: 85, m: "3.6 MB  •  قبل يومين", tag: "PDF" },
  { x: 481, y: 346, i: 1, t: "دراسة السوق العقاري 2026", p: 10, m: "8.1 MB  •  أمس", tag: "PDF" },
  { x: 267, y: 346, i: 0, t: "تقرير الاستدامة والتنمية الاقتصادية -", t2: "الفصل ٣", p: 45, m: "4.2 MB  •  قبل ساعة", tag: "تقرير" },
  { x: 695, y: 524, i: 5, t: "ملخص الاقتصاد الكلي - المستوى الرابع", p: 95, m: "2.1 MB  •  قبل أسبوع", tag: "PDF" },
  { x: 481, y: 524, i: 4, t: "التحول الرقمي في القطاع المالي", p: 20, m: "5.3 MB  •  قبل أسبوع", tag: "PDF" },
  { x: 267, y: 524, i: 3, t: "كتاب مناهج البحث العلمي", p: 60, m: "14.5 MB  •  قبل ٣ أيام", tag: "PDF" },
];

export default function PdfLibrary() {
  const [nav, setNav] = useState(0);
  const [grid, setGrid] = useState(true);
  const [q, setQ] = useState("");
  const [fav, setFav] = useState<number[]>([]);
  const list = docs.filter((d) => (d.t + (d.t2 ?? "")).includes(q) && (nav !== 2 || fav.includes(d.i)));
  return (
    <Canvas w={1344} h={756} font="'IBM Plex Sans Arabic', sans-serif" bg="linear-gradient(135deg,#3a424d,#2b3038 60%,#23272e)" style={{ color: "#e8eaed" }}>
      <Tablet x={222} y={66} w={900} h={625} r={42} bez={28} screen="#12151a">
        <B x={250} y={94} w={844} h={569} bg="#13161b" />
        <B x={914} y={94} w={180} h={569} bg="#1b1f26" style={{ borderLeft: `1px solid ${LN}` }} />
        <B x={250} y={141} w={844} h={1} bg={LN} />
        <Ic n={L.FileText} x={1069} y={117} s={17} /><T x={1053} y={117} s={14} wt={700} al="r">قارئ PDF</T>
        <B x={926} y={152} w={157} h={29} r={6} bg={CY} onClick={() => {}} />
        <Ic n={L.Upload} x={1066} y={167} s={15} c="#06242b" sw={2.2} /><T x={1050} y={167} s={11} wt={600} c="#06242b" al="r">استيراد ملف</T>
        <B x={926} y={196 + nav * 32} w={157} h={29} r={6} bg="#2a313b" style={{ transition: "top .25s" }} />
        {([["جميع الملفات", L.Copy], ["الأخيرة", L.Clock], ["المفضلة", L.Star], ["المجلدات", L.Folder], ["سلة المهملات", L.Trash2]] as const).map(([l, I], i) => (
          <div key={l}><Ic n={I} x={1066} y={210 + i * 32.200} s={14} c={nav === i ? CY : "#cfd3d8"} /><T x={1050} y={211 + i * 32.200} s={11} al="r" c={nav === i ? CY : "#cfd3d8"} onClick={() => setNav(i)}>{l}</T></div>
        ))}
        <T x={1083} y={571} s={9.5} al="r" c="#9aa0a8">المساحة المستخدمة:</T>
        <T x={1083} y={586} s={9.5} al="r" c="#cfd3d8">٢.٤ جيجابايت من ١٥ جيجابايت</T>
        <B x={926} y={599} w={157} h={6} r={3} bg="#333a44" /><B x={1040} y={599} w={43} h={6} r={3} bg={CY} />
        <B x={926} y={617} w={157} h={1} bg={LN} />
        <Ic n={L.Settings} x={1066} y={637} s={15} /><T x={1050} y={638} s={11} al="r">الإعدادات</T>

        <B x={609} y={104} w={288} h={27} r={7} bg="#1a1e25" style={{ border: `1px solid ${LN}` }} />
        <Ic n={L.Search} x={882} y={118} s={13} c="#9aa0a8" />
        <input dir="rtl" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في الملفات والكتب..." style={{ position: "absolute", left: 620, top: 107, width: 248, height: 22, background: "transparent", border: 0, outline: 0, color: "#eee", fontSize: 10, fontFamily: "inherit" }} />
        <B x={473} y={104} w={55} h={27} r={6} style={{ border: `1px solid ${LN}` }} />
        <B x={grid ? 475 : 502} y={106} w={25} h={23} r={5} bg="#2a313b" style={{ transition: "left .2s" }} />
        <Ic n={L.LayoutGrid} x={486} y={118} s={13} onClick={() => setGrid(true)} /><Ic n={L.List} x={513} y={118} s={14} onClick={() => setGrid(false)} />
        <B x={334} y={104} w={125} h={27} r={6} style={{ border: `1px solid ${LN}` }} />
        <Ic n={L.ListFilter} x={444} y={118} s={13} /><T x={430} y={118} s={10} al="r">ترتيب حسب: الأحدث</T>
        <Ic n={L.Bell} x={312} y={117} s={14} />
        <Im src={a("t10/me")} x={267} y={106} w={24} h={24} r={12} />

        <T x={897} y={168} s={13.500} wt={700} al="r">المجلدات</T>
        <T x={267} y={169} s={10.500} c={CY} onClick={() => setQ("")}>عرض الكل</T>
        {folders.map((f) => (
          <div key={f.t} className="lift" style={{ position: "absolute", left: f.x, top: 189, width: 148, height: 110 }}>
            <svg width="148" height="110" viewBox="0 0 148 110" style={{ position: "absolute" }}>
              <path d="M0 10Q0 0 10 0H44Q50 0 54 4L60 9H138Q148 9 148 19V100Q148 110 138 110H10Q0 110 0 100Z" fill={f.c} />
              <path d="M0.700 34Q0 22 12 22H136Q148 22 147.300 34V100Q147 109.300 138 109.300H10Q1 109.300 0.700 100Z" fill={f.d} stroke={f.f} />
              <defs><linearGradient id={"fg" + f.x} x1="0" y1="0" x2="0" y2="1"><stop stopColor={f.c} stopOpacity=".45" /><stop offset=".8" stopColor={f.c} stopOpacity="0" /></linearGradient></defs>
              <path d="M1 34Q0 22 12 22H136Q148 22 147 34V100H1Z" fill={`url(#fg${f.x})`} />
              <path d="M107 33h8l4 4h13q3 0 3 3v12q0 3-3 3h-25q-3 0-3-3V36q0-3 3-3z" fill={f.c} />
            </svg>
            <div dir="rtl" style={{ position: "absolute", right: 11, top: 64, textAlign: "right", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 10.500, fontWeight: 600 }}>{f.t}</div>
              <div style={{ fontSize: 9.500, color: "#c9ccd2" }}>{f.n}</div>
            </div>
          </div>
        ))}
        <T x={897} y={325} s={13.500} wt={700} al="r">المستندات الأخيرة</T>
        {grid
          ? list.map((d, k) => {
              const x = [695, 481, 267][k % 3], y = k < 3 ? 346 : 524;
              return (
                <div key={d.i}>
                  <B x={x} y={y} w={202} h={166} r={7} bg="#1d222a" style={{ border: `1px solid ${LN}`, boxSizing: "border-box" }} onClick={() => {}} />
                  <Im src={a(`t10/d${d.i}`)} x={x + 58} y={y + 12} w={87} h={74} r="4px 4px 0 0" />
                  <B x={x + 1} y={y + 86} w={200} h={1} bg={LN} />
                  <B x={x + 163} y={y + 10} w={30} h={17} r={4} bg={d.tag === "PDF" ? "#3a414c" : "#a03a3a"} />
                  <T x={x + 178} y={y + 19} s={8.500} wt={700} al="c">{d.tag}</T>
                  <Ic n={L.Star} x={x + 15} y={y + 19} s={13} c={fav.includes(d.i) ? "#facc15" : "#6b7280"} fill={fav.includes(d.i) ? "#facc15" : "none"} onClick={() => setFav(fav.includes(d.i) ? fav.filter((v) => v !== d.i) : [...fav, d.i])} />
                  <T x={x + 192} y={y + 100} s={10} wt={600} al="r">{d.t}</T>
                  {d.t2 && <T x={x + 192} y={y + 115} s={10} wt={600} al="r">{d.t2}</T>}
                  <B x={x + 35} y={y + 132} w={131} h={4} r={2} bg="#343b45" />
                  <B x={x + 166 - d.p * 1.31} y={y + 132} w={d.p * 1.31} h={4} r={2} bg={CY} />
                  <T x={x + 192} y={y + 134} s={9} al="r" c="#c5cad1">{d.p}%</T>
                  <T x={x + 192} y={y + 150} s={8.500} al="r" c="#9aa0a8">{d.m}</T>
                  <Ic n={L.Ellipsis} x={x + 17} y={y + 149} s={14} />
                </div>
              );
            })
          : list.map((d, k) => (
              <div key={d.i}>
                <B x={267} y={346 + k * 52} w={630} h={46} r={7} bg="#1d222a" />
                <Im src={a(`t10/d${d.i}`)} x={855} y={351 + k * 52} w={30} h={36} r={3} />
                <T x={840} y={369 + k * 52} s={11} wt={600} al="r">{d.t}</T>
                <T x={283} y={369 + k * 52} s={9.500} c="#9aa0a8">{d.p}% — {d.m}</T>
              </div>
            ))}
        {!list.length && <T x={582} y={450} s={13} al="c" c="#777">لا توجد ملفات مطابقة</T>}
      </Tablet>
    </Canvas>
  );
}
