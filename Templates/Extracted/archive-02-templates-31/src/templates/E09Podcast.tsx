import { Mic, Pause, Play, Scissors, SkipBack, SkipForward, Headphones, Download, Music, Wand2 } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Scrub, Slider, T, Wave, usePlayer, fmt, rnd } from "../kit";

const tracks = [
  { n: "المضيف — ليلى", c: "#ff8a5b", clips: [[0, 0.24], [0.33, 0.22], [0.7, 0.28]] },
  { n: "الضيف — د. كريم", c: "#5bc8ff", clips: [[0.23, 0.11], [0.54, 0.17]] },
  { n: "الموسيقى", c: "#a78bfa", clips: [[0, 0.09], [0.9, 0.1]] },
  { n: "المؤثرات", c: "#4ade80", clips: [[0.32, 0.03], [0.69, 0.03]] },
];

export default function PodcastStudio() {
  const pl = usePlayer(734, 2280);
  const [mute, setMute] = useState<number[]>([]);
  const [gain, setGain] = useState([0.75, 0.7, 0.4, 0.55]);
  const [clean, setClean] = useState(true);
  return (
    <Canvas w={1440} h={900} bg="#14121a" font="'IBM Plex Sans Arabic', sans-serif" style={{ color: "#eee" }}>
      <div dir="rtl" className="absolute inset-x-6 top-5 flex items-center gap-4">
        <img src={a("x/mic")} alt="" className="h-20 w-20 rounded-2xl object-cover" />
        <div><div className="text-2xl font-bold">بودكاست «خلف الشاشة»</div><div className="text-sm text-white/45">الحلقة ١٨: كيف تُصمَّم الواجهات التي نحبها · 38 دقيقة</div></div>
        <div className="flex-1" />
        <button onClick={() => setClean(!clean)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm ${clean ? "bg-[#a78bfa] text-black" : "bg-white/10"}`}><Wand2 size={16} /> تنقية الصوت</button>
        <button className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black"><Download size={16} /> تصدير MP3</button>
      </div>
      <B x={300} y={130} w={1116} h={36} bg="#1d1a26" r={8} />
      {Array.from({ length: 8 }, (_, i) => <T key={i} x={310 + i * 140} y={148} s={11} c="#888">{fmt(i * 300, true)}</T>)}
      {tracks.map((t, i) => {
        const y = 180 + i * 128, m = mute.includes(i);
        return (
          <div key={t.n}>
            <div dir="rtl" className="absolute w-[264px] rounded-xl bg-[#1d1a26] p-3" style={{ left: 24, top: y, height: 116 }}>
              <div className="flex items-center gap-2 text-sm font-semibold"><span style={{ color: t.c }}>{i < 2 ? <Mic size={16} /> : <Music size={16} />}</span>{t.n}</div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setMute(m ? mute.filter((v) => v !== i) : [...mute, i])} className={`rounded px-3 py-0.5 text-xs ${m ? "bg-red-500" : "bg-white/10"}`}>كتم</button>
                <button onClick={() => setMute(mute.length === 3 && !m ? [] : [0, 1, 2, 3].filter((v) => v !== i))} className="rounded bg-white/10 px-3 py-0.5 text-xs"><Headphones size={13} /></button>
              </div>
            </div>
            <Slider x={40} y={y + 96} w={232} v={gain[i]} onChange={(v) => setGain(gain.map((g, k) => (k === i ? v : g)))} th={3} fill={t.c} knob={11} />
            <B x={300} y={y} w={1116} h={116} r={10} bg="#1a1722" />
            {t.clips.map(([s, l]) => (
              <B key={s} x={300 + s * 1116} y={y + 8} w={l * 1116 - 3} h={100} r={8} bg={`${t.c}22`} style={{ border: `1px solid ${t.c}88`, opacity: m ? 0.25 : 1 }}>
                <Wave x={5} y={49} w={l * 1116 - 16} h={20 + gain[i] * 70} n={Math.floor((l * 1116) / 4.5)} bw={2} c={t.c} env={(k) => (i < 2 ? (0.15 + Math.abs(Math.sin(k / 7 + s * 20)) * 0.6) * (0.4 + rnd(k + i * 99) * 0.6) : 0.3 + rnd(k + i) * 0.4)} />
              </B>
            ))}
          </div>
        );
      })}
      <Scrub x={300} y={130} w={1116} h={36} onChange={pl.seek} />
      <B x={300 + pl.p * 1116} y={130} w={2} h={562} bg="#fff" style={{ pointerEvents: "none" }} />
      <div className="absolute inset-x-6 bottom-6 flex h-40 items-center justify-center gap-8 rounded-2xl bg-[#1d1a26]">
        <div className="absolute left-8 text-5xl font-semibold tabular-nums">{fmt(pl.t, true)}</div>
        <SkipBack className="hit" onClick={() => pl.setT(Math.max(0, pl.t - 30))} />
        <button onClick={pl.toggle} className="grid h-20 w-20 place-items-center rounded-full bg-[#ff8a5b] text-black">{pl.on ? <Pause size={30} fill="#000" /> : <Play size={30} fill="#000" />}</button>
        <SkipForward className="hit" onClick={() => pl.setT(Math.min(2279, pl.t + 30))} /><Scissors />
        <div dir="ltr" className="absolute right-8 space-y-2">
          {["L", "R"].map((c, k) => <div key={c} className="flex items-center gap-2 text-xs">{c}<div className="flex gap-1">{Array.from({ length: 24 }, (_, i) => <i key={i} className="h-4 w-1.5 rounded-sm" style={{ background: i < (pl.on ? 12 + rnd(Math.floor(pl.t * 10) + k) * 9 : 3) ? (i > 19 ? "#ef4444" : i > 15 ? "#facc15" : "#4ade80") : "#ffffff18" }} />)}</div></div>)}
        </div>
      </div>
    </Canvas>
  );
}
