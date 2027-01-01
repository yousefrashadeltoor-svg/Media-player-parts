import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Dots, Ic, Im, Scrub, T, usePlayer } from "../kit";

const P = "#18191b", BL = "#a9d4f5";

export default function Momo() {
  const pl = usePlayer(29, 80);
  const [style, setStyle] = useState(1);
  const [filter, setFilter] = useState(0);
  const [mode, setMode] = useState(1);
  const [fm, setFm] = useState(3);
  const [q, setQ] = useState(2);
  const fx = ["none", "grayscale(1) contrast(1.05)", "none", "grayscale(1) brightness(.85)"][filter];
  const head = 196 + pl.t * 11.43;
  const circle = (x: number, y: number, I: L.LucideIcon, d = 28, bg = "#2b2d30") => (
    <><B x={x - d / 2} y={y - d / 2} w={d} h={d} r={d} bg={bg} onClick={() => {}} /><Ic n={I} x={x} y={y} s={14} c={bg === BL ? "#111" : "#ddd"} style={{ pointerEvents: "none" }} /></>
  );
  const check = (x: number, y: number) => (<><B x={x - 8} y={y - 8} w={16} h={16} r={8} bg={BL} /><Ic n={L.Check} x={x} y={y} s={11} c="#111" sw={3.5} /></>);
  return (
    <Canvas w={1200} h={900} bg="#dfecfb" font="Outfit, sans-serif" style={{ color: "#eee" }}>
      <B x={45} y={76} w={1110} h={748} r={46} bg="#030304" style={{ boxShadow: "0 20px 40px -10px #2a4a6a30" }} />
      <Dots x={80} y={94} d={7} gap={4} />
      <Ic n={L.PanelLeft} x={130} y={97} s={14} /><Ic n={L.ChevronLeft} x={155} y={97} s={16} /><Ic n={L.ChevronRight} x={175} y={97} s={16} />
      <Ic n={L.ShieldHalf} x={446} y={97} s={13} c="#999" />
      <B x={461} y={87} w={314} h={21} r={5} bg="#242527" />
      <Ic n={L.Lock} x={581} y={98} s={8} c="#999" /><T x={588} y={98} s={9} c="#ccc">momo.videomaker</T><Ic n={L.RotateCw} x={762} y={97} s={10} c="#999" />
      <Ic n={L.CircleArrowDown} x={1044} y={97} s={12} /><Ic n={L.Share} x={1068} y={97} s={12} /><Ic n={L.Plus} x={1092} y={97} s={13} /><Ic n={L.Copy} x={1116} y={97} s={12} />
      <B x={70} y={122} w={38} h={38} r={9} bg="#1d2126" /><T x={89} y={141} s={25} wt={700} al="c" c={BL} style={{ fontStyle: "italic" }}>M</T>
      {([["Home", L.House, 190], ["Projects", L.FolderOpen, 244], ["Templates", L.SquareMinus, 299], ["Starred", L.Star, 354], ["Blog", L.Smile, 409], ["Settings", L.Settings, 662], ["Help", L.MessageSquare, 717]] as const).map(([l, I, y], i) => (
        <div key={l}><Ic n={I} x={88} y={y} s={17} c={i === 0 ? "#fff" : "#bbb"} /><T x={88} y={y + 16} s={9} al="c" c="#bbb">{l}</T></div>
      ))}
      <Im src={a("t08/me")} x={72} y={760} w={34} h={34} r={9} />
      {circle(148, 139, L.ArrowLeft, 30)}
      <T x={174} y={139} s={15} wt={500}>First Project</T><Ic n={L.ChevronDown} x={264} y={139} s={15} />
      {([[558, L.Play], [601, L.Type], [642, L.Layers]] as const).map(([x, I]) => <div key={x}><Ic n={I} x={x} y={139} s={12} /><Ic n={L.ChevronDown} x={x + 12} y={139} s={9} /></div>)}
      <Ic n={L.Bookmark} x={684} y={139} s={13} />
      {circle(984, 139, L.Share2, 27)}
      <B x={1004} y={124} w={118} h={31} r={16} bg="linear-gradient(90deg,#a7cdfa,#aadfe8)" onClick={() => {}} />
      <T x={1063} y={140} s={11.5} wt={600} c="#111" al="c" style={{ pointerEvents: "none" }}>Export</T>

      <B x={133} y={166} w={202} h={381} r={20} bg={P} />
      <B x={144} y={176} w={180} h={28} r={9} bg="#28292c" /><Ic n={L.Search} x={157} y={190} s={11} /><T x={167} y={190} s={10} c="#888">Search</T>
      <T x={144} y={227} s={13} wt={500}>Style</T>
      <B x={144} y={267 + (style - 1) * 27.5} w={180} h={28} r={9} bg="#2a2b2e" style={{ transition: "top .25s" }} />
      {["Movie of the '90s", "Knitted World", "Realistic 3D (Glossy)", "2D Cartoon", "Live Sketch"].map((s, i) => <T key={s} x={155} y={254 + i * 27.5} s={10} c="#ddd" onClick={() => setStyle(i)}>{s}</T>)}
      {check(311, 281 + (style - 1) * 27.5)}
      <T x={144} y={400} s={13} wt={500}>Filters</T>
      {[0, 1, 2, 3].map((i) => {
        const x = 144 + (i % 2) * 93, y = 419 + Math.floor(i / 2) * 61;
        return (
          <div key={i}>
            <Im src={a(`t08/f${i}`)} x={x} y={y} w={88} h={54} r={9} onClick={() => setFilter(i)} style={{ boxShadow: filter === i ? `0 0 0 1.5px ${BL}` : undefined }} />
            {filter === i && check(x + 44, y + 27)}
          </div>
        );
      })}

      <div style={{ position: "absolute", left: 352, top: 166, width: 505, height: 378, borderRadius: 18, overflow: "hidden" }}>
        <img src={a("t08/main")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: fx, transform: pl.on ? "scale(1.09)" : "scale(1)", transition: "transform 8s ease, filter .4s" }} />
      </div>

      <B x={875} y={166} w={257} h={379} r={20} bg={P} />
      <B x={885} y={176} w={236} h={42} r={16} bg="#222325" />
      <B x={mode ? 1003 : 889} y={181} w={114} h={32} r={13} bg="#323337" style={{ transition: "left .25s" }} />
      <T x={946} y={197} s={11} al="c" onClick={() => setMode(0)}>Image</T>
      {mode === 1 && check(1018, 197)}
      <T x={1032} y={197} s={11} onClick={() => setMode(1)}>Make a Video</T>
      <B x={885} y={229} w={236} h={159} r={16} bg="#222325" />
      <B x={895} y={240} w={216} h={102} r={12} bg="#0b0c0d" style={{ backgroundImage: "radial-gradient(#3a3d42 1px, transparent 1.3px)", backgroundSize: "7px 7px" }} />
      <textarea placeholder="Type your script here..." style={{ position: "absolute", left: 897, top: 244, width: 210, height: 94, background: "transparent", border: 0, outline: 0, resize: "none", color: "#ddd", fontSize: 11, padding: "4px 7px", fontFamily: "inherit" }} />
      {circle(909, 363, L.Plus)}{circle(942, 363, L.Mic)}{circle(1097, 363, L.Send, 28, BL)}
      <T x={885} y={405} s={13} wt={500}>Format</T>
      {["9:16", "3:4", "1:1", "4:3"].map((f, i) => (
        <div key={f}>
          <B x={885 + i * 57} y={421} w={50} h={38} r={11} bg={fm === i ? "#323337" : "#222325"} onClick={() => setFm(i)} />
          <T x={910 + i * 57 - (fm === i ? 7 : 0)} y={440} s={10} al="c" style={{ pointerEvents: "none" }}>{f}</T>
          {fm === i && check(927 + i * 57, 440)}
        </div>
      ))}
      <T x={885} y={477} s={13} wt={500}>Quality</T>
      <B x={885} y={492} w={236} h={42} r={18} bg="#222325" />
      <B x={[889, 946, 1003][q]} y={497} w={[57, 57, 114][q]} h={32} r={14} bg="#323337" style={{ transition: "all .25s" }} />
      <T x={918} y={513} s={10} al="c" onClick={() => setQ(0)}>720p</T><T x={975} y={513} s={10} al="c" onClick={() => setQ(1)}>1080p</T>
      {check(1022, 513)}<T x={1034} y={513} s={10} onClick={() => setQ(2)}>4K · <span style={{ color: BL }}>Advanced</span></T>

      <B x={133} y={561} w={1000} h={241} r={22} bg={P} />
      <B x={144} y={573} w={978} h={55} r={16} bg="#222325" />
      <Ic n={L.Undo2} x={168} y={600} s={15} /><Ic n={L.Redo2} x={201} y={600} s={15} c="#666" /><Ic n={L.Scissors} x={234} y={600} s={15} />
      <Ic n={L.RotateCcw} x={553} y={600} s={15} onClick={() => pl.setT(Math.max(0, pl.t - 5))} /><T x={553} y={601} s={6} al="c">5</T>
      <Ic n={L.SkipBack} x={590} y={600} s={12} fill="#eee" onClick={() => pl.setT(0)} />
      <B x={613} y={580} w={39} h={39} r={20} bg={BL} onClick={pl.toggle} /><Ic n={pl.on ? L.Pause : L.Play} x={633} y={600} s={13} c="#111" fill="#111" style={{ pointerEvents: "none" }} />
      <Ic n={L.SkipForward} x={675} y={600} s={12} fill="#eee" onClick={() => pl.setT(79)} />
      <Ic n={L.RotateCw} x={712} y={600} s={15} onClick={() => pl.setT(Math.min(79, pl.t + 5))} /><T x={712} y={601} s={6} al="c">5</T>
      <Ic n={L.Trash2} x={1031} y={600} s={15} /><Ic n={L.Minimize} x={1064} y={600} s={14} /><Ic n={L.Ellipsis} x={1097} y={600} s={16} />
      {Array.from({ length: 17 }, (_, i) => (
        <div key={i}>
          <T x={196 + i * 57.2} y={647} s={9.5} al="c">{i === 0 ? "0s" : `${i * 5}s`}</T>
          {i < 16 && [0, 1, 2, 3].map((k) => <B key={k} x={210 + i * 57.2 + k * 8} y={646} w={2} h={2} r={2} bg="#888" />)}
        </div>
      ))}
      <Scrub x={196} y={635} w={915} h={25} onChange={(v) => pl.setT(v * 80)} />
      <Ic n={L.Video} x={159} y={684} s={16} /><Ic n={L.Volume2} x={159} y={731} s={16} /><Ic n={L.Blend} x={159} y={775} s={16} />
      {[[186, 196], [393, 228], [632, 211]].map(([x, w], i) => (
        <div key={x}>
          <B x={x} y={667} w={w} h={35} r={8} style={{ border: `1px solid ${i === 1 ? BL : "#555"}`, opacity: i === 2 ? 0.55 : 1 }} />
          <Im src={a(`t08/s${i}`)} x={x + (i === 1 ? 8 : 4)} y={670} w={w - 10} h={29} r={5} style={{ opacity: i === 2 ? 0.6 : 1 }} />
        </div>
      ))}
      {[[186, 225], [423, 227], [662, 229]].map(([x, w], i) => (
        <div key={x}>
          <B x={x} y={715} w={w} h={31} r={8} style={{ border: `1px solid ${i === 1 ? BL : "#555"}` }} />
          {i === 1 && <B x={x + 1} y={716} w={6} h={29} r="6px 0 0 6px" bg={BL} />}
          <svg style={{ position: "absolute", left: x + 10, top: 720 }} width={w - 20} height="22" viewBox="0 0 200 22" preserveAspectRatio="none" fill="none" stroke={BL} strokeWidth="1.2">
            <path d="M0 16C6 16 8 4 14 6S22 18 28 14 36 4 44 12 52 8 58 14 68 20 74 14 82 6 90 9 98 18 106 12 114 4 120 10 130 20 138 14 146 2 154 8 160 18 168 14 176 6 184 10 192 16 200 12" />
          </svg>
        </div>
      ))}
      {([[312, 148, "Text", "Wow! It's wonderful!"], [472, 127, "Effect", "Gaussian Blur"], [724, 278, "Filter", "Bright Summer"]] as const).map(([x, w, k, v], i) => (
        <div key={k}>
          <B x={x} y={760} w={w} h={30} r={8} style={{ border: `1px solid ${i === 1 ? BL : "#555"}` }} onClick={() => {}} />
          <B x={x + 11} y={766} w={38} h={18} r={9} bg="#2c2e31" /><T x={x + 30} y={775} s={8.5} al="c">{k}</T><T x={x + 55} y={775} s={9.5} c="#ccc">{v}</T>
        </div>
      ))}
      {[684, 731].map((y) => (<div key={y}><B x={845} y={y} w={240} h={1} bg="linear-gradient(90deg,#444,#4440)" />{circle(1106, y, L.Plus, 30)}</div>))}
      <B x={head} y={648} w={1.5} h={144} bg={BL} style={{ pointerEvents: "none" }} />
      <B x={head - 3} y={643} w={7} h={7} bg={BL} style={{ transform: "rotate(45deg)" }} />
    </Canvas>
  );
}
