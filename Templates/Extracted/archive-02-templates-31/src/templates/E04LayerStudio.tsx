import { Brush, Crop, Eraser, Eye, EyeOff, Hand, Layers, Move, PenTool, Pipette, Square, Type, Undo2, Redo2, ZoomIn, Lock } from "lucide-react";
import { useState } from "react";
import { a, Canvas, Slider } from "../kit";

const tools = [Move, Crop, Brush, Eraser, PenTool, Type, Square, Pipette, Hand, ZoomIn];

export default function LayerStudio() {
  const [tool, setTool] = useState(0);
  const [vis, setVis] = useState([true, true, true, true]);
  const [sel, setSel] = useState(2);
  const [op, setOp] = useState(0.85);
  const [hue, setHue] = useState(0.5);
  const [exp, setExp] = useState(0.5);
  const [zoom, setZoom] = useState(0.5);
  const [blend, setBlend] = useState("overlay");
  const layers = ["العنوان", "تدرج لوني", "الشخصية", "الخلفية"];
  return (
    <Canvas w={1366} h={1024} bg="#202124" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#ddd" }}>
      <div dir="rtl" className="flex h-14 items-center gap-6 border-b border-black bg-[#2a2b2f] px-5 text-sm">
        <b className="text-base">استوديو الطبقات</b>{["ملف", "تعديل", "صورة", "طبقة", "مرشحات", "عرض"].map((m) => <span key={m} className="hit text-white/65">{m}</span>)}
        <div className="flex-1" /><Undo2 size={18} /><Redo2 size={18} />
        <button className="rounded-full bg-[#3b82f6] px-5 py-1.5 font-semibold text-white">تصدير PNG</button>
      </div>
      <div className="absolute left-0 top-14 flex h-[968px] w-16 flex-col items-center gap-2 border-r border-black bg-[#2a2b2f] pt-3">
        {tools.map((T, i) => <button key={i} onClick={() => setTool(i)} className={`rounded-lg p-2.5 transition-colors ${tool === i ? "bg-[#3b82f6] text-white" : "text-white/70 hover:bg-white/10"}`}><T size={20} /></button>)}
      </div>
      <div className="absolute left-16 top-14 grid h-[968px] w-[982px] place-items-center overflow-hidden" style={{ backgroundImage: "radial-gradient(#ffffff12 1px,transparent 1px)", backgroundSize: "18px 18px" }}>
        <div className="relative h-[760px] w-[570px] overflow-hidden shadow-2xl transition-transform" style={{ transform: `scale(${0.7 + zoom * 0.6})`, background: "repeating-conic-gradient(#bbb 0 25%,#eee 0 50%) 0 0/24px 24px" }}>
          {vis[3] && <img src={a("x/c2")} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          {vis[2] && <img src={a("t21/eye")} alt="" className="absolute left-[60px] top-[140px] h-[520px] w-[450px] rounded-[220px] object-cover transition" style={{ filter: `hue-rotate(${(hue - 0.5) * 180}deg) brightness(${0.5 + exp})`, opacity: op }} />}
          {vis[1] && <div className="absolute inset-0" style={{ background: "linear-gradient(200deg,#ff3d81,#3b2cff)", mixBlendMode: blend as "overlay", opacity: 0.7 }} />}
          {vis[0] && <div className="absolute inset-x-0 bottom-8 text-center text-white"><div className="text-[64px] font-bold leading-none" style={{ fontFamily: "'Aref Ruqaa', serif" }}>نظرة المدينة</div><div className="mt-3 text-sm tracking-[8px]">ISSUE 07 — 2026</div></div>}
          {tool === 0 && <div className="pointer-events-none absolute inset-6 border border-dashed border-white">{["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((c) => <i key={c} className={`absolute h-2 w-2 bg-white ${c}`} />)}</div>}
        </div>
        <div className="absolute bottom-4 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-xs"><div className="relative h-5 w-36"><Slider x={0} y={10} w={144} v={zoom} onChange={setZoom} knob={11} /></div>{Math.round(70 + zoom * 60)}%</div>
      </div>
      <aside dir="rtl" className="absolute right-0 top-14 h-[968px] w-[320px] border-r border-black bg-[#2a2b2f] p-4 text-sm">
        <b>الخصائص</b>
        {([["الشفافية", op, setOp], ["درجة اللون", hue, setHue], ["التعريض", exp, setExp]] as const).map(([l, v, s]) => (
          <div key={l} className="mt-3"><div className="flex justify-between text-white/60"><span>{l}</span><span>{Math.round(v * 100)}</span></div><div dir="ltr" className="relative h-5"><Slider x={0} y={10} w={288} v={v} onChange={s} fill="#3b82f6" track="#555" knob={13} /></div></div>
        ))}
        <b className="mt-6 block">وضع المزج</b>
        <div className="mt-2 grid grid-cols-3 gap-2">{[["overlay", "تراكب"], ["multiply", "ضرب"], ["screen", "شاشة"]].map(([v, l]) => <button key={v} onClick={() => setBlend(v)} className={`rounded-lg py-1.5 ${blend === v ? "bg-[#3b82f6]" : "bg-white/10"}`}>{l}</button>)}</div>
        <div className="mb-2 mt-8 flex items-center gap-2 border-t border-white/10 pt-4"><Layers size={16} /><b>الطبقات</b></div>
        {layers.map((l, i) => (
          <div key={l} onClick={() => setSel(i)} className={`hit mb-1.5 flex items-center gap-3 rounded-lg p-2 ${sel === i ? "bg-[#3b82f6]/30" : "bg-white/5"}`}>
            <button onClick={(e) => { e.stopPropagation(); setVis(vis.map((v, k) => (k === i ? !v : v))); }}>{vis[i] ? <Eye size={16} /> : <EyeOff size={16} />}</button>
            {i === 2 || i === 3 ? <img src={a(i === 2 ? "t21/eye" : "x/c2")} alt="" className="h-10 w-10 rounded object-cover" /> : <span className="grid h-10 w-10 place-items-center rounded" style={{ background: i ? "linear-gradient(200deg,#ff3d81,#3b2cff)" : "#eee", color: "#111" }}>{i ? "" : "ت"}</span>}
            <span className="flex-1">{l}</span>{i === 3 && <Lock size={14} />}
          </div>
        ))}
      </aside>
    </Canvas>
  );
}
