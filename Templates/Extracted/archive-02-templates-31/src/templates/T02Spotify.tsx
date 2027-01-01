import { Heart, Repeat, Share, Shuffle, SkipBack, SkipForward, Pause, Play } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

const Spot = ({ x, y }: { x: number; y: number }) => (
  <svg style={{ position: "absolute", left: x, top: y }} width="28" height="28" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="12" fill="#c9a29b" />
    <g stroke="#7d160c" strokeLinecap="round" fill="none"><path d="M5.5 9q7-2 13 1.500" strokeWidth="2.1" /><path d="M6.500 12.800q5.500-1.500 10.500 1.300" strokeWidth="1.700" /><path d="M7.500 16.200q4.500-1 8.500 1" strokeWidth="1.400" /></g>
  </svg>
);

export default function SpotifyWidget() {
  const pl = usePlayer(201, 309, true);
  const [like, setLike] = useState(true);
  const [shuf, setShuf] = useState(false);
  const [rep, setRep] = useState(false);
  const glass = { background: "#ffffff10", boxShadow: "inset 0 0 0 1px #ffffff14", backdropFilter: "blur(8px)" };
  return (
    <Canvas w={1200} h={1200} bg="radial-gradient(circle at 50% 50%, #3a110b 0%, #1d0906 42%, #070201 85%)">
      <B x={394} y={304} w={412} h={180} r={76} bg="#2c0e09" style={{ boxShadow: "inset 0 1px 0 #ffffff14" }} />
      <Spot x={427} y={326} />
      <div style={{ position: "absolute", left: 427, top: 326, width: 28, height: 28, background: "#2c0e09b0" }} />
      <T x={463} y={341} s={14} c="#6b4a45">FAVOURITE SONGS</T>
      <T x={773} y={341} s={12} c="#4f3430" al="r" ff="'Doto', monospace" wt={700} ls={1}>PLAY NOW</T>
      <div style={{ position: "absolute", left: 333, top: 362, width: 534, height: 535, borderRadius: 96, overflow: "hidden", boxShadow: "inset 0 0 0 1px #fff2, 0 30px 80px #000a", isolation: "isolate" }}>
        <img src={a("t02/art")} alt="" style={{ position: "absolute", width: "190%", height: "150%", left: "-78%", top: "-28%", filter: "blur(16px) saturate(1.15)", objectFit: "cover", maxWidth: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #8c130055 0%, #7a0d0022 35%, #2a0b0444 65%, #2a0d06cc 100%)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: 96, boxShadow: "inset 0 0 0 1px #ffffff2a, inset 0 2px 3px #ffffff22" }} />
      </div>
      <Spot x={380} y={395} />
      <T x={423} y={410} s={17.5} c="#e9c9c4">FAVOURITE SONGS</T>
      <T x={822} y={409} s={15} c="#e9c9c4" al="r" ff="'Doto', monospace" wt={600} ls={2}>PLAY NOW</T>
      <Im src={a("t02/art")} x={350} y={437} w={215} h={215} r="50%" style={{ boxShadow: "0 8px 30px #0005" }} className={pl.on ? "spin-slow" : ""} />
      <Ic n={SkipBack} x={613} y={544} s={32} c="#fff" sw={1.3} onClick={() => pl.setT(0)} />
      <B x={664} y={501} w={86} h={86} r={43} bg="#ffffff33" onClick={pl.toggle} style={{ backdropFilter: "blur(10px)", boxShadow: "inset 0 0 0 1px #fff2" }} />
      <Ic n={pl.on ? Pause : Play} x={707} y={544} s={32} c="#fff" fill="#fff" sw={1} style={{ pointerEvents: "none" }} />
      <Ic n={SkipForward} x={800} y={544} s={32} c="#fff" sw={1.3} onClick={() => pl.setT(0)} />
      <B x={350} y={666} w={499} h={106} r={50} style={glass} />
      <T x={379} y={706} s={32} c="#fff" ff="'Doto', monospace" wt={900} ls={0.5}>BORDERLINE</T>
      <T x={379} y={744} s={21} c="#a98d86">Tame Impala</T>
      <Ic n={Share} x={743} y={720} s={30} c="#fff" sw={1.4} />
      <Ic n={Heart} x={804} y={720} s={29} c="#fff" fill={like ? "#fff" : "none"} onClick={() => setLike(!like)} />
      <B x={350} y={787} w={499} h={78} r={39} style={glass} />
      <Ic n={Shuffle} x={395} y={826} s={32} c={shuf ? "#1ed760" : "#fff"} sw={1.3} onClick={() => setShuf(!shuf)} />
      <T x={441} y={827} s={14} c="#a98d86">{fmt(pl.t, true)}</T>
      <Slider x={491} y={826} w={213} v={pl.p} onChange={pl.seek} th={2} track="#ffffff33" />
      <T x={759} y={827} s={14} c="#a98d86" al="r">-{fmt(309 - pl.t, true)}</T>
      <Ic n={Repeat} x={805} y={826} s={32} c={rep ? "#1ed760" : "#fff"} sw={1.3} onClick={() => setRep(!rep)} />
    </Canvas>
  );
}
