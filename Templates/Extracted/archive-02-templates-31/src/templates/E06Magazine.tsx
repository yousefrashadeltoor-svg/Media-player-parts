import { Bookmark, ChevronLeft, ChevronRight, LayoutGrid, Volume2 } from "lucide-react";
import { useState } from "react";
import { a, Canvas, Tablet } from "../kit";

const spreads = [
  { img: "x/m2", kicker: "رحلات", title: "حين تشتعل السماء", body: ["في الدقائق العشر التي تلي الغروب، تتحول الجبال إلى ظلال زرقاء عميقة، ويبقى الأفق وحده مشتعلاً بدرجات الخوخ والوردي.", "يصعد المصورون قبل ساعتين من الموعد، يختارون مواقعهم بصمت، وينتظرون. لا شيء يمكن استعجاله هنا.", "يقول دليلنا: «الجبل لا يتغير، لكنك لن تراه مرتين بالضوء نفسه»."] },
  { img: "x/o2", kicker: "بيئة", title: "لغة الموج", body: ["من ارتفاع مئة متر يبدو البحر لوحة تجريدية: رغوة بيضاء ترسم خرائط لا تدوم أكثر من ثوانٍ.", "يدرس العلماء هذه الأنماط لفهم حركة التيارات وتآكل السواحل، ويستعينون بالطائرات المسيّرة لتوثيقها.", "وما نراه جمالاً هو في الحقيقة سجلٌّ دقيق لطاقة قطعت آلاف الكيلومترات."] },
  { img: "x/a1", kicker: "عمارة", title: "هندسة الزوايا", body: ["تقوم العمارة المعاصرة على حوار دائم بين الخرسانة والزجاج، بين الكتلة والشفافية.", "يكفي أن ترفع رأسك عند زاوية مبنى لتكتشف تكويناً كاملاً من الخطوط المتقاربة نحو السماء.", "هذه اللحظة بالذات هي ما يبحث عنه مصمم الواجهات: نظام واضح يقود العين."] },
];

export default function Magazine() {
  const [p, setP] = useState(0);
  const [mark, setMark] = useState<number[]>([]);
  const s = spreads[p];
  return (
    <Canvas w={1366} h={950} bg="linear-gradient(160deg,#d9d3c7,#b9b1a2)" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#231f1a" }}>
      <Tablet x={63} y={45} w={1240} h={860} screen="#faf6ee">
        <div key={p} className="fade-in absolute flex" style={{ left: 85, top: 67, width: 1196, height: 816 }}>
          <div className="relative w-1/2"><img src={a(s.img)} alt="" className="h-full w-full object-cover" /><span className="absolute bottom-4 left-4 text-xs text-white/80">تصوير: فريق مدار</span></div>
          <div dir="rtl" className="relative w-1/2 px-16 pt-24">
            <div className="text-sm font-bold text-[#b0532f]">{s.kicker}</div>
            <h1 className="mt-2 text-[52px] leading-[1.35]" style={{ fontFamily: "'Aref Ruqaa', serif" }}>{s.title}</h1>
            <div className="my-6 h-0.5 w-16 bg-[#231f1a]" />
            {s.body.map((t, i) => <p key={i} className="mb-4 text-justify text-[16px] leading-8">{t}</p>)}
            <div className="absolute inset-x-16 bottom-24 flex justify-between border-t border-black/15 pt-3 text-xs text-black/45"><span>مجلة مدار · العدد ٤٢</span><span>{(12 + p * 2).toLocaleString("ar-EG")}</span></div>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-20 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
          <button onClick={() => setMark(mark.includes(p) ? mark.filter((v) => v !== p) : [...mark, p])} className="absolute right-10 top-4"><Bookmark size={26} color="#b0532f" fill={mark.includes(p) ? "#b0532f" : "none"} /></button>
        </div>
        <div className="absolute flex items-center justify-center gap-6 rounded-full bg-black/80 px-5 py-2.5 text-white" style={{ left: 533, top: 815, width: 300 }}>
          <button onClick={() => setP((p + 2) % 3)}><ChevronLeft size={20} /></button><LayoutGrid size={17} />
          <div className="flex gap-2">{spreads.map((_, i) => <button key={i} onClick={() => setP(i)} className={`h-2 rounded-full bg-white transition-all ${p === i ? "w-6" : "w-2 opacity-40"}`} />)}</div>
          <Volume2 size={17} /><button onClick={() => setP((p + 1) % 3)}><ChevronRight size={20} /></button>
        </div>
      </Tablet>
    </Canvas>
  );
}
