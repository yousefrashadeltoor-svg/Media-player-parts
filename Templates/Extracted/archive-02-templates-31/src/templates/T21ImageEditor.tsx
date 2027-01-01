import { Download, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, rnd } from "../kit";

const init = { Brightness: 0.5, Contrast: 0.5, Highlights: 0.5, Shadows: 0.5, Temperature: 0.5, Saturation: 0.5, Vibrance: 0.5, Grain: 0, Vignette: 0, Sharpness: 0 };
type K = keyof typeof init;

export default function ImageEditor() {
  const [v, setV] = useState(init);
  const [look, setLook] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [saved, setSaved] = useState(false);
  const d = (k: K) => v[k] - 0.5;
  const filter = `brightness(${1 + d("Brightness") * 0.7 + d("Highlights") * 0.25 + d("Shadows") * 0.2}) contrast(${1 + d("Contrast") * 0.9 - d("Shadows") * 0.2 + v.Sharpness * 0.15}) saturate(${1 + d("Saturation") * 1.6 + d("Vibrance") * 0.8}) ${["", "sepia(.25) contrast(1.08)", "contrast(.85) brightness(1.08) saturate(.8)", "sepia(.35) saturate(1.2)"][look]}`;
  const panel = { background: "#f0f0f0", boxShadow: "inset 0 0 0 1px #fff, 0 10px 24px #0000000a" };
  const slider = (k: K, y: number, centered: boolean) => (
    <div key={k}>
      <T x={1212} y={y} s={11.500} wt={600}>{k}</T>
      <T x={1453} y={y} s={11} al="r" ff="'JetBrains Mono', monospace">{Math.round((v[k] - (centered ? 0.5 : 0)) * (centered ? 200 : 100))}</T>
      <Slider x={1212} y={y + 15} w={241} v={v[k]} onChange={(n) => setV((s) => ({ ...s, [k]: n }))} th={3.500} track="#e4e4e4" fill="#e4e4e4" knob={16} knobStyle={{ boxShadow: "0 3px 8px #0002" }} />
    </div>
  );
  return (
    <Canvas w={1568} h={1176} bg="#0b0b0c" style={{ color: "#1c1c1c" }}>
      <svg style={{ position: "absolute", inset: 0 }} width="1568" height="1176" fill="#161618"><path d="M0 0H640Q690 130 640 220Q300 720 0 640Z" /><path d="M1000 0H1568V900Q1200 650 940 90Z" opacity=".8" /><path d="M520 1080Q600 900 900 1176H475Z" /><path d="M1100 1050Q1300 900 1568 1100V1176H1200Z" /></svg>
      <B x={79} y={86} w={1411} h={1004} r={32} bg="#ebebeb" />
      <div style={{ position: "absolute", left: 418, top: 314, width: 442, height: 541, borderRadius: 40, overflow: "hidden", transform: `scale(${zoom / 100})`, transition: "transform .25s" }}>
        <img src={a("t21/eye")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter }} />
        <div style={{ position: "absolute", inset: 0, background: d("Temperature") > 0 ? "#ff8a00" : "#0077ff", opacity: Math.abs(d("Temperature")) * 0.5, mixBlendMode: "soft-light" }} />
        <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 ${v.Vignette * 180}px ${v.Vignette * 60}px #000c` }} />
        <svg style={{ position: "absolute", inset: 0, opacity: v.Grain * 0.6, mixBlendMode: "overlay" }} width="442" height="541"><filter id="gr"><feTurbulence baseFrequency=".8" numOctaves="3" /></filter><rect width="442" height="541" filter="url(#gr)" /></svg>
      </div>
      <B x={1361} y={96} w={105} h={40} r={20} bg={saved ? "#1f8a4c" : "#262425"} onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1600); }} style={{ boxShadow: "0 6px 14px #0002" }} />
      <T x={1413} y={117} s={12.500} wt={600} c="#fff" al="c" style={{ pointerEvents: "none" }}>{saved ? "Saved ✓" : "Save image"}</T>

      <B x={1196} y={165} w={274} h={80} r={20} style={panel} />
      <T x={1212} y={186} s={11.500} wt={600}>Looks</T>
      <B x={[1212, 1288, 1345, 1403][look]} y={203} w={[69, 49, 51, 55][look]} h={27} r={14} bg="#262425" style={{ transition: "all .25s" }} />
      {["Original", "Film", "Fade", "Warm"].map((l, i) => <T key={l} x={[1246, 1312, 1370, 1430][i]} y={217} s={11.500} wt={500} al="c" c={look === i ? "#fff" : "#666"} onClick={() => setLook(i)}>{l}</T>)}

      <B x={1196} y={257} w={274} h={297} r={20} style={panel} />
      <T x={1212} y={278} s={11.500} wt={600}>Light</T><T x={1453} y={278} s={9} c="#999" al="r">RGB</T>
      <B x={1212} y={295} w={241} h={51} r={8} bg="#e9e9e9" style={{ boxShadow: "inset 0 2px 5px #0001" }} />
      <svg style={{ position: "absolute", left: 1212, top: 295 }} width="241" height="51" viewBox="0 0 241 51">
        {["#6a80ff", "#50c878", "#ff7060"].map((c, k) => <path key={c} d={`M4 51 ${Array.from({ length: 60 }, (_, i) => `L${4 + i * 4} ${51 - (i < 12 ? rnd(i * 3 + k) * 44 * (i % 3 === k ? 1 : 0.15) * (0.5 + v.Brightness) : 1 + rnd(i + k * 7) * 4 + (i > 54 ? 4 : 0))}`).join(" ")} L237 51`} fill={c} fillOpacity=".18" stroke={c} strokeOpacity=".4" strokeWidth=".7" />)}
      </svg>
      <T x={1212} y={367} s={9} c="#aaa" ls={0.8}>EXPOSURE</T>
      {(["Brightness", "Contrast", "Highlights", "Shadows"] as K[]).map((k, i) => slider(k, 395 + i * 40.200, true))}
      <B x={1196} y={566} w={274} h={168} r={20} style={panel} />
      <T x={1212} y={587} s={11.500} wt={600}>Color</T>
      {(["Temperature", "Saturation", "Vibrance"] as K[]).map((k, i) => slider(k, 618 + i * 39.300, true))}
      <B x={1196} y={746} w={274} h={207} r={20} style={panel} />
      <T x={1212} y={767} s={11.500} wt={600}>Effects</T>
      {(["Grain", "Vignette", "Sharpness"] as K[]).map((k, i) => slider(k, 798 + i * 39.300, false))}
      <T x={1333} y={928} s={12} c="#777" al="c" onClick={() => { setV(init); setLook(0); }}>Reset all adjustments</T>

      <B x={571} y={1019} w={137} h={47} r={24} bg="#fafafa" style={{ boxShadow: "0 8px 20px #0000000f" }} />
      {[[596, ZoomOut, -10], [682, ZoomIn, 10]].map(([x, I, s], i) => (<div key={i}><B x={(x as number) - 17} y={1026} w={34} h={34} r={17} bg="#efefef" onClick={() => setZoom((z) => Math.min(150, Math.max(50, z + (s as number))))} /><Ic n={I as typeof Download} x={x as number} y={1043} s={13} c="#666" style={{ pointerEvents: "none" }} /></div>))}
      <T x={639} y={1043} s={11} al="c" c="#777" ff="'JetBrains Mono', monospace">{zoom}%</T>
      <Im src={a("t21/eye")} w={0} h={0} />
    </Canvas>
  );
}
