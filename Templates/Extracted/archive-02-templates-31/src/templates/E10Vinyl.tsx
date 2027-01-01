import { Heart, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, ListMusic } from "lucide-react";
import { useState } from "react";
import { a, Canvas, Slider, usePlayer, fmt } from "../kit";

const tracks = [["مقام الغروب", "فرقة الوادي", "x/m2", 254, "#b4532a"], ["ليل طوكيو", "نادر سليم", "x/c2", 212, "#2c6e7a"], ["مدّ وجزر", "سارة حمدي", "x/o2", 301, "#1f6f8b"], ["ستوديو أحمر", "The Room", "x/p3", 188, "#7a2a1e"]] as const;

export default function Vinyl() {
  const [i, setI] = useState(0);
  const pl = usePlayer(47, tracks[i][3], false);
  const [like, setLike] = useState<number[]>([0]);
  const [rep, setRep] = useState(false);
  const go = (k: number) => { setI((k + 4) % 4); pl.setT(0); };
  const t = tracks[i];
  return (
    <Canvas w={1366} h={900} bg={t[4]} font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#f8f1e7", transition: "background .8s" }}>
      <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/70" />
      <div className="absolute left-[90px] top-[120px] h-[640px] w-[720px] rounded-[36px] shadow-2xl" style={{ background: "repeating-linear-gradient(92deg,#5b3a22 0 14px,#684229 14px 19px,#533420 19px 34px)", boxShadow: "inset 0 2px 0 #ffffff33, 0 40px 80px #0008" }}>
        <div className={`absolute left-[50px] top-[50px] h-[540px] w-[540px] rounded-full ${pl.on ? "spin-slow" : ""}`} style={{ background: "repeating-radial-gradient(circle,#0b0b0c 0 2px,#1b1b1f 3px 4px)", boxShadow: "0 12px 30px #000a" }}>
          <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 20deg,#0000,#ffffff1f,#0000 20%,#0000 50%,#ffffff1f 56%,#0000 70%)" }} />
          <img src={a(t[2])} alt="" className="absolute left-[170px] top-[170px] h-[200px] w-[200px] rounded-full object-cover" />
          <div className="absolute left-[262px] top-[262px] h-4 w-4 rounded-full bg-[#ddd]" />
        </div>
        <svg className="absolute right-0 top-0 transition-transform duration-700" width="200" height="460" style={{ transformOrigin: "130px 90px", transform: `rotate(${pl.on ? 24 + pl.p * 14 : 0}deg)` }}>
          <circle cx="130" cy="90" r="46" fill="#c9c4ba" /><circle cx="130" cy="90" r="22" fill="#77726a" />
          <path d="M130 90V330L96 396" stroke="#e8e4dc" strokeWidth="11" fill="none" strokeLinecap="round" /><rect x="74" y="384" width="36" height="58" rx="6" transform="rotate(28 92 413)" fill="#222" />
        </svg>
      </div>
      <div dir="rtl" className="absolute right-[70px] top-[130px] w-[430px]">
        <div className="text-sm text-white/60">يُشغّل الآن</div>
        <h1 className="mt-1 text-6xl leading-[1.4]" style={{ fontFamily: "'Aref Ruqaa', serif" }}>{t[0]}</h1>
        <div className="flex items-center justify-between text-xl text-white/70">{t[1]}<button onClick={() => setLike(like.includes(i) ? like.filter((v) => v !== i) : [...like, i])}><Heart fill={like.includes(i) ? "#fff" : "none"} /></button></div>
        <div dir="ltr" className="relative mt-8 h-6"><Slider x={0} y={12} w={430} v={pl.p} onChange={pl.seek} knob={14} /></div>
        <div dir="ltr" className="flex justify-between text-sm tabular-nums text-white/60"><span>{fmt(pl.t)}</span><span>{fmt(t[3])}</span></div>
        <div dir="ltr" className="mt-4 flex items-center justify-between">
          <Shuffle className="hit" onClick={() => go(Math.floor(Math.random() * 4))} /><SkipBack className="hit" size={32} fill="#f8f1e7" onClick={() => go(i - 1)} />
          <button onClick={pl.toggle} className="grid h-20 w-20 place-items-center rounded-full bg-[#f8f1e7] text-black transition-transform active:scale-90">{pl.on ? <Pause fill="#000" /> : <Play fill="#000" />}</button>
          <SkipForward className="hit" size={32} fill="#f8f1e7" onClick={() => go(i + 1)} /><Repeat className="hit" color={rep ? "#ffd166" : "#f8f1e7"} onClick={() => setRep(!rep)} />
        </div>
        <div className="mb-2 mt-10 flex items-center gap-2 text-sm text-white/60"><ListMusic size={16} /> التالي</div>
        {tracks.map((x, k) => (
          <button key={x[0]} onClick={() => go(k)} className={`flex w-full items-center gap-3 rounded-xl p-2 text-right hover:bg-white/10 ${k === i ? "bg-white/15" : ""}`}>
            <img src={a(x[2])} alt="" className="h-11 w-11 rounded-lg object-cover" /><span className="flex-1"><b className="block text-sm">{x[0]}</b><span className="text-xs text-white/55">{x[1]}</span></span><span className="text-xs">{fmt(x[3])}</span>
          </button>
        ))}
      </div>
    </Canvas>
  );
}
