import { ArrowLeft, Cast, Captions, Maximize, Pause, Play, RotateCcw, RotateCw, SkipForward, Volume2, VolumeX, ListVideo } from "lucide-react";
import { useState } from "react";
import { a, Canvas, Slider, usePlayer, fmt } from "../kit";

const eps = [["x/m1", "القمة الأولى", "52 د"], ["x/m2", "عند الغروب", "48 د"], ["x/m3", "طريق الثلج", "55 د"], ["x/m4", "الصخرة الوحيدة", "50 د"]];

export default function CinemaPlayer() {
  const [ep, setEp] = useState(0);
  const pl = usePlayer(1284, 3120);
  const [list, setList] = useState(true);
  const [vol, setVol] = useState(0.7);
  const [cc, setCc] = useState(true);
  return (
    <Canvas w={1440} h={900} bg="#000" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#fff" }}>
      <img src={a(eps[ep][0])} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[9000ms]" style={{ transform: pl.on ? "scale(1.12)" : "scale(1)" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90" />
      <div dir="rtl" className="absolute inset-x-10 top-8 flex items-center gap-5">
        <ArrowLeft className="rotate-180" />
        <div><div className="text-2xl font-bold">فوق الغيوم</div><div className="text-sm text-white/60">الموسم 2 · الحلقة {ep + 1}: {eps[ep][1]}</div></div>
        <div className="flex-1" /><Cast />
        <button onClick={() => setList(!list)} className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur"><ListVideo size={17} /> الحلقات</button>
      </div>
      <div dir="rtl" className="absolute right-10 top-28 w-[320px] space-y-2 rounded-2xl bg-black/55 p-3 backdrop-blur-xl transition-all duration-300" style={{ opacity: list ? 1 : 0, transform: list ? "none" : "translateX(40px)", pointerEvents: list ? "auto" : "none" }}>
        {eps.map(([src, t, d], i) => (
          <button key={t} onClick={() => { setEp(i); pl.setT(0); }} className={`flex w-full items-center gap-3 rounded-xl p-2 text-right hover:bg-white/10 ${ep === i ? "bg-white/15" : ""}`}>
            <img src={a(src)} alt="" className="h-16 w-28 rounded-lg object-cover" />
            <span><span className="block text-sm font-semibold">{i + 1}. {t}</span><span className="text-xs text-white/50">{d}</span></span>
          </button>
        ))}
      </div>
      {cc && <div dir="rtl" className="absolute inset-x-0 bottom-44 mx-auto w-fit rounded-lg bg-black/60 px-5 py-1.5 text-xl">كنا نظن أن الطريق انتهى، لكنه كان يبدأ من هنا.</div>}
      <button onClick={() => pl.setT(Math.min(3119, pl.t + 90))} className="absolute bottom-36 left-10 flex items-center gap-2 rounded-md border border-white/50 bg-black/40 px-5 py-2.5 text-sm backdrop-blur">تخطي المقدمة <SkipForward size={16} /></button>
      <span className="absolute bottom-[100px] left-10 text-sm tabular-nums">{fmt(pl.t, true)}</span>
      <span className="absolute bottom-[100px] right-10 text-sm tabular-nums">{fmt(3120)}</span>
      <Slider x={110} y={810} w={1220} v={pl.p} onChange={pl.seek} th={5} track="#ffffff40" fill="#e5484d" knob={15} knobStyle={{ background: "#e5484d" }} />
      <div className="absolute inset-x-10 bottom-8 flex items-center gap-7">
        <button onClick={pl.toggle} className="grid h-14 w-14 place-items-center rounded-full bg-white text-black">{pl.on ? <Pause fill="#000" /> : <Play fill="#000" />}</button>
        <RotateCcw className="hit" onClick={() => pl.setT(Math.max(0, pl.t - 10))} /><RotateCw className="hit" onClick={() => pl.setT(Math.min(3119, pl.t + 10))} />
        <span className="hit" onClick={() => setVol(vol ? 0 : 0.7)}>{vol ? <Volume2 /> : <VolumeX />}</span>
        <div className="relative h-6 w-32"><Slider x={0} y={12} w={128} v={vol} onChange={setVol} knob={11} /></div>
        <div className="flex-1" /><Captions className="hit" color={cc ? "#ffd166" : "#fff"} onClick={() => setCc(!cc)} /><Maximize />
      </div>
    </Canvas>
  );
}
