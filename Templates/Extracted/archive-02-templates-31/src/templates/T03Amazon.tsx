import { Captions, Maximize2, Pause, Play, Settings, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

export default function AmazonPlayer() {
  const pl = usePlayer(49, 116);
  const [mute, setMute] = useState(false);
  const [cc, setCc] = useState(false);
  const [speed, setSpeed] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <Canvas w={1200} h={853} bg="#dfe3dc">
      <Im src={a("t03/forest")} x={-100} y={-90} w={1400} h={1030} style={{ opacity: 0.85 }} />
      <B x={0} y={0} w={1200} h={853} bg="linear-gradient(180deg,#e8ecee99,#e6e9e266)" />
      <div style={{ position: "absolute", left: 100, top: 156, width: 1000, height: 541, borderRadius: 6, overflow: "hidden", boxShadow: "0 10px 40px #0005" }}>
        <img src={a("t03/forest")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom ? 1.12 : pl.on ? 1.06 : 1})`, transition: "transform 6s linear" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#0003 0%,#0000 20%,#0000 80%,#0006 100%)" }} />
      </div>
      <T x={1072} y={198} s={27} wt={600} c="#fff" al="r" ls={-0.3}>Amazon Rainforest</T>
      <T x={1072} y={238} s={16} c="#fff" al="r">By Fudail Zafar</T>
      {cc && <T x={600} y={610} s={17} c="#fff" al="c" style={{ background: "#000a", padding: "0 14px", borderRadius: 6 }}>The river winds quietly through the canopy.</T>}
      <Ic n={pl.on ? Pause : Play} x={141} y={656} s={25} c="#fff" fill="#fff" onClick={pl.toggle} />
      <T x={168} y={657} s={16.5} c="#fff">{fmt(pl.t, true)} / 01:56</T>
      <Slider x={302} y={657} w={612} v={pl.p} onChange={pl.seek} th={4} track="#ffffff88" />
      <Ic n={mute ? VolumeX : Volume2} x={942} y={657} s={23} c="#fff" fill="#fff" onClick={() => setMute(!mute)} />
      <Ic n={Captions} x={983} y={657} s={23} c={cc ? "#ffd84d" : "#fff"} onClick={() => setCc(!cc)} />
      <Ic n={Settings} x={1023} y={657} s={22} c="#fff" onClick={() => setSpeed(speed === null ? 1 : null)} />
      <Ic n={Maximize2} x={1061} y={657} s={19} c="#fff" onClick={() => setZoom(!zoom)} />
      {speed !== null && (
        <B x={940} y={486} w={130} h={150} r={12} bg="#000c">
          {[0.5, 1, 1.5, 2].map((s, i) => (
            <T key={s} x={20} y={24 + i * 34} c={speed === s ? "#ffd84d" : "#fff"} onClick={() => setSpeed(s)}>{s}× speed</T>
          ))}
        </B>
      )}
    </Canvas>
  );
}
