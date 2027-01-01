import * as L from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt, rnd } from "../kit";

export const glass: CSSProperties = { background: "linear-gradient(135deg,#ffffff1c,#ffffff0c)", boxShadow: "inset 0 1px 1px #ffffff45, inset 0 0 0 1px #ffffff18, 0 10px 24px #10104030", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" };

/** الهيكل المشترك للمشغل الزجاجي الأزرق */
export default function BlueShell({ children, header, under }: { children?: ReactNode; under?: ReactNode; header: [number, number, number] }) {
  const pl = usePlayer(94, 202, true);
  const [night, setNight] = useState(true);
  const [nav, setNav] = useState(0);
  const [vol, setVol] = useState(0.18);
  const [mute, setMute] = useState(false);
  const [hx, hw, off] = header;
  return (
    <Canvas w={1200} h={900} font="Rubik, sans-serif" bg="linear-gradient(135deg,#737bd0 0%,#565cb0 55%,#4a4f9e)" style={{ color: "#fff" }}>
      <div style={{ position: "absolute", left: 108, top: 99, width: 985, height: 701, borderRadius: "42px", overflow: "hidden", background: night ? "linear-gradient(135deg,#474c92,#323770 40%,#222657)" : "linear-gradient(135deg,#8a90d8,#6a70bc)", boxShadow: "0 30px 70px #14144066", transition: "background .5s" }} />
      {under}
      <div style={{ position: "absolute", inset: 0, filter: "blur(5px)", opacity: 0.55, pointerEvents: "none" }}>
        {off ? (
          <><Ic n={L.House} x={1150} y={55} s={110} c="#aab4f0" fill="#aab4f0" style={{ rotate: "18deg" }} /><Ic n={L.Library} x={92} y={715} s={62} c="#c4ccf8" style={{ rotate: "-16deg" }} /></>
        ) : (
          <><Ic n={L.Heart} x={1145} y={205} s={120} c="#aab4f0" fill="#aab4f0" style={{ rotate: "14deg" }} /><Ic n={L.FastForward} x={1150} y={855} s={96} c="#aab4f0" fill="#aab4f0" style={{ rotate: "12deg" }} /><B x={62} y={718} w={80} h={80} r={40} bg="#aab4f0" /></>
        )}
      </div>
      <B x={108} y={99} w={108} h={701} r="42px 0 0 42px" bg="#ffffff14" />
      <Im src={a("t18/me")} x={130} y={119} w={62} h={62} r={31} />
      <T x={161} y={207} s={13.500} wt={600} al="c">C.Ilya</T>
      <B x={126} y={242} w={70} h={395} r={35} style={{ ...glass, border: "1px solid #ffffff66", boxSizing: "border-box" }} />
      <B x={128} y={263 + nav * 53.500} w={66} h={34} bg="linear-gradient(90deg,#ffffff30,#ffffff08)" style={{ borderLeft: "3px solid #ffd98a", transition: "top .3s" }} />
      {[L.House, L.Library, L.Star, L.Bell, L.ShoppingCart, L.Music2, L.Hexagon].map((I, i) => <Ic key={i} n={I} x={161} y={279 + i * 53.500} s={24} c="#b9c2f2" fill={i < 5 ? "#b9c2f2" : "none"} sw={1.700} onClick={() => setNav(i)} />)}

      {children}

      <B x={hx} y={99} w={hw} h={79} r="0 0 24px 24px" style={glass} />
      <Ic n={L.ChevronLeft} x={265 + off} y={138} s={20} onClick={() => {}} /><Ic n={L.ChevronRight} x={307 + off} y={138} s={20} onClick={() => {}} />
      <B x={335 + off} y={122} w={254} h={32} r={12} bg="#ffffff1f" style={{ boxShadow: "inset 0 1px 1px #ffffff33, 0 0 0 1px #ffffff14" }} />
      <Ic n={L.Search} x={354 + off} y={138} s={13} c="#dde" />
      <input placeholder="Search" style={{ position: "absolute", left: 366 + off, top: 126, width: 210, height: 24, background: "transparent", border: 0, outline: 0, color: "#fff", fontSize: 11 }} />
      <B x={613 + off} y={123} w={70} h={32} r={16} bg="#2a2e6488" onClick={() => setNight(!night)} style={{ boxShadow: "inset 0 1px 4px #0005" }} />
      <B x={(night ? 615 : 651) + off} y={124} w={30} h={30} r={15} bg="#8790cc" style={{ transition: "left .3s", pointerEvents: "none" }} />
      <Ic n={L.Moon} x={630 + off} y={139} s={16} fill="#dfe4ff" c="#dfe4ff" style={{ pointerEvents: "none" }} /><Ic n={L.Sun} x={666 + off} y={139} s={15} c="#dfe4ff" style={{ pointerEvents: "none" }} />
      {[1, 3, 4, 6, 5, 3].map((n, i) => Array.from({ length: n }, (_, k) => <B key={`${i}-${k}`} x={726 + off + i * 10.500} y={149 - k * 7} w={8} h={5.500} r={1.500} bg={pl.on && k > n * 0.5 ? "#c8d0ff" : "#aab3ea"} className={pl.on ? "eq" : ""} style={{ animationDelay: `${-i * 0.17}s` }} />))}

      <B x={108} y={713} w={985} h={87} r="24px 24px 42px 42px" style={glass} />
      <Ic n={mute ? L.VolumeX : L.Volume2} x={212} y={763} s={24} c="#c4ccf8" fill="#c4ccf8" onClick={() => setMute(!mute)} />
      <Slider x={238} y={763} w={87} v={mute ? 0 : vol} onChange={setVol} th={3} track="#8890c866" fill="#c4ccf8" knob={17} knobStyle={{ background: "#c4ccf8" }} />
      <Ic n={L.Rewind} x={368} y={763} s={21} c="#c4ccf8" fill="#c4ccf8" onClick={() => pl.setT(Math.max(0, pl.t - 10))} />
      <B x={391} y={745} w={36} h={36} r={18} bg="#8b93d0" onClick={pl.toggle} style={{ boxShadow: "inset 0 1px 2px #fff8, 0 4px 10px #0004" }} />
      <Ic n={pl.on ? L.Pause : L.Play} x={409} y={763} s={17} fill="#dfe4ff" c="#dfe4ff" style={{ pointerEvents: "none" }} />
      <Ic n={L.FastForward} x={450} y={763} s={21} c="#c4ccf8" fill="#c4ccf8" onClick={() => pl.setT(Math.min(201, pl.t + 10))} />
      <T x={642} y={740} s={11} al="c"><b style={{ fontWeight: 500 }}>Ric Flair Drip</b> <span style={{ color: "#aab" }}>- Offset, Metro Boomin</span></T>
      {Array.from({ length: 33 }, (_, i) => {
        const h = i === 0 || i === 6 || i === 13 ? 7 : 11 + rnd(i) * 12;
        const past = i / 33 <= pl.p;
        return <B key={i} x={485 + i * 9.700} y={762 - h / 2} w={6.500} h={h} r={3} bg={i === Math.floor(pl.p * 33) ? "#ffd98a" : past ? "#a9b2ec" : "#141746"} />;
      })}
      <Slider x={485} y={763} w={318} v={pl.p} onChange={pl.seek} th={22} track="transparent" fill="transparent" />
      <T x={818} y={763} s={11}><b style={{ fontWeight: 600 }}>{fmt(pl.t)}</b><span style={{ color: "#bbc" }}>/ 3:22</span></T>
      <Ic n={L.PictureInPicture2} x={901} y={763} s={23} c="#c4ccf8" /><Ic n={L.Scan} x={946} y={763} s={24} c="#c4ccf8" /><Ic n={L.FileDown} x={991} y={763} s={22} c="#c4ccf8" />
    </Canvas>
  );
}
