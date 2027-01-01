import { Check, Plus, Repeat, Shuffle } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

export default function FarAway() {
  const pl = usePlayer(36, 230, true);
  const [rep, setRep] = useState(true);
  const [shuf, setShuf] = useState(false);
  const [ok, setOk] = useState(true);
  const skip = (x: number, dir: 1 | -1) => (
    <svg className="hit" onClick={() => pl.setT(dir < 0 ? 0 : Math.min(229, pl.t + 15))} style={{ position: "absolute", left: x, top: 772, transform: dir > 0 ? "scaleX(-1)" : undefined }} width="52" height="48" viewBox="0 0 52 48" fill="#fff">
      <rect x="1" y="1" width="6" height="46" rx="3" /><path d="M10 24q0-4 6-9l18-13q17-4 17 6v32q0 10-17 6L16 33q-6-5-6-9z" />
    </svg>
  );
  return (
    <Canvas w={1568} h={1192} font="Urbanist, sans-serif" style={{ color: "#fff" }}>
      <Im src={a("t16/forest")} w={1568} h={1192} />
      <div style={{ position: "absolute", left: 354, top: 303, width: 860, height: 584, borderRadius: 56, background: "linear-gradient(180deg,#ffffff55,#8a9aa033 35%,#3a404066 75%,#2a302a99)", backdropFilter: "blur(34px) saturate(.9)", WebkitBackdropFilter: "blur(34px) saturate(.9)", boxShadow: "inset 0 2px 1px #fff, inset 2px 0 3px #bfefff88, inset -2px 0 3px #bfefff88, inset 0 -3px 6px #9fffc044, 0 20px 50px #0004" }} />
      <Im src={a("t16/cover")} x={404} y={354} w={181} h={181} r={30} style={{ boxShadow: "inset 0 0 0 2px #fff, 0 8px 24px #0003" }} />
      <T x={624} y={415} s={61} wt={600} ls={-0.5}>Far away</T>
      <T x={625} y={491} s={37} wt={500}>DenMine</T>
      <B x={1107} y={363} w={57} h={57} r={29} bg={ok ? "#7cfc00" : "#ffffff30"} onClick={() => setOk(!ok)} style={{ boxShadow: ok ? "0 0 18px #7cfc0077" : "none", transition: "background .3s" }} />
      <Ic n={ok ? Check : Plus} x={1135} y={392} s={38} c={ok ? "#8a9a90" : "#fff"} sw={2.600} style={{ pointerEvents: "none" }} />
      <T x={403} y={619} s={38} wt={600}>{fmt(pl.t)}</T>
      <T x={1163} y={619} s={38} wt={600} al="r">-{fmt(230 - pl.t)}</T>
      <Slider x={403} y={682} w={761} v={Math.max(0.17 * (pl.t / 36 > 1 ? 1 : pl.t / 36), pl.p)} onChange={pl.seek} th={13} track="#ffffff40" knob={38} />
      <Ic n={Repeat} x={442} y={796} s={68} c={rep ? "#7cfc00" : "#fff"} sw={1.700} onClick={() => setRep(!rep)} />
      {rep && <B x={436} y={842} w={10} h={10} r={5} bg="#7cfc00" />}
      {skip(583, -1)}
      {pl.on ? (
        <><B x={767} y={768} w={11} h={58} r={6} bg="#fff" onClick={pl.toggle} /><B x={789} y={768} w={11} h={58} r={6} bg="#fff" onClick={pl.toggle} /></>
      ) : (
        <svg className="hit" onClick={pl.toggle} style={{ position: "absolute", left: 758, top: 768 }} width="54" height="58"><path d="M6 8q0-10 9-5l34 21q7 5 0 10L15 55q-9 5-9-5z" fill="#fff" /></svg>
      )}
      {skip(933, 1)}
      <Ic n={Shuffle} x={1127} y={796} s={60} sw={2} c={shuf ? "#7cfc00" : "#fff"} onClick={() => setShuf(!shuf)} />
    </Canvas>
  );
}
