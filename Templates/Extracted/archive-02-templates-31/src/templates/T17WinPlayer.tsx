import * as L from "lucide-react";
import { useState, type CSSProperties } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

const albums = ["Fever Dream", "American Idiot", "A Moment Apart", "GUNSHIP", "Before the Waves", "Delta", "Humanity: Chapter I", "Hurricane Bloom"];
const chrome: CSSProperties = { background: "linear-gradient(#ffffff,#e9eaec 45%,#cfd1d4)", boxShadow: "inset 0 1px 0 #fff, 0 0 0 1px #9a9da2, 0 2px 3px #0003" };

export default function WinPlayer() {
  const [cur, setCur] = useState(0);
  const pl = usePlayer(132, 193, true);
  const [top, setTop] = useState(1);
  const [sub, setSub] = useState(1);
  const [vol, setVol] = useState(0.64);
  const [shuf, setShuf] = useState(false);
  const [rep, setRep] = useState(true);
  const [mute, setMute] = useState(false);
  const round = (x: number, y: number, d: number, fn?: () => void) => <B x={x - d / 2} y={y - d / 2} w={d} h={d} r={d} onClick={fn} style={chrome} />;
  const gray = "#4a4c50";
  return (
    <Canvas w={1200} h={764} font="'Segoe UI', 'Open Sans', sans-serif" style={{ color: "#fff" }}>
      {Array.from({ length: 8 }, (_, i) => <Im key={i} src={a("t17/wood")} x={i * 160} y={0} w={161} h={764} style={{ transform: i % 2 ? "scaleX(-1)" : undefined }} />)}
      <B x={164} y={109} w={872} h={546} r={16} bg="linear-gradient(#fdfdfd,#e8e9ea)" style={{ boxShadow: "inset 0 0 0 2px #fff, inset 0 0 0 6px #e4e5e7, 0 18px 50px #1a0800aa" }} />
      <B x={214} y={118} w={325} h={23} r="0 18px 18px 0" bg="#d8d9db88" />
      <Ic n={L.Disc3} x={197} y={130} s={20} c="#666" />
      {[["File", 229], ["Edit", 269], ["View", 311], ["Playback", 358], ["Tools", 430], ["Help", 482]].map(([m, x]) => <T key={m} x={x as number} y={130} s={13} c="#555" onClick={() => {}}><u style={{ textDecorationThickness: 1 }}>{(m as string)[0]}</u>{(m as string).slice(1)}</T>)}
      {[[931, L.Minus], [966, L.Square], [1000, L.X]].map(([x, I], i) => (<div key={i}>{round(x as number, 129, 27, () => {})}<Ic n={I as L.LucideIcon} x={x as number} y={i ? 129 : 133} s={i === 1 ? 13 : 16} c={gray} sw={3} style={{ pointerEvents: "none" }} /></div>))}
      <B x={378} y={149} w={444} h={39} r={20} style={chrome} />
      {["Now Playing", "Library", "Shop Music", "Burn & Sync"].map((t, i) => (
        <div key={t}>
          <B x={[381, 490, 599, 710][i]} y={152} w={109} h={33} r={i === 0 ? "17px 0 0 17px" : i === 3 ? "0 17px 17px 0" : 0} bg={top === i ? "linear-gradient(#777a7e,#a9abae)" : "linear-gradient(#fff,#d9dadd)"} onClick={() => setTop(i)} style={{ borderRight: "1px solid #aaa", boxShadow: top === i ? "inset 0 2px 5px #0005" : "none" }} />
          <T x={[438, 544, 654, 764][i]} y={169} s={13} wt={600} al="c" c={top === i ? "#fff" : "#55575a"} style={{ pointerEvents: "none" }}>{t}</T>
        </div>
      ))}
      <B x={170} y={193} w={860} h={365} bg="#515a66" style={{ boxShadow: "inset 0 0 0 1px #2a2e34", backgroundImage: "repeating-linear-gradient(90deg,#ffffff08 0 1px,transparent 1px 3px),repeating-linear-gradient(#00000012 0 1px,transparent 1px 2px)" }} />
      <B x={170} y={193} w={860} h={39} bg="linear-gradient(#6d7a89,#56616e)" style={{ borderTop: "2px solid #b8c2cc", borderBottom: "1px solid #2e343c" }} />
      <B x={[188, 261, 345, 419][sub]} y={196} w={[72, 77, 66, 78][sub]} h={35} bg="#3c4450aa" style={{ transition: "all .2s" }} />
      {["Songs", "Albums", "Artists", "Playlists"].map((t, i) => <T key={t} x={[224, 300, 378, 458][i]} y={213} s={13} wt={600} al="c" onClick={() => setSub(i)}>{t}</T>)}
      <T x={540} y={213} s={13}>Sort by:</T>
      <B x={603} y={199} w={117} h={27} r={14} bg="linear-gradient(#3b424d,#4a5260)" style={{ boxShadow: "0 0 0 1px #c9d1da" }} /><T x={615} y={213} s={12.500} wt={600}>Listens</T><T x={704} y={213} s={9} al="c">▼</T>
      <B x={734} y={199} w={69} h={27} r="14px 0 0 14px" bg="#465060" style={{ boxShadow: "0 0 0 1px #c9d1da" }} /><T x={746} y={213} s={12.500} wt={600}>Descenc</T>
      <B x={817} y={199} w={197} h={27} r={14} bg="#2f353e" style={{ boxShadow: "0 0 0 1px #99a3ae, inset 0 2px 4px #0006" }} /><Ic n={L.Search} x={833} y={213} s={14} c="#ccc" />
      <input placeholder="Search your library..." style={{ position: "absolute", left: 848, top: 202, width: 155, height: 22, background: "transparent", border: 0, outline: 0, color: "#eee", fontSize: 11.500, fontStyle: "italic" }} />
      <div style={{ position: "absolute", left: 170, top: 232, width: 833, height: 263, overflow: "hidden" }}>
        {albums.map((t, i) => {
          const x = [225, 420, 616, 814][i % 4] - 170, y = (i < 4 ? 257 : 431) - 232 - (i === 7 ? 2 : 0);
          return (
            <div key={t} className="lift" style={{ position: "absolute", left: x, top: y, width: 140, height: 160, cursor: "pointer" }} onClick={() => { setCur(i); pl.setT(0); if (!pl.on) pl.toggle(); }}>
              <div style={{ position: "absolute", left: 40, top: 8, width: 95, height: 95, borderRadius: "50%", background: "conic-gradient(#dfe6ea,#e8c8f0,#c8e8f4,#f4f4f4,#c9b8ee,#cfeee0,#dfe6ea)", boxShadow: "0 1px 4px #0006" }} />
              <img src={a(`t17/a${i}`)} alt="" style={{ position: "absolute", left: 0, top: 0, width: 110, height: i < 4 ? 110 : 112, objectFit: "cover", objectPosition: "top", boxShadow: "0 6px 10px #0008" }} />
              {i < 4 && <div style={{ position: "absolute", left: 55, top: 125, transform: "translateX(-50%)", whiteSpace: "nowrap", background: "#1e2128dd", borderRadius: 14, padding: "0 14px", fontSize: 13, fontWeight: 700, lineHeight: "26px" }}>{t}</div>}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 833, height: 46, background: "linear-gradient(#0000,#414955)", pointerEvents: "none" }} />
      </div>
      <B x={192} y={495} w={806} h={1} bg="#8892a0" />
      <T x={223} y={508} s={12}>22 items</T><T x={285} y={508} s={12} al="c">•</T><T x={302} y={508} s={12}>07:45:32</T><T x={364} y={508} s={12} al="c">•</T><T x={380} y={508} s={12}>2.48 GB</T>
      <T x={962} y={508} s={11.500} al="r">Not Syncing</T>
      <B x={1005} y={232} w={18} h={286} bg="#8d949d" />
      <B x={1005} y={252} w={18} h={106} r={2} bg="linear-gradient(90deg,#e8eaed,#b8bec6)" style={{ boxShadow: "0 0 0 1px #666" }} />
      {[298, 303, 308].map((y) => <B key={y} x={1009} y={y} w={10} h={1} bg="#555" />)}
      {[[233, "▲"], [499, "▼"]].map(([y, c]) => (<div key={c}><B x={1005} y={y as number} w={18} h={18} bg="#c8cdd3" style={{ boxShadow: "0 0 0 1px #666" }} /><T x={1014} y={(y as number) + 9} s={8} al="c" c="#333">{c}</T></div>))}

      <B x={170} y={520} w={860} h={38} r="0 0 5px 5px" bg="linear-gradient(#2a2e36,#15171c)" />
      <Ic n={L.ChartNoAxesColumn} x={207} y={539} s={20} c="#ccc" sw={3} /><Ic n={L.ChartColumn} x={255} y={539} s={20} c="#ccc" sw={2.500} />
      <T x={309} y={540} s={12}>{fmt(pl.t, true)}</T>
      <Slider x={354} y={540} w={491} v={pl.p} onChange={pl.seek} th={6} track="#555a62" fill="linear-gradient(#8fe0ff,#1f8fe0)" />
      <B x={354 + pl.p * 491 - 22} y={531} w={44} h={18} r={5} style={{ ...chrome, pointerEvents: "none" }} /><T x={354 + pl.p * 491} y={540} s={10} al="c" c="#777">ǀǀǀ</T>
      <T x={861} y={540} s={12}>03:13</T><T x={941} y={545} s={30} al="c" c="#ccc">“</T><Ic n={L.ListMusic} x={991} y={540} s={20} c="#ccc" sw={2.500} />

      <B x={184} y={579} w={192} h={44} r={9} bg="linear-gradient(#e6e7e9,#d4d5d8)" style={{ boxShadow: "inset 0 1px 3px #0002" }} />
      <Im src={a(cur === 0 ? "t17/mini" : `t17/a${cur}`)} x={193} y={584} w={34} h={34} r={3} />
      <T x={242} y={601} s={11} c="#666" style={{ width: 134, overflow: "hidden" }}><b>{albums[cur]}</b> - Hurrica</T>
      {round(408, 601, 36, () => setShuf(!shuf))}<B x={405} y={580} w={7} h={7} r={4} bg={shuf ? "#3ddc3d" : "#aaa"} /><Ic n={L.Shuffle} x={408} y={603} s={17} c="#666" style={{ pointerEvents: "none" }} />
      {round(461, 601, 36, () => setRep(!rep))}<B x={457} y={579} w={8} h={8} r={4} bg={rep ? "#3ddc3d" : "#aaa"} style={{ boxShadow: rep ? "0 0 6px #3ddc3d" : "none" }} /><Ic n={L.Repeat} x={461} y={603} s={17} c="#666" style={{ pointerEvents: "none" }} />
      <B x={497} y={582} w={90} h={38} r="19px 6px 6px 19px" onClick={() => { setCur((cur + 7) % 8); pl.setT(0); }} style={chrome} /><Ic n={L.Rewind} x={533} y={601} s={18} c="#666" fill="#666" style={{ pointerEvents: "none" }} />
      <B x={614} y={582} w={90} h={38} r="6px 19px 19px 6px" onClick={() => { setCur((cur + 1) % 8); pl.setT(0); }} style={chrome} /><Ic n={L.FastForward} x={668} y={601} s={18} c="#666" fill="#666" style={{ pointerEvents: "none" }} />
      <B x={568} y={569} w={64} h={64} r={32} onClick={pl.toggle} style={{ ...chrome, boxShadow: "0 0 0 4px #3aa8f0, 0 0 16px 4px #3aa8f099, inset 0 1px 0 #fff" }} />
      <Ic n={pl.on ? L.Pause : L.Play} x={600} y={601} s={32} c="#777" fill="#777" style={{ pointerEvents: "none" }} />
      {round(741, 601, 38, () => { pl.setT(0); if (pl.on) pl.toggle(); })}<B x={734} y={594} w={14} h={14} r={2} bg="#777" style={{ pointerEvents: "none" }} />
      {round(798, 601, 38, () => setMute(!mute))}<Ic n={L.VolumeX} x={799} y={601} s={18} c={mute ? "#d33" : "#666"} style={{ pointerEvents: "none" }} />
      <Ic n={L.Volume1} x={852} y={601} s={18} c="#666" />
      <Slider x={870} y={601} w={109} v={mute ? 0 : vol} onChange={setVol} th={6} track="#b9bcc0" fill="linear-gradient(#8fe0ff,#1f8fe0)" />
      <B x={870 + (mute ? 0 : vol) * 109 - 7} y={589} w={14} h={22} r="3px 3px 8px 8px" style={{ ...chrome, pointerEvents: "none" }} />
      <Ic n={L.Volume2} x={999} y={601} s={18} c="#666" />
      <T x={1010} y={632} s={14} al="c" c="#aaa">⟋⟋</T>
    </Canvas>
  );
}
