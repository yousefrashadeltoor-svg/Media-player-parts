import { CheckCircle2, Circle, Pause, Play, FileText, Download, ThumbsUp, MessageSquare } from "lucide-react";
import { useState } from "react";
import { a, Canvas, Slider, usePlayer, fmt } from "../kit";

const ch = [["مقدمة في التكوين البصري", 0], ["قاعدة الأثلاث", 95], ["الخطوط القيادية", 248], ["العمق والطبقات", 402], ["اللون والمزاج", 560], ["تطبيق عملي", 705]] as const;
const script = ["نبدأ اليوم بفهم كيف تقرأ العين الصورة من نقطة إلى أخرى.", "قسّم الإطار إلى تسعة أجزاء وضع العنصر الأهم على نقاط التقاطع.", "الطريق والنهر والسياج كلها خطوط تقود المشاهد نحو الموضوع.", "ضع عنصراً قريباً في المقدمة ليشعر المشاهد بالمسافة.", "الألوان الدافئة تتقدم، والباردة تتراجع إلى الخلف.", "الآن جرّب بنفسك: التقط ثلاث صور لنفس المشهد بتكوينات مختلفة."];

export default function CoursePlayer() {
  const pl = usePlayer(268, 840);
  const [tab, setTab] = useState(0);
  const [done, setDone] = useState([0, 1]);
  const [grid, setGrid] = useState(true);
  const [rate, setRate] = useState(1);
  const cur = ch.reduce((k, c, i) => (pl.t >= c[1] ? i : k), 0);
  return (
    <Canvas w={1440} h={900} bg="#f6f5f1" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#1c1b18" }}>
      <header dir="rtl" className="absolute inset-x-0 top-0 flex h-16 items-center gap-4 border-b border-black/10 bg-white px-8">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#1f5c4a] font-bold text-white">ع</div>
        <b>أكاديمية العدسة</b><span className="text-sm text-black/45">/ أساسيات التصوير الفوتوغرافي</span>
        <div className="flex-1" />
        <div className="h-2 w-48 overflow-hidden rounded-full bg-black/10"><div className="h-full bg-[#1f5c4a] transition-all" style={{ width: `${(done.length / 6) * 100}%` }} /></div>
        <span className="text-sm">{done.length} من 6 دروس</span>
      </header>
      <div className="absolute left-[380px] top-[84px] h-[570px] w-[1036px] overflow-hidden rounded-2xl bg-black">
        <img src={a("x/m3")} alt="" className="h-full w-full object-cover" />
        {grid && <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg,transparent 33.2%,#fff9 33.3%,transparent 33.5%,transparent 66.5%,#fff9 66.6%,transparent 66.8%),linear-gradient(transparent 33.2%,#fff9 33.3%,transparent 33.5%,transparent 66.5%,#fff9 66.6%,transparent 66.8%)" }} />}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-center gap-4 text-white">
          <button onClick={pl.toggle}>{pl.on ? <Pause fill="#fff" /> : <Play fill="#fff" />}</button>
          <span className="text-sm tabular-nums">{fmt(pl.t)} / 14:00</span><div className="flex-1" />
          <button onClick={() => setRate(rate >= 2 ? 1 : rate + 0.25)} className="rounded bg-white/15 px-2 text-sm">{rate}×</button>
          <button onClick={() => setGrid(!grid)} className="rounded bg-white/15 px-3 text-sm">الشبكة</button>
        </div>
        <Slider x={20} y={505} w={996} v={pl.p} onChange={pl.seek} th={4} fill="#5fd3a8" knob={12} />
        {ch.slice(1).map((c) => <span key={c[1]} className="pointer-events-none absolute h-1 w-1 bg-black" style={{ left: 20 + (c[1] / 840) * 996, top: 503 }} />)}
      </div>
      <aside dir="rtl" className="absolute left-6 top-[84px] h-[792px] w-[336px] rounded-2xl border border-black/10 bg-white p-4">
        <h3 className="mb-3 font-bold">محتوى الدرس</h3>
        {ch.map(([t, s], i) => (
          <div key={t} onClick={() => pl.setT(s)} className={`hit mb-1 flex items-center gap-3 rounded-xl p-3 ${cur === i ? "bg-[#e3f1ec]" : "hover:bg-black/5"}`}>
            <button onClick={(e) => { e.stopPropagation(); setDone(done.includes(i) ? done.filter((v) => v !== i) : [...done, i]); }}>{done.includes(i) ? <CheckCircle2 size={20} color="#1f5c4a" /> : <Circle size={20} color="#bbb" />}</button>
            <span className="flex-1 text-sm font-medium">{t}</span><span className="text-xs text-black/40">{fmt(s)}</span>
          </div>
        ))}
        <div className="mt-5 rounded-xl border border-black/10 p-3">
          <div className="flex items-center gap-2 text-sm font-semibold"><FileText size={16} /> ملخص-التكوين.pdf</div>
          <div className="mt-1 flex justify-between text-xs text-black/45"><span>12 صفحة · 2.4 MB</span><Download size={15} /></div>
        </div>
      </aside>
      <section dir="rtl" className="absolute left-[380px] top-[672px] h-[204px] w-[1036px]">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold">{cur + 1}. {ch[cur][0]}</h2><div className="flex-1" />
          <span className="flex items-center gap-1 text-sm"><ThumbsUp size={15} /> 248</span><span className="flex items-center gap-1 text-sm"><MessageSquare size={15} /> 31</span>
        </div>
        <div className="mt-3 flex gap-6 border-b border-black/10 text-sm">
          {["النص المفرغ", "ملاحظاتي"].map((t, i) => <button key={t} onClick={() => setTab(i)} className={`pb-2 ${tab === i ? "border-b-2 border-[#1f5c4a] font-semibold" : "text-black/45"}`}>{t}</button>)}
        </div>
        {tab === 0 ? script.slice(Math.min(cur, 3), Math.min(cur, 3) + 3).map((l, i) => (
          <p key={l} className={`mt-2 text-sm ${i + Math.min(cur, 3) === cur ? "font-semibold" : "text-black/50"}`}><span className="ml-3 text-[#1f5c4a]">{fmt(ch[i + Math.min(cur, 3)][1])}</span>{l}</p>
        )) : <textarea className="mt-3 h-24 w-full rounded-xl border border-black/10 bg-white p-3 text-sm outline-none" placeholder="اكتب ملاحظة عند هذه اللحظة..." />}
      </section>
    </Canvas>
  );
}
