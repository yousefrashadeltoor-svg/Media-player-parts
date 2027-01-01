import { Check, ChevronLeft, FileSignature, PenLine, Trash2, Type, CalendarDays, Download, Send } from "lucide-react";
import { useRef, useState } from "react";
import { Canvas } from "../kit";

const clauses = [["١. نطاق العمل", "يلتزم الطرف الثاني بتصميم الهوية البصرية الكاملة وواجهات التطبيق للأجهزة اللوحية وأجهزة الحاسوب، وتسليم ملفات المصدر ودليل الاستخدام."], ["٢. المدة والتسليم", "مدة التنفيذ ثمانية أسابيع تبدأ من تاريخ استلام الدفعة الأولى، وتُسلَّم الأعمال على ثلاث مراحل معتمدة كتابياً."], ["٣. المقابل المالي", "إجمالي قيمة العقد ٤٨٬٠٠٠ ريال، تُدفع ٤٠٪ عند التوقيع و٣٠٪ بعد اعتماد التصميم و٣٠٪ عند التسليم النهائي."], ["٤. الملكية الفكرية", "تنتقل ملكية جميع المخرجات النهائية إلى الطرف الأول فور سداد كامل المستحقات."]];

export default function PdfSign() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [signed, setSigned] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState(false);
  const [sent, setSent] = useState(false);
  const [ink, setInk] = useState("#14306b");
  const draw = (e: React.PointerEvent<HTMLCanvasElement>, start?: boolean) => {
    const c = cv.current!, r = c.getBoundingClientRect(), g = c.getContext("2d")!;
    const x = ((e.clientX - r.left) / r.width) * c.width, y = ((e.clientY - r.top) / r.height) * c.height;
    if (start) { c.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(x, y); return; }
    if (!e.buttons) return;
    g.strokeStyle = ink; g.lineWidth = 4; g.lineCap = "round"; g.lineTo(x, y); g.stroke(); setSigned(true);
  };
  const steps = [!!name, date, signed];
  return (
    <Canvas w={1440} h={960} bg="#e9ebef" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#1d2330" }}>
      <div dir="rtl" className="flex h-16 items-center gap-4 border-b border-black/10 bg-white px-6">
        <FileSignature color="#14306b" /><div><b>عقد خدمات تصميم.pdf</b><div className="text-xs text-black/45">صفحة 3 من 3 · بانتظار توقيعك</div></div>
        <div className="flex-1" /><button className="rounded-lg border border-black/10 p-2"><Download size={17} /></button>
        <button disabled={!steps.every(Boolean)} onClick={() => setSent(true)} className="flex items-center gap-2 rounded-lg bg-[#14306b] px-5 py-2 text-sm font-semibold text-white disabled:opacity-35">{sent ? <Check size={16} /> : <Send size={16} />}{sent ? "تم الإرسال" : "إنهاء وإرسال"}</button>
      </div>
      <article dir="rtl" className="absolute left-[420px] top-[88px] h-[850px] w-[700px] bg-white px-16 py-12 shadow-xl">
        <div className="flex justify-between text-xs text-black/40"><span>شركة أفق الرقمية</span><span dir="ltr">REF: AF-2026-0318</span></div>
        <h1 className="mt-6 text-center text-2xl font-bold">عقد تقديم خدمات تصميم</h1>
        <p className="mt-4 text-[13px] leading-6 text-black/70">إنه في يوم الأربعاء الموافق ١٨ مارس ٢٠٢٦ تم الاتفاق بين شركة أفق الرقمية (الطرف الأول) والمصمم المستقل (الطرف الثاني) على ما يلي:</p>
        {clauses.map(([h, p]) => <div key={h} className="mt-4"><h3 className="text-sm font-bold">{h}</h3><p className="text-[13px] leading-6 text-black/70">{p}</p></div>)}
        <div className="mt-8 grid grid-cols-2 gap-10 text-sm">
          <div><div className="text-black/45">الطرف الأول</div><div className="h-20 border-b border-black/40 pt-6 text-2xl" style={{ fontFamily: "'Aref Ruqaa', serif", color: "#14306b" }}>سلمان العتيبي</div></div>
          <div>
            <div className="text-black/45">الطرف الثاني</div>
            <div className="relative h-20 border-b border-black/40" style={{ background: signed ? undefined : "#fff6d6" }}>
              {!signed && <span className="pointer-events-none absolute inset-0 grid place-items-center text-xs text-[#9a7400]">وقّع هنا بإصبعك أو بالفأرة</span>}
              <canvas ref={cv} width={530} height={160} className="h-full w-full cursor-crosshair touch-none" onPointerDown={(e) => draw(e, true)} onPointerMove={(e) => draw(e)} />
            </div>
            <div className="mt-2 flex justify-between text-xs"><span>{name || "الاسم: ........"}</span><span>{date ? "١٨ / ٠٣ / ٢٠٢٦" : "التاريخ: ........"}</span></div>
          </div>
        </div>
      </article>
      <aside dir="rtl" className="absolute left-8 top-[88px] w-[360px] rounded-2xl bg-white p-5 shadow">
        <b>الحقول المطلوبة</b>
        <div className="mt-4 flex items-center gap-2 text-sm"><Type size={16} /> الاسم الكامل</div>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اكتب اسمك" className="mt-2 w-full rounded-lg border border-black/15 px-3 py-2 text-sm outline-none focus:border-[#14306b]" />
        <button onClick={() => setDate(!date)} className="mt-4 flex w-full items-center gap-2 rounded-lg border border-black/15 px-3 py-2 text-sm"><CalendarDays size={16} />{date ? "تمت إضافة التاريخ" : "إضافة تاريخ اليوم"}</button>
        <div className="mt-4 flex items-center gap-3 text-sm"><PenLine size={16} /> لون الحبر{["#14306b", "#111111", "#8b1d1d"].map((c) => <button key={c} onClick={() => setInk(c)} className={`h-6 w-6 rounded-full ${ink === c ? "ring-2 ring-offset-2 ring-black/30" : ""}`} style={{ background: c }} />)}</div>
        <button onClick={() => { cv.current?.getContext("2d")?.clearRect(0, 0, 530, 160); setSigned(false); setSent(false); }} className="mt-4 flex items-center gap-2 text-sm text-red-700"><Trash2 size={15} /> مسح التوقيع</button>
        <div className="mt-6 border-t border-black/10 pt-4">
          {["الاسم", "التاريخ", "التوقيع"].map((s, i) => <div key={s} className="flex items-center gap-2 py-1.5 text-sm"><span className={`grid h-5 w-5 place-items-center rounded-full ${steps[i] ? "bg-green-600 text-white" : "bg-black/10"}`}>{steps[i] && <Check size={12} />}</span>{s}<ChevronLeft size={14} className="mr-auto opacity-30" /></div>)}
        </div>
      </aside>
      <div className="absolute right-10 top-[88px] space-y-3">{[1, 2, 3].map((p) => <div key={p} className={`h-36 w-28 rounded bg-white p-3 shadow ${p === 3 ? "ring-2 ring-[#14306b]" : "opacity-70"}`}>{Array.from({ length: 12 }, (_, i) => <div key={i} className="mb-1.5 ml-auto h-1 rounded bg-black/15" style={{ width: `${55 + ((i * 17 + p * 11) % 45)}%` }} />)}<div className="text-center text-[10px]">{p}</div></div>)}</div>
    </Canvas>
  );
}
