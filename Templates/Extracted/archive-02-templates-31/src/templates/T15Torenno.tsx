import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Scrub, Slider, T, Wave, usePlayer, fmt } from "../kit";

const PU = "#8a35e8", CY = "#25a8d8";

export default function Torenno() {
  const pl = usePlayer(42, 70);
  const [filter, setFilter] = useState(0);
  const [side, setSide] = useState(4);
  const [speed, setSpeed] = useState(0.15);
  const head = 185 + pl.t * 6.7;
  return (
    <Canvas w={618} h={464} bg="linear-gradient(160deg,#66686a,#55575a)" font="Nunito, sans-serif" style={{ color: "#e8e8ea" }}>
      <B x={14} y={50} w={660} h={460} r={26} bg="#141416" style={{ boxShadow: "-6px -2px 0 #050506, 0 -2px 0 3px #2a2a2e, 0 16px 40px #0008" }} />
      <B x={31} y={72} w={15} h={15} r={8} bg="#2aa8e0" /><B x={38} y={78} w={14} h={14} r={7} bg="#f09a30" style={{ mixBlendMode: "screen" }} /><B x={30} y={80} w={13} h={13} r={7} bg="#e04838" />
      <T x={55} y={76} s={8} wt={800}>Torenno</T><T x={55} y={86} s={7} c="#999">Video Editor</T>
      {[L.Grip, L.CirclePlay, L.FolderPlus, L.Copy, L.CircleDot].map((I, i) => <Ic key={i} n={I} x={112 + i * 20} y={81} s={8} onClick={() => {}} />)}
      <T x={394} y={81} s={6.500} c="#888">Projects / <span style={{ color: "#eee" }}>Youtube_post04.tn ⌄</span></T>

      <B x={32} y={103} w={203} h={204} r={14} bg="#1b1b1e" />
      <B x={34} y={105} w={52} h={200} r={12} bg="#222226" />
      <B x={86} y={112} w={2} h={15} r={2} bg="#fff" />
      <B x={50} y={[109, 133, 157, 182, 205][side] + 0} w={19} h={19} r={6} bg="#2f2f35" style={{ opacity: side === 4 ? 0 : 1, transition: "top .2s" }} />
      {[L.FolderClosed, L.SquarePen, L.WandSparkles, L.Headphones, L.Blend, L.Layers, L.MessageSquareText].map((I, i) => <Ic key={i} n={I} x={59} y={[119, 143, 168, 192, 217, 241, 265][i]} s={10} c={i === 0 ? "#fff" : "#9a9aa0"} fill={i === 0 ? "#fff" : "none"} onClick={() => setSide(Math.min(i, 4))} />)}
      <Ic n={L.Download} x={103} y={121} s={9} /><T x={111} y={122} s={7.500} wt={600}>import media</T>
      <B x={95} y={139} w={134} h={22} r={11} bg="#0e0e10" />
      <B x={[98, 147, 173, 201][filter]} y={141} w={[46, 25, 28, 27][filter]} h={18} r={9} bg="#28282c" style={{ transition: "all .2s" }} />
      {["All Media", "Video", "Image", "Sound"].map((f, i) => <T key={f} x={[121, 159, 187, 215][i]} y={150} s={6.500} al="c" onClick={() => setFilter(i)}>{f}</T>)}
      {(filter === 0 || filter === 2) && <><Im src={a("t15/th0")} x={101} y={170} w={61} h={47} r={10} /><T x={131} y={225} s={6} al="c" c="#bbb">Earth.Png</T></>}
      {filter < 2 && <><Im src={a("t15/th1")} x={169} y={170} w={61} h={47} r={10} /><T x={199} y={225} s={6} al="c" c="#bbb">Big-Bang.Mp4</T></>}
      {filter < 2 && <><Im src={a("t15/th2")} x={101} y={236} w={61} h={48} r={10} /><T x={131} y={292} s={6} al="c" c="#bbb">Quotes.Mp4</T></>}
      {(filter === 0 || filter === 3) && <><Wave x={185} y={260} w={30} h={24} n={10} bw={2} c="#8a8a90" anim={pl.on} /><T x={199} y={292} s={6} al="c" c="#bbb">Caption-Sound.Mp3</T></>}
      <Ic n={L.MousePointer2} x={78} y={229} s={13} c="#59c7ee" fill="#59c7ee" style={{ filter: "drop-shadow(0 0 6px #59c7ee)" }} />
      <B x={81} y={236} w={59} h={22} r={11} bg="#2a2a2ee8" /><T x={110} y={247} s={6.500} al="c" wt={700}>Shapes</T>

      <Im src={a("t15/preview")} x={246} y={103} w={326} h={206} r={14} />
      <B x={260} y={122} w={131} h={66} bg="linear-gradient(100deg,#0000,#8886 75%,#fff5)" style={{ border: "1px dashed #fff8", transform: "rotate(-2deg)" }} />
      {[[260, 124], [388, 121], [262, 190], [391, 187]].map(([x, y], i) => <B key={i} x={x - 4} y={y - 4} w={7} h={7} r={1.500} bg="#fff" />)}
      {["Law Of", "Conservation Of", "Energy"].map((t, i) => <T key={t} x={280} y={141 + i * 15.500} s={10} wt={800} c="#4ade9a">{t}</T>)}
      {/* تغطية أزرار المعاينة التفاعلية */}
      <B x={263} y={274} w={40} h={23} r={12} bg="#222226" /><T x={283} y={286} s={7} al="c" wt={700}>16 : 9 ⌄</T>
      <B x={311} y={274} w={168} h={23} r={12} bg="#222226" />
      <Ic n={L.Rewind} x={322} y={286} s={8} onClick={() => pl.setT(Math.max(0, pl.t - 5))} /><Ic n={pl.on ? L.CirclePause : L.CirclePlay} x={338} y={286} s={10} onClick={pl.toggle} /><Ic n={L.FastForward} x={353} y={286} s={8} onClick={() => pl.setT(Math.min(69, pl.t + 5))} />
      <T x={363} y={286} s={5.500}>{fmt(pl.t, true)} <span style={{ color: "#777" }}>/ 01:10</span></T>
      <Slider x={399} y={286} w={73} v={pl.p} onChange={pl.seek} th={4} track="#555" />
      <B x={486} y={274} w={54} h={23} r={12} bg="#222226" /><Ic n={L.Crop} x={496} y={286} s={8} /><Ic n={L.SlidersVertical} x={513} y={286} s={8} /><Ic n={L.Maximize} x={529} y={286} s={8} />

      <B x={583} y={103} w={80} h={204} r={14} bg="#1b1b1e" />
      <T x={592} y={120} s={8} wt={800}>Typogr</T>
      {[["Nuni", 144], ["Auto", 169], ["≡", 193], ["Colo", 241], ["Bo", 280]].map(([t, y]) => (<div key={t}><B x={592} y={(y as number) - 10} w={60} h={20} r={8} bg="#26262a" onClick={() => {}} /><T x={601} y={y as number} s={6.500}>{t}</T></div>))}

      <B x={32} y={318} w={640} h={180} r={14} bg="#1a1a1d" />
      <T x={58} y={335} s={6.500}>Speed</T><B x={80} y={329} w={18} h={11} r={3} bg="#2c2c30" /><T x={89} y={335} s={5.500} al="c" wt={800}>{(1 + speed * 3.3).toFixed(1)}X</T>
      <Slider x={58} y={350} w={38} v={speed} onChange={setSpeed} th={3} track="#444" knob={6} />
      <Ic n={L.SquarePlus} x={110} y={342} s={9} /><Ic n={L.Scissors} x={126} y={342} s={9} /><Ic n={L.SlidersHorizontal} x={142} y={342} s={9} /><Ic n={L.Trash2} x={159} y={342} s={9} />
      <B x={173} y={331} w={460} h={22} r={11} bg="#222226" />
      {["00 : 00", "00 : 10", "00 : 20", "00 : 30", "00 : 40", "00 : 50", "01 : 00", "01"].map((t, i) => (
        <div key={i}><T x={181 + i * 62} y={342} s={5.500} c={i * 10 <= pl.t ? "#eee" : "#777"}>{t}</T>{[0, 1, 2, 3, 4, 5, 6].map((k) => <B key={k} x={205 + i * 62 + k * 4.800} y={341} w={2} h={2} r={2} bg={i * 10 < pl.t ? "#ddd" : "#666"} />)}</div>
      ))}
      <T x={61} y={392} s={6.500} wt={800} c="#b98af5">MEDIA 1</T><B x={61} y={399} w={32} h={1.500} bg={PU} />
      <T x={65} y={439} s={6.500} wt={800}>AUDIO 1</T><B x={65} y={447} w={27} h={1.500} bg="#888" />
      {[393, 440].map((y) => (<div key={y}>{[124, 147].map((x, k) => (<div key={x}><B x={x - 9} y={y - 9} w={18} h={18} r={6} bg="#26262a" onClick={() => {}} /><Ic n={k ? L.Lock : L.Eye} x={x} y={y} s={8} style={{ pointerEvents: "none" }} /></div>))}</div>))}
      <B x={175} y={374} w={177} h={40} r={12} bg={PU} style={{ boxShadow: `0 0 12px ${PU}55` }} onClick={() => pl.setT(5)} />
      <Im src={a("t15/t0")} x={180} y={379} w={55} h={30} r={8} style={{ pointerEvents: "none" }} /><T x={243} y={394} s={7} wt={700}>Earth.Png</T>
      <B x={326} y={385} w={16} h={16} r={5} bg="#fff3" /><Ic n={L.Image} x={334} y={393} s={9} /><B x={344} y={384} w={3} h={20} r={2} bg="#ddd" />
      <B x={359} y={374} w={300} h={40} r={12} bg={PU} onClick={() => pl.setT(30)} />
      <Im src={a("t15/t1")} x={363} y={379} w={55} h={30} r={8} style={{ pointerEvents: "none" }} /><T x={427} y={394} s={7} wt={700}>Big-Bang.Mp4</T>
      <B x={180} y={424} w={292} h={31} r={10} bg="#102832" />
      <Wave x={186} y={439} w={200} h={20} n={66} bw={1.800} c={CY} anim={pl.on} />
      <T x={397} y={440} s={7} wt={700}>Caption-Sound.Mp3</T>
      <Ic n={L.Music} x={509} y={440} s={9} />
      <B x={520} y={431} w={3} h={18} r={2} bg="#ddd" />
      <B x={538} y={424} w={120} h={31} r={10} bg="#102832" /><Wave x={544} y={439} w={90} h={20} n={30} bw={1.800} c={CY} anim={pl.on} />
      <Scrub x={180} y={328} w={450} h={28} onChange={(v) => pl.setT((v * 450 - 5) / 6.7)} />
      <B x={head} y={338} w={1} h={130} bg="#ff7a2a" style={{ boxShadow: "0 0 7px #ff7a2a", pointerEvents: "none" }} />
      <B x={head - 5} y={325} w={11} h={15} r="3px 3px 6px 6px" bg="#ff7a2a" style={{ boxShadow: "0 0 10px #ff7a2a" }} />
    </Canvas>
  );
}
