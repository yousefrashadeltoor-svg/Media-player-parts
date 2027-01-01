import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Ic, Im, T } from "../kit";
import BlueShell, { glass } from "./BlueShell";

const pill = (x: number, y: number, w: number, label: string, s = 13) => (
  <><B x={x} y={y} w={w} h={33} r={11} bg="#ffffff22" style={{ boxShadow: "inset 0 1px 1px #fff6, 0 6px 12px #0003" }} onClick={() => {}} /><T x={x + w / 2} y={y + 17} s={s} wt={500} al="c" style={{ pointerEvents: "none" }}>{label}</T></>
);

export default function BlueHome() {
  const [liked, setLiked] = useState<number[]>([]);
  const [tab, setTab] = useState(0);
  const [slide, setSlide] = useState(0);
  const heart = (i: number, x: number, y: number, d: number) => (
    <><B x={x - d / 2} y={y - d / 2} w={d} h={d} r={d / 3.500} bg="#8a90c8aa" onClick={() => setLiked(liked.includes(i) ? liked.filter((v) => v !== i) : [...liked, i])} style={{ boxShadow: "inset 0 1px 1px #fff6" }} /><Ic n={L.Heart} x={x} y={y} s={d * 0.55} fill={liked.includes(i) ? "#ff6b9a" : "#dfe4ff"} c={liked.includes(i) ? "#ff6b9a" : "#dfe4ff"} style={{ pointerEvents: "none" }} /></>
  );
  const play = (x: number, y: number) => (<><B x={x - 15} y={y - 15} w={30} h={30} r={15} bg="#ffffff44" /><Ic n={L.Play} x={x + 1} y={y} s={12} fill="#fff" c="#fff" /></>);
  return (
    <BlueShell header={[236, 584, 0]}>
      <T x={237} y={212} s={15} wt={600}>Hit</T>{pill(770, 198, 49, "All")}
      <Im src={a("t18/hit")} x={237} y={242} w={582} h={198} r="20px 20px 0 0" />
      <B x={237} y={440} w={582} h={62} r="0 0 20px 20px" bg="linear-gradient(90deg,#3a2a66,#5a3a8a 60%,#6a3aa0)" style={{ borderTop: "1px solid #ffffff55" }} />
      <B x={260} y={458} w={28} h={28} r={14} bg="#ffffff44" onClick={() => {}} /><Ic n={L.Play} x={275} y={472} s={12} fill="#fff" c="#fff" style={{ pointerEvents: "none" }} />
      <T x={300} y={472} s={13}>Kolya Funk <span style={{ color: "#b8b0d8" }}>- October 2021 Megamix</span> -1:00:32</T>
      {heart(9, 786, 471, 32)}
      <T x={237} y={539} s={15} wt={600}>Daily top</T>{pill(770, 523, 49, "All")}
      <B x={237} y={566} w={582} h={180} r={24} style={glass} />
      {[["Mr.", "- Hollywood", 0], ["Shaggy", "- Bombastic", 1], ["Kolya Funk", "- October 2021 Mega", 2]].map(([n, s, i]) => {
        const x = 257 + (i as number) * 187.500;
        return (
          <div key={n as string}>
            <Im src={a(`t18/d${i}`)} x={x} y={587} w={167} h={110} r="16px 16px 0 0" className="lift" />
            {play(x + 84, 657)}
            <B x={x} y={697} w={167} h={32} bg="#ffffff1f" />
            <T x={x + 14} y={712} s={10}>{n} <span style={{ color: "#bbc" }}>{s}</span></T>
            {heart(i as number, x + 162, 589, 24)}
          </div>
        );
      })}

      <B x={839} y={99} w={254} h={79} r="0 42px 24px 24px" style={glass} />
      <T x={861} y={139} s={13.500} wt={600}>Your friends</T>
      <B x={1039} y={123} w={32} h={32} r={16} bg="#ffffff33" /><Ic n={L.UserRound} x={1055} y={140} s={18} fill="#dfe4ff" c="#dfe4ff" /><Ic n={L.Plus} x={1068} y={126} s={11} />
      <B x={861} y={197} w={212} h={32} r={12} bg="#ffffff1c" /><Ic n={L.Search} x={879} y={213} s={13} c="#ccd" /><T x={892} y={213} s={11} c="#bbc">Search</T>
      <B x={861} y={241} w={212} h={222} r={22} style={{ ...glass, border: "1px solid #ffffff33" }} />
      {[["Polina Smerdova", "Andro feat. Скриптонит Dragon", 0.8, "#2ee86a"], ["Greg Altasin", "How You Like That-BLACKPINK", 0.12, "#2ee86a"], ["Alex Nastavshev", "Tory Lanez with Adin Ross- frees", 0, "#8a8fa8"]].map(([n, s, p, c], i) => {
        const y = 263 + i * 60;
        return (
          <div key={n as string}>
            <Im src={a(`t18/fr${i}`)} x={872} y={y - 1} w={41} h={41} r={21} />
            <B x={904} y={y + 2} w={9} h={9} r={5} bg={c as string} />
            <T x={924} y={y + 1} s={10.500}>{n}</T><T x={924} y={y + 18} s={9.500} c="#b8bcdc" style={{ width: 137, overflow: "hidden" }}>{s}</T>
            {p ? <><B x={924} y={y + 35} w={106} h={3.500} r={2} bg="#ffffff30" /><B x={924} y={y + 35} w={106 * (p as number)} h={3.500} r={2} bg="#c4ccf8" /></> : <T x={924} y={y + 38} s={9.500} c="#b8bcdc">Last music :</T>}
            <B x={1043} y={y + 30} w={15} h={15} r={8} bg="#ffffff40" /><Ic n={L.Play} x={1051} y={y + 37.500} s={7} fill="#fff" />
          </div>
        );
      })}
      <T x={924} y={443} s={10.500}>Andrew Gavrilov</T>
      <B x={840} y={448} w={253} h={72} r="24px 24px 0 0" style={{ ...glass, background: "#ffffff1a" }} />
      {["Playlists", "Podcasts", "Alboums"].map((t, i) => (<div key={t}><B x={861 + i * 75} y={467} w={63} h={32} r={11} bg={tab === i ? "#ffffff30" : "#ffffff12"} onClick={() => setTab(i)} style={{ boxShadow: tab === i ? "inset 0 1px 1px #fff8, 0 8px 14px #0004" : "none" }} /><T x={892 + i * 75} y={483} s={9.500} al="c" c={tab === i ? "#fff" : "#aab0d8"} style={{ pointerEvents: "none" }}>{t}</T></div>))}
      <B x={890} y={540} w={154} h={10} r="10px 10px 0 0" bg="#1a1c44" />
      <Im src={a("t18/relax")} x={874} y={549} w={185} h={115} r="18px 18px 0 0" style={{ filter: `hue-rotate(${slide * 90}deg)` }} />
      {play(966, 621)}
      <B x={874} y={664} w={185} h={28} r="0 0 16px 16px" bg="#5a3050" />
      <T x={885} y={678} s={12} wt={500}>{["Relax", "Focus", "Energy", "Sleep"][slide]}</T><T x={1048} y={678} s={10} al="r" c="#dcd">{49 - slide * 7} tracks</T>
      <Ic n={L.ChevronLeft} x={857} y={621} s={28} sw={3} c="#c4ccf8" onClick={() => setSlide((slide + 3) % 4)} /><Ic n={L.ChevronRight} x={1076} y={621} s={28} sw={3} c="#c4ccf8" onClick={() => setSlide((slide + 1) % 4)} />
    </BlueShell>
  );
}
