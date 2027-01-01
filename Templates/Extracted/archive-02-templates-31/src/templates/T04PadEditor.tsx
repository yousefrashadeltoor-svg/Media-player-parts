import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Scrub, T, usePlayer } from "../kit";

const G = "#1b1b1c";

export default function PadVideoEditor() {
  const pl = usePlayer(3.5, 11);
  const [clip, setClip] = useState(1);
  const [tool, setTool] = useState(0);
  const [media, setMedia] = useState(-1);
  const [hide, setHide] = useState(false);
  const [mute, setMute] = useState(false);
  const head = 324 + pl.t * 59.6;
  const thumbs: [number, number, number, string, typeof L.Music, string][] = [
    [192, 285, 0, "Behind the scenes", L.Video, "#3a2723"],
    [324, 285, 1, "Smooth criminal", L.Music, "#1f4257"],
    [192, 377, 2, "Twenty one pilots", L.Music, "#3b201e"],
    [324, 377, 3, "Intro", L.Video, "#35455a"],
  ];
  const track = (x: number, y: number, w: number, icon: typeof L.Music, label: string, c: string) => (
    <>
      <B x={x} y={y} w={w} h={31} r={15} bg={c} style={{ boxShadow: "inset 0 0 0 1px #fff1" }} />
      <Ic n={icon} x={x + 19} y={y + 16} s={15} c="#fff" />
      <T x={x + 35} y={y + 16} s={9.5} c="#ddd">{label}</T>
    </>
  );
  return (
    <Canvas w={1200} h={926} bg="radial-gradient(ellipse 260px 180px at 49% 4%, #6a3a2066, #0000 100%), radial-gradient(ellipse 260px 180px at 68% 6%, #1e4a4a55, #0000), #242424">
      <B x={220} y={790} w={760} h={60} r={40} bg="#000" style={{ filter: "blur(24px)" }} />
      <B x={154} y={130} w={886} h={665} r={38} bg="#0e0e0f" style={{ boxShadow: "0 0 0 2px #58585a, 0 0 0 5px #1b1b1c, 0 30px 60px #000a" }} />
      <T x={177} y={148} s={12} wt={600} c="#fff">9:41  Wed Sept 26</T>
      <Ic n={L.Wifi} x={985} y={148} s={14} c="#fff" sw={3} />
      <B x={997} y={143} w={19} h={10} r={3} bg="#fff" />
      <B x={175} y={171} w={844} h={39} r={20} bg={G} />
      <Ic n={L.ChevronLeft} x={203} y={191} s={18} c="#fff" />
      <T x={488} y={191} s={13} c="#eee">Behind the scenes</T>
      <Ic n={L.ChevronDown} x={612} y={191} s={14} c="#999" />
      <T x={631} y={191} s={11.5} c="#aaa">1080 · 25 FPS</T>
      <Ic n={L.Info} x={951} y={191} s={16} c="#fff" />
      <Ic n={L.FileUp} x={989} y={191} s={16} c="#fff" />

      <B x={175} y={226} w={286} h={267} r={18} bg={G} />
      <Ic n={L.Plus} x={200} y={256} s={17} c="#ddd" /><Ic n={L.ChevronDown} x={215} y={256} s={11} c="#ddd" />
      <T x={231} y={256} s={11.5} c="#ddd">Total 29, 13.7 GB</T>
      <Ic n={L.LayoutGrid} x={362} y={256} s={15} c="#ddd" /><Ic n={L.ChevronDown} x={377} y={256} s={11} c="#ddd" />
      <Ic n={L.SlidersHorizontal} x={405} y={256} s={15} c="#ddd" />
      <Ic n={L.Search} x={436} y={256} s={15} c="#ddd" />
      {thumbs.map(([x, y, i, l, I, c]) => (
        <div key={i}>
          <B x={x} y={y} w={121} h={81} r={10} bg={c} onClick={() => setMedia(i)} style={{ boxShadow: media === i ? "0 0 0 2px #4a9eff" : undefined }} />
          <Im src={a(`t04/th${i}`)} x={x} y={y} w={121} h={53} r="10px 10px 0 0" style={{ pointerEvents: "none" }} />
          <T x={x + 10} y={y + 68} s={8.5} c="#fff" style={{ pointerEvents: "none" }}>{l}</T>
          <Ic n={I} x={x + 104} y={y + 67} s={13} c="#fff" />
        </div>
      ))}
      <Im src={a("t04/th4")} x={192} y={469} w={121} h={24} r="10px 10px 0 0" />
      <Im src={a("t04/th5")} x={324} y={469} w={121} h={24} r="10px 10px 0 0" />

      <Im src={a("t04/preview")} x={479} y={227} w={539} h={266} r={18} style={{ filter: clip === 0 ? "hue-rotate(-20deg)" : undefined }} />
      <B x={479} y={430} w={539} h={63} r="0 0 18px 18px" bg="linear-gradient(#0000,#000a)" />
      <Ic n={pl.on ? L.Pause : L.Play} x={502} y={471} s={13} c="#fff" fill="#fff" onClick={pl.toggle} />
      <Ic n={L.RotateCcw} x={537} y={471} s={15} c="#fff" onClick={() => pl.setT(Math.max(0, pl.t - 2))} />
      <Ic n={L.RotateCw} x={571} y={471} s={15} c="#fff" onClick={() => pl.setT(Math.min(10.9, pl.t + 2))} />
      <T x={537} y={472} s={5} al="c" c="#fff">10</T><T x={571} y={472} s={5} al="c" c="#fff">10</T>
      <Ic n={mute ? L.VolumeX : L.Volume2} x={609} y={470} s={16} c="#fff" onClick={() => setMute(!mute)} />
      <Ic n={L.Settings} x={989} y={471} s={15} c="#fff" />

      <T x={175} y={523} s={11.5} c="#eee">Selected: 3.2s</T>
      <Ic n={L.SlidersHorizontal} x={297} y={522} s={14} c="#ddd" />
      {["00:00", "02:00", "04:00", "06:00", "08:00", "10:00"].map((t, i) => (
        <div key={t}>
          <T x={324 + i * 119.5} y={522} s={9.5} c="#bbb">{t}</T>
          {[0, 1, 2, 3].map((k) => <B key={k} x={369 + i * 119.5 + k * 18.5} y={521} w={2} h={2} r={2} bg="#aaa" />)}
        </div>
      ))}
      {[389, 815].map((x) => <B key={x} x={x - 2} y={537} w={5} h={5} bg="#999" style={{ transform: "rotate(45deg)" }} />)}

      <B x={175} y={551} w={128} h={192} r={14} bg={G} />
      <Ic n={L.Music} x={200} y={570} s={16} c="#fff" /><Ic n={L.Video} x={238} y={570} s={16} c="#fff" />
      <Ic n={L.LockOpen} x={200} y={604} s={15} c="#fff" /><Ic n={mute ? L.VolumeX : L.Volume2} x={239} y={604} s={15} c="#fff" onClick={() => setMute(!mute)} /><Ic n={hide ? L.EyeOff : L.Eye} x={276} y={604} s={16} c="#fff" onClick={() => setHide(!hide)} />
      <B x={191} y={626} w={95} h={1} bg="#333" />
      <Ic n={L.LockOpen} x={200} y={649} s={15} c="#fff" /><Ic n={L.Eye} x={276} y={649} s={16} c="#fff" />
      <Ic n={L.Lock} x={200} y={694} s={15} c="#fff" fill="#fff" /><Ic n={L.VolumeOff} x={238} y={694} s={15} c="#fff" /><Ic n={L.EyeOff} x={276} y={694} s={16} c="#fff" />

      <div style={{ opacity: hide ? 0.2 : 1 }}>
        <Im src={a("t04/f0")} x={320} y={557} w={131} h={61} r={10} onClick={() => setClip(0)} />
        <Im src={a("t04/f2")} x={627} y={557} w={247} h={61} r="4px 10px 10px 4px" onClick={() => setClip(2)} />
        <Im src={a("t04/f3")} x={877} y={557} w={159} h={61} r="10px 0 0 10px" onClick={() => setClip(3)} />
        <Im src={a("t04/f1")} x={467} y={555} w={142} h={63} r={8} onClick={() => setClip(1)} />
      </div>
      {(() => {
        const [x, w] = [[320, 131], [452, 172], [627, 247], [877, 159]][clip];
        return (
          <>
            <B x={x} y={551} w={w} h={73} r={12} style={{ border: "4px solid #6f747a", borderLeftWidth: 15, borderRightWidth: 15, boxSizing: "border-box", pointerEvents: "none", transition: "all .25s" }} />
            <Ic n={L.ChevronLeft} x={x + 8} y={588} s={11} c="#fff" sw={3} />
            <Ic n={L.ChevronRight} x={x + w - 8} y={588} s={11} c="#fff" sw={3} />
          </>
        );
      })()}
      {track(320, 634, 302, L.Contrast, "Cyberpunk Red", "linear-gradient(90deg,#261a19,#4a2422)")}
      {track(669, 634, 269, L.Contrast, "Cyberpunk Red", "linear-gradient(90deg,#261a19,#4a2422)")}
      {track(320, 678, 554, L.Music, "Smooth criminal", "linear-gradient(90deg,#1a2229,#1d3244)")}
      {track(881, 678, 156, L.Music, "Smooth criminal", "#1c2e3e")}
      <Scrub x={320} y={505} w={656} h={38} onChange={(v) => pl.setT(Math.min(10.9, v * 11))} />
      <B x={head} y={531} w={1.5} h={184} bg="#fff" style={{ pointerEvents: "none" }} />
      <B x={head - 3} y={528} w={7} h={7} r={7} bg="#fff" />
      <B x={390} y={724} w={545} h={26} r={13} bg="#2a1a4a" style={{ filter: "blur(9px)", opacity: 0.6 }} />

      <Ic n={L.Undo2} x={186} y={757} s={16} c="#fff" /><Ic n={L.Redo2} x={224} y={757} s={16} c="#fff" /><Ic n={L.Trash2} x={262} y={757} s={16} c="#fff" />
      <T x={291} y={757} s={11.5} c="#fff" onClick={() => { pl.setT(3.5); setClip(1); setTool(0); setHide(false); }}>Reset all</T>
      <B x={487 + [0, 38, 75, 113, 151, 189][tool]} y={741} w={31} h={31} r={16} bg="linear-gradient(#4a7fc0,#274a75)" style={{ transition: "left .25s" }} />
      {[L.Scissors, L.Contrast, null, L.Volume2, L.Music2, L.CircleGauge].map((I, i) =>
        I ? <Ic key={i} n={I} x={[502, 540, 578, 616, 653, 691][i]} y={756} s={16} c="#fff" onClick={() => setTool(i)} /> : <T key={i} x={578} y={757} s={13} wt={700} al="c" c="#fff" onClick={() => setTool(2)}>Aa</T>,
      )}
      {[["Split", 785], ["Detach Audio", 830], ["Duplicate", 922], ["Trim", 992]].map(([l, x]) => <T key={l} x={x as number} y={757} s={11.5} c="#fff" onClick={() => setTool(0)}>{l}</T>)}
    </Canvas>
  );
}
