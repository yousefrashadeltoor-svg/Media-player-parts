import { Aperture, Flag, Folder, Grid2x2, Heart, Image as I, Maximize2, Search, Star, Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { a, Canvas } from "../kit";

const pics = ["m1", "a1", "o2", "p1", "m2", "c2", "a2", "p3", "m4", "c3", "o1", "m3", "p2", "c1", "mic"];
const cats = ["m", "a", "o", "p", "m", "c", "a", "p", "m", "c", "o", "m", "p", "c", "s"];
const albums = [["كل الصور", ""], ["طبيعة", "m"], ["عمارة", "a"], ["بحر", "o"], ["بورتريه", "p"], ["ليل المدينة", "c"]];

export default function PhotoLibrary() {
  const [al, setAl] = useState(0);
  const [sel, setSel] = useState(0);
  const [single, setSingle] = useState(false);
  const [rate, setRate] = useState<Record<number, number>>({ 0: 4, 4: 5 });
  const [fav, setFav] = useState<number[]>([0]);
  const list = pics.map((_, i) => i).filter((i) => !albums[al][1] || cats[i] === albums[al][1]);
  const step = (d: number) => setSel(list[(list.indexOf(sel) + d + list.length) % list.length]);
  return (
    <Canvas w={1440} h={900} bg="#161718" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#e6e6e6" }}>
      <div dir="rtl" className="flex h-full">
        <aside className="w-60 border-l border-white/10 bg-[#1d1e20] p-4">
          <div className="mb-6 flex items-center gap-2 text-lg font-bold"><Aperture color="#f5b947" /> مكتبة العدسة</div>
          <button className="mb-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#f5b947] py-2 text-sm font-semibold text-black"><Upload size={15} /> استيراد</button>
          {albums.map(([n, c], i) => (
            <button key={n} onClick={() => { setAl(i); setSel(pics.findIndex((_, k) => !c || cats[k] === c)); }} className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${al === i ? "bg-white/10" : "text-white/60 hover:bg-white/5"}`}>
              {i ? <Folder size={16} /> : <I size={16} />}<span className="flex-1 text-right">{n}</span><span className="text-xs text-white/35">{c ? cats.filter((k) => k === c).length : pics.length}</span>
            </button>
          ))}
          <div className="mt-8 text-xs text-white/40">وحدة التخزين</div>
          <div className="mt-2 h-1.5 rounded bg-white/10"><div className="h-full w-2/3 rounded bg-[#f5b947]" /></div>
          <div className="mt-1 text-xs text-white/50">68 GB من 100 GB</div>
        </aside>
        <main className="flex flex-1 flex-col">
          <div className="flex h-14 items-center gap-3 border-b border-white/10 px-5">
            <b>{albums[al][0]}</b><div className="flex-1" />
            <div className="flex w-72 items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-sm text-white/40"><Search size={14} /> ابحث بالاسم أو الكاميرا</div>
            <button onClick={() => setSingle(false)} className={`rounded p-1.5 ${!single ? "bg-white/15" : ""}`}><Grid2x2 size={17} /></button>
            <button onClick={() => setSingle(true)} className={`rounded p-1.5 ${single ? "bg-white/15" : ""}`}><Maximize2 size={17} /></button>
          </div>
          {single ? (
            <div className="relative flex flex-1 items-center justify-center bg-black/40 p-8">
              <img src={a(`x/${pics[sel]}`)} alt="" className="max-h-[640px] max-w-full rounded-lg shadow-2xl" />
              <button onClick={() => step(-1)} className="absolute right-3 rounded-full bg-white/10 p-2"><ChevronRight /></button>
              <button onClick={() => step(1)} className="absolute left-3 rounded-full bg-white/10 p-2"><ChevronLeft /></button>
            </div>
          ) : (
            <div className="grid flex-1 auto-rows-[196px] grid-cols-4 content-start gap-3 overflow-auto p-5">
              {list.map((i) => (
                <div key={i} onClick={() => setSel(i)} onDoubleClick={() => setSingle(true)} className={`lift hit relative overflow-hidden rounded-lg ${sel === i ? "ring-2 ring-[#f5b947]" : ""}`}>
                  <img src={a(`x/${pics[i]}`)} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 p-2 text-xs"><span dir="ltr">DSC_{4820 + i}.RAW</span><span className="text-[#f5b947]">{"★".repeat(rate[i] ?? 0)}</span></div>
                  {fav.includes(i) && <Heart size={15} fill="#ff5d6c" color="#ff5d6c" className="absolute left-2 top-2" />}
                </div>
              ))}
            </div>
          )}
        </main>
        <aside className="w-72 border-r border-white/10 bg-[#1d1e20] p-4 text-sm">
          <img src={a(`x/${pics[sel]}`)} alt="" className="h-40 w-full rounded-lg object-cover" />
          <div dir="ltr" className="mt-3 text-center font-semibold">DSC_{4820 + sel}.RAW</div>
          <div className="mt-2 flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRate({ ...rate, [sel]: n })}><Star size={18} color="#f5b947" fill={(rate[sel] ?? 0) >= n ? "#f5b947" : "none"} /></button>)}
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={() => setFav(fav.includes(sel) ? fav.filter((v) => v !== sel) : [...fav, sel])} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white/10 py-2"><Heart size={15} fill={fav.includes(sel) ? "#ff5d6c" : "none"} /> مفضلة</button>
            <button className="rounded-lg bg-white/10 px-3"><Flag size={15} /></button>
          </div>
          <svg className="mt-5 w-full rounded bg-black/30" viewBox="0 0 250 70">
            {["#ff6b6b", "#51cf66", "#4dabf7"].map((c, k) => <path key={c} d={`M0 70 C${30 + k * 10} 70 ${40 + k * 15} ${10 + k * 8 + (sel % 4) * 6} ${80 + k * 20} 34 S${150 + k * 12} ${20 + sel * 2} 200 52 S240 66 250 70Z`} fill={c} opacity=".45" />)}
          </svg>
          {[["الكاميرا", "Sony α7 IV"], ["العدسة", "35mm f/1.4"], ["الغالق", "1/500"], ["الفتحة", "f/2.8"], ["ISO", String(100 * (1 + (sel % 4)))], ["الأبعاد", "7008 × 4672"], ["التاريخ", "14 مارس 2026"]].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-white/5 py-2"><span className="text-white/45">{k}</span><span dir="ltr">{v}</span></div>
          ))}
        </aside>
      </div>
    </Canvas>
  );
}
