import { Forward, Search, Star } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Scrub, T, rnd, usePlayer } from "../kit";

const MONO = "'IBM Plex Mono', monospace";

export default function VivaRecorder() {
  const pl = usePlayer(30, 66, true);
  const [rec, setRec] = useState(true);
  const [tab, setTab] = useState(0);
  const [star, setStar] = useState(false);
  const level = pl.on ? 0.55 + Math.sin(pl.t * 7) * 0.08 + rnd(Math.floor(pl.t * 8)) * 0.1 : 0.55;
  const head = 120 + Math.min(pl.t, 66) * 15.27;
  const panel = { boxShadow: "0 0 0 1px #ffffff0d, inset 0 0 0 1px #000" };
  return (
    <Canvas w={1200} h={1500} bg="#353535" font={MONO}>
      <B x={74} y={355} w={1053} h={789} r={46} bg="#131313" style={{ boxShadow: "0 0 0 1.5px #222, 0 24px 50px #0005" }} />
      <B x={106} y={388} w={989} h={374} r={24} bg="#0b0b0b" style={panel} />
      <B x={108} y={390} w={474} h={370} r={22} bg="#141414" />
      <Im src={a("t06/cover")} x={118} y={400} w={456} h={350} r={14} onClick={pl.toggle} />
      <B x={613} y={423} w={75} h={36} r={8} bg="#161616" onClick={() => setRec(!rec)} />
      <B x={624} y={435} w={12} h={12} r={6} bg={rec ? "#ff2f1f" : "#555"} className={rec && pl.on ? "blink" : ""} style={{ pointerEvents: "none" }} />
      <T x={643} y={441} s={18} c={rec ? "#ff2f1f" : "#666"} onClick={() => setRec(!rec)}>REC</T>
      <T x={612} y={508} s={30} wt={600} c="#fff" ls={0.2}>VIVA LA VIDA</T>
      <T x={612} y={559} s={26} c="#444">SZA</T>
      <T x={613} y={678} s={22} c="#eee">L</T>
      <B x={642} y={663} w={228} h={30} bg="#1b1b1b" />
      {Array.from({ length: Math.floor((level * 228) / 6) }, (_, i) => <B key={i} x={642 + i * 6} y={663} w={3.5} h={30} bg="#4d4d4d" />)}
      <B x={642 + level * 228} y={663} w={3} h={30} bg="#fff" />
      <T x={886} y={678} s={22} c="#eee">R</T>
      <T x={1066} y={678} s={21} c="#eee" al="r">-7DB</T>
      <T x={613} y={722} s={15} c="#555">-60</T><T x={657} y={722} s={15} c="#555">╹╹</T><T x={689} y={722} s={15} c="#555">12</T><T x={723} y={722} s={15} c="#555">╹</T><T x={746} y={722} s={15} c="#555">0</T>

      <B x={104} y={833} w={994} h={1} bg="#222" />
      {Array.from({ length: Math.max(0, Math.floor((head - 122) / 3.05)) }, (_, i) => {
        const h = i % 2 ? 26 + rnd(i) * 26 : 36 + rnd(i + 3) * 40;
        return <B key={i} x={121 + i * 3.05} y={833 - h / 2} w={1.4} h={h} bg="#e8e8e8" />;
      })}
      <Scrub x={118} y={790} w={1008} h={145} onChange={(v) => pl.setT(v * 66)} />
      <B x={head - 0.7} y={775} w={1.6} h={130} bg="#ff2f1f" style={{ pointerEvents: "none" }} />
      <B x={head - 8} y={766} w={0} h={0} style={{ borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: "13px solid #ff2f1f" }} />
      <div style={{ position: "absolute", left: 0, top: 900, width: 1126, height: 42, overflow: "hidden", pointerEvents: "none" }}>
        {["00.00", "00.10", "00.20", "00.30", "00.40", "00.50", "00.60", "00.70"].map((t, i) => {
          const on = i * 10 <= pl.t + 0.5;
          const x = i === 7 ? 1110 : 120 + i * 141.4;
          return (
            <div key={t}>
              <T x={x} y={21} s={19} c={on ? "#fff" : "#444"}>{t}</T>
              {i < 6 + (i === 6 ? 1 : 0) && [0, 1, 2, 3, 4].map((k) => <B key={k} x={x + 75 + k * 9} y={k === 2 ? 13 : 17} w={2} h={k === 2 ? 14 : 6} bg={on ? "#777" : "#333"} />)}
            </div>
          );
        })}
      </div>

      <B x={104} y={956} w={993} h={60} r={10} bg="#191919" style={{ boxShadow: "0 0 0 1px #ffffff10" }} />
      <B x={108} y={961} w={225} h={50} r={10} bg="#0c0c0c" />
      <Ic n={Search} x={139} y={986} s={24} c="#555" />
      <T x={163} y={987} s={18} c="#444">SEARCH</T>
      <B x={981} y={961} w={50} h={50} r={10} bg="#0d0d0d" onClick={() => setStar(!star)} />
      <Ic n={Star} x={1006} y={986} s={30} c={star ? "#ffcc33" : "#3c3c3c"} fill={star ? "#ffcc33" : "#3c3c3c"} style={{ pointerEvents: "none" }} />
      <B x={1042} y={961} w={50} h={50} r={10} bg="#0d0d0d" onClick={() => {}} />
      <Ic n={Forward} x={1067} y={986} s={34} c="#3c3c3c" fill="#3c3c3c" style={{ pointerEvents: "none" }} />

      <B x={104} y={1033} w={993} h={81} r={16} bg="#0a0a0a" style={{ boxShadow: "0 0 0 1px #ffffff10" }} />
      <B x={109} y={1039} w={322} h={69} r={12} bg="#151515" style={{ transform: `translateX(${tab * 329}px)`, transition: "transform .3s", boxShadow: "0 0 0 1px #ffffff0c" }} />
      {["MUSIC", "CAMERA", "OPTIONS"].map((t, i) => <T key={t} x={270 + i * 328.5} y={1074} s={26} al="c" c={tab === i ? "#fff" : "#3d3d3d"} onClick={() => setTab(i)}>{t}</T>)}
    </Canvas>
  );
}
