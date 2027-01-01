import { FastForward, Pause, Play, Rewind } from "lucide-react";
import { useState } from "react";
import { a, B, Ic, Im } from "../kit";
import BlueShell from "./BlueShell";

export default function BlueNowPlaying() {
  const [on, setOn] = useState(true);
  const [rot, setRot] = useState(0);
  return (
    <BlueShell
      header={[308, 584, 72]}
      under={
        <div style={{ position: "absolute", left: 216, top: 99, width: 877, height: 701, overflow: "hidden", borderRadius: "0 42px 42px 0" }}>
          <img src={a("t20/statue")} alt="" style={{ position: "absolute", left: -20, top: 80, width: 800, height: 800, maxWidth: "none", opacity: 0.2, filter: "blur(3px)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#353a7a88,#10134a99)" }} />
        </div>
      }
    >
      <Im src={a("t20/statue")} x={440} y={290} w={320} h={320} r="50%" style={{ transform: `rotate(${rot}deg)`, transition: "transform .6s" }} />
      <svg className={on ? "spin-slow" : ""} style={{ position: "absolute", left: 420, top: 248, transformOrigin: "50% 50%" }} width="390" height="390" viewBox="420 248 390 390" fill="none">
        <ellipse cx="601" cy="447" rx="168" ry="166" stroke="#d4d8f4" strokeWidth="2.500" />
        <ellipse cx="609" cy="440" rx="188" ry="185" stroke="#c8ccf055" strokeWidth="1.800" />
        <ellipse cx="596" cy="452" rx="164" ry="170" stroke="#c8ccf088" strokeWidth="1.800" />
      </svg>
      <B x={556} y={406} w={88} h={88} r={44} onClick={() => setOn(!on)} />
      <Ic n={on ? Pause : Play} x={600} y={450} s={62} c="#b9c6ff" fill="#c9d3ff" sw={1} style={{ pointerEvents: "none" }} />
      <Ic n={Rewind} x={330} y={450} s={46} c="#b9c2f2" fill="#b9c2f2" sw={1} onClick={() => setRot(rot - 45)} />
      <Ic n={FastForward} x={869} y={450} s={46} c="#b9c2f2" fill="#b9c2f2" sw={1} onClick={() => setRot(rot + 45)} />
    </BlueShell>
  );
}
