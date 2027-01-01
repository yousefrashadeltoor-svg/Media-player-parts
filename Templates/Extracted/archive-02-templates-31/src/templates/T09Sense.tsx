import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, T } from "../kit";

const INK = "#26232a", OR = "#f27b45";

export default function Sense() {
  const [nav, setNav] = useState(0);
  const [chip, setChip] = useState(0);
  const [play, setPlay] = useState(false);
  const [saved, setSaved] = useState([true, false, false]);
  const [msgs, setMsgs] = useState<string>("");
  const [sent, setSent] = useState(false);
  const navY = [267, 322, 377, 432, 487, 587, 642, 697, 752];
  const card = (i: number, x: number, y: number, w: number, h: number, img: string, label: string, lx: number, ly: number, z = 1) => (
    <div key={i} className="lift" style={{ position: "absolute", left: x, top: y, width: w, height: h, zIndex: z, borderRadius: 24, border: "5px solid #fff", boxSizing: "border-box", overflow: "hidden", boxShadow: "0 12px 28px -14px #7a4a6a44", background: "#fff" }}>
      <img src={a(img)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 18 }} />
      <div style={{ position: "absolute", left: lx - x - 5, top: ly - y - 18, fontSize: 20, fontWeight: 500, lineHeight: "26px" }}>{label}</div>
    </div>
  );
  return (
    <Canvas w={1372} h={1029} font="Poppins, sans-serif" bg="linear-gradient(180deg,#e6e6e6 0%,#e4e2e2 30%,#0000 100%), linear-gradient(90deg,#e0b89e 0%,#eba0aa 40%,#e99fbb 60%,#caadfb 100%)" style={{ color: INK }}>
      <B x={69} y={92} w={1235} h={846} r={34} bg="linear-gradient(160deg,#eeececcc 20%,#f0dcd8aa 60%,#e2c5e8aa)" style={{ border: "1px solid #fff", boxSizing: "border-box" }} />
      <Im src={a("t09/logo")} x={96} y={120} w={42} h={42} r={21} style={{ boxShadow: "0 8px 16px #d9486a55" }} />
      <T x={151} y={140} s={23} wt={600}>Sense</T>
      <T x={96} y={221} s={10} c="#66606a">GENERAL</T><T x={96} y={541} s={10} c="#66606a">OTHERS</T>
      <B x={96} y={navY[nav] - 27} w={202} h={55} r={28} bg="linear-gradient(90deg,#fff,#fffa)" style={{ transition: "top .35s", boxShadow: "0 10px 24px -12px #0003" }} />
      {([["Dashboard", L.LayoutGrid], ["My Sessions", L.CirclePlay], ["Popular Sessions", L.Presentation], ["Community", L.Users], ["Download", L.Download], ["Premium Access", L.SquareUser], ["Shared Sessions", L.Forward], ["Saved Practices", L.Star], ["Logout", L.LogOut]] as const).map(([l, I], i) => (
        <div key={l}>
          <Ic n={I} x={i === nav ? 127 : 125} y={navY[i]} s={18} c={i === nav ? OR : INK} fill={i === 0 && nav === 0 ? OR : "none"} />
          <T x={i === nav ? 147 : 146} y={navY[i] + 1} s={13} wt={i === nav ? 600 : 400} onClick={() => setNav(i)}>{l}</T>
        </div>
      ))}
      <T x={360} y={151} s={47} wt={600} ls={-0.5}>Dashboard</T>
      <B x={933} y={131} w={233} h={38} r={19} bg="#fff9" style={{ boxShadow: "0 4px 14px #0000000d" }} />
      <Ic n={L.Search} x={956} y={150} s={15} /><input placeholder="Search..." style={{ position: "absolute", left: 970, top: 138, width: 180, height: 24, border: 0, outline: 0, background: "transparent", fontSize: 13, fontFamily: "inherit" }} />
      {[[1197, L.Bell], [1249, L.UserRound]].map(([x, I]) => (<div key={x as number}><B x={(x as number) - 20} y={130} w={40} h={40} r={20} bg="#fffc" onClick={() => {}} /><Ic n={I as L.LucideIcon} x={x as number} y={150} s={18} style={{ pointerEvents: "none" }} /></div>))}

      {card(0, 362, 408, 188, 188, "t09/move", "Move", 388, 558)}
      {card(1, 569, 408, 341, 188, "t09/music", "Music", 595, 558)}
      {card(2, 727, 202, 183, 188, "t09/sleep", "Sleep", 754, 352)}
      {card(3, 319, 221, 390, 214, "t09/meditate", "Meditate", 345, 388, 2)}
      <B x={641} y={368} w={40} h={40} r={20} bg="#fff" style={{ zIndex: 3, boxShadow: "0 4px 14px #0001" }} onClick={() => setPlay(true)} />
      <Ic n={L.ArrowUpRight} x={661} y={388} s={15} c={OR} sw={2.4} style={{ zIndex: 4, pointerEvents: "none" }} />

      <T x={360} y={680} s={17} wt={600}>Recommended</T>
      {["Mindfulness", "Focus", "Relaxation"].map((c, i) => {
        const [x, w] = [[641, 101], [750, 62], [820, 90]][i];
        return (<div key={c}><B x={x} y={661} w={w} h={38} r={19} bg={chip === i ? "#fff" : "#ffffff22"} onClick={() => setChip(i)} style={{ border: "1px solid #fff8", boxShadow: chip === i ? "0 8px 18px -10px #0004" : "none" }} /><T x={x + w / 2} y={680} s={11.5} wt={chip === i ? 600 : 400} al="c" style={{ pointerEvents: "none" }}>{c}</T></div>);
      })}
      {([["Mindful Moments", "Alex Morgan"], ["Breath of Balance", "Sara Lee"], ["Calm Flow Journey", "Daniel Cru"]] as const).map(([t, who], i) => {
        const x = [360, 549, 739][i];
        return (
          <div key={t}>
            <Im src={a(`t09/r${(i + chip) % 3}`)} x={x} y={i ? 719 : 717} w={172} h={137} r={20} className="lift" />
            <B x={x + 143} y={726 + (i ? 1 : -1)} w={21} h={21} r={11} bg="#fff" onClick={() => setSaved(saved.map((v, k) => (k === i ? !v : v)))} />
            <Ic n={L.Bookmark} x={x + 153.500} y={736.500 + (i ? 1 : -1)} s={11} c="#555" fill={saved[i] ? "#555" : "none"} style={{ pointerEvents: "none" }} />
            <T x={x} y={874 + (i ? 0 : 1)} s={13.5} wt={500}>{t}</T>
            <T x={x} y={896} s={11} c="#6e6670">{who}&nbsp; •&nbsp; 5 Min</T>
          </div>
        );
      })}

      <B x={938} y={201} w={331} h={702} r={24} bg="linear-gradient(180deg,#f4f2f4cc,#eee4f4aa 55%,#e4d0f6aa)" style={{ border: "1px solid #fff", boxSizing: "border-box" }} />
      <B x={985} y={208} w={236} h={190} style={{ backgroundImage: "radial-gradient(#c9a9b055 2px, transparent 2px)", backgroundSize: "11px 11px", maskImage: "radial-gradient(closest-side, #000, transparent)" }} />
      <Im src={a("t09/orb")} x={1074} y={228} w={60} h={60} r={30} className="breathe" style={{ boxShadow: "0 16px 30px #e2607055" }} />
      <T x={1103} y={328} s={25} al="c">Good Morning</T>
      <T x={1103} y={358} s={25} al="c"><b style={{ fontWeight: 600 }}>Andrew,</b> What’s on</T>
      <T x={1103} y={388} s={25} al="c">your mind?</T>
      <B x={1201} y={434} w={17} h={17} r={9} bg="radial-gradient(circle at 35% 35%,#e8a090,#8a1a20)" /><T x={1248} y={443} s={11.5} wt={600} al="r">You</T>
      {["Hi, I’ve been curious about meditation,", "but honestly, I don’t really know where to", "start. Can you help me with that?"].map((l, i) => <T key={i} x={1249} y={471 + i * 19.5} s={11} al="r">{l}</T>)}
      <B x={958} y={536} w={291} h={1} bg="#0000001a" />
      <Im src={a("t09/orb")} x={959} y={554} w={17} h={17} r={9} /><T x={982} y={563} s={11.5} wt={600}>Sense</T>
      {(sent ? ["Lovely question. Take one slow breath in,", "hold for a moment, and let it go.", "I’ll stay with you for five minutes."] : ["Absolutely 🌿 Meditation is just about", "being present and gentle with yourself.", "Let’s start simple — I’ll guide you.\""]).map((l, i) => <T key={i} x={958} y={591 + i * 19.5} s={11}>{l}</T>)}
      <Ic n={L.ThumbsUp} x={965} y={653} s={12} onClick={() => {}} /><Ic n={L.ThumbsDown} x={989} y={653} s={12} onClick={() => {}} />
      <B x={958} y={677} w={291} h={76} r={38} bg="#fffc" style={{ boxShadow: "0 12px 26px -14px #0003" }} />
      <Im src={a("t09/ses")} x={972} y={693} w={43} h={43} r={22} className={play ? "spin-slow" : ""} />
      <T x={1025} y={706} s={12.5} wt={600}>Ease into Sleep</T><T x={1025} y={725} s={11} c="#777">Meditation&nbsp; | &nbsp;5 Min</T>
      <B x={1198} y={698} w={34} h={34} r={17} bg="#fff" onClick={() => setPlay(!play)} style={{ boxShadow: "0 4px 12px #0001" }} />
      <Ic n={play ? L.Pause : L.Play} x={1216} y={715} s={13} c={OR} fill={OR} style={{ pointerEvents: "none" }} />
      <B x={958} y={831} w={291} h={45} r={23} bg="#fffc" />
      <input value={msgs} onChange={(e) => setMsgs(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { setSent(true); setMsgs(""); } }} placeholder="Ask Anything..." style={{ position: "absolute", left: 972, top: 841, width: 195, height: 25, border: 0, outline: 0, background: "transparent", fontSize: 12.5, fontFamily: "inherit" }} />
      <Ic n={L.Mic} x={1192} y={854} s={16} /><Ic n={L.Send} x={1222} y={854} s={15} onClick={() => { setSent(true); setMsgs(""); }} />
    </Canvas>
  );
}
