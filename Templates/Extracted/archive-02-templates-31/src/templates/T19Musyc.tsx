import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Dots, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

const PU = "#8678c8", INK = "#33334f", MU = "#9a98ac", OR = "linear-gradient(90deg,#ffb430,#ff9a3c)";

export default function Musyc() {
  const pl = usePlayer(99, 205, true);
  const [nav, setNav] = useState(0);
  const [lists, setLists] = useState(["Musik Bagus", "Musik Jelek", "Musik Harun"]);
  const [follow, setFollow] = useState(false);
  const [likes, setLikes] = useState([true, false]);
  const navs = [["Home", L.House, 259], ["Discover", L.Compass, 294], ["Podcast", L.Mic, 329], ["Radio", L.Radio, 364], ["Albums", L.Album, 441], ["Songs", L.Music2, 476], ["Artists", L.UserRound, 511]] as const;
  return (
    <Canvas w={1200} h={900} bg="#e5e9ec" font="Poppins, sans-serif" style={{ color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 900 }}>
        <B x={95} y={122} w={1011} h={657} r={14} bg="#fff" style={{ boxShadow: "0 24px 60px #5a608022" }} />
        <B x={95} y={122} w={176} h={590} r="14px 0 0 0" bg="linear-gradient(180deg,#fdf6f0,#f8f8fc 40%,#ecedf8)" />
        <Dots x={114} y={137} d={10} gap={6} />
        <svg style={{ position: "absolute", left: 133, top: 167 }} width="100" height="36" fill="none" stroke={PU} strokeLinecap="round"><path d="M22 10Q49-6 77 8" strokeWidth="4" /><path d="M4 16v13M95 16v13" strokeWidth="7" /></svg>
        <T x={182} y={189} s={22} wt={700} al="c" c={PU} ls={-0.5}>musyc</T>
        <T x={115} y={228} s={10.500} wt={700} ls={0.6}>MENU</T><T x={115} y={411} s={10.500} wt={700} ls={0.6}>LIBRARY</T><T x={115} y={558} s={10.500} wt={700} ls={0.6}>PLAYLIST</T>
        <Ic n={L.Plus} x={241} y={558} s={15} onClick={() => setLists([...lists.slice(-2), `Musik Baru ${lists.length}`])} />
        {lists.map((t, i) => (<div key={t + i}><Ic n={L.ListMusic} x={123} y={589 + i * 34.500} s={13} c="#a7a5b8" /><T x={139} y={590 + i * 34.500} s={11} c={MU}>{t}</T></div>))}
        <B x={95} y={navs[nav][2] - 17} w={176} h={35} bg="#e4e2f5" style={{ borderRight: "0", transition: "top .25s" }} />
        <B x={261} y={navs[nav][2] - 6} w={12} h={12} r={4} bg={PU} style={{ transition: "top .25s" }} />
        {navs.map(([l, I, y], i) => (
          <div key={l}><Ic n={I} x={123} y={y} s={14} c={nav === i ? PU : "#a7a5b8"} fill={i === 0 ? (nav === 0 ? PU : "#a7a5b8") : "none"} sw={2.200} /><T x={139} y={y + 1} s={11} c={nav === i ? PU : MU} wt={nav === i ? 500 : 400} onClick={() => setNav(i)}>{l}</T></div>
        ))}

        <B x={292} y={143} w={32} h={32} r={16} style={{ border: "1px solid #d8d8e4", boxSizing: "border-box" }} /><Ic n={L.ChevronLeft} x={308} y={159} s={14} c={MU} />
        <B x={330} y={143} w={32} h={32} r={16} style={{ border: "1px solid #d8d8e4", boxSizing: "border-box" }} /><Ic n={L.ChevronRight} x={346} y={159} s={14} c={MU} />
        <B x={432} y={143} w={330} h={32} r={16} bg="#f4f4f7" /><Ic n={L.Search} x={455} y={159} s={13} />
        <input placeholder="Search artists, songs, or podcasts ..." style={{ position: "absolute", left: 466, top: 148, width: 280, height: 22, border: 0, outline: 0, background: "transparent", fontSize: 10, fontFamily: "inherit" }} />
        <B x={768} y={143} w={74} h={32} r={16} bg={OR} onClick={() => {}} style={{ boxShadow: "0 6px 12px #ff9a3c44" }} /><Ic n={L.SlidersHorizontal} x={790} y={159} s={13} c="#fff" /><T x={802} y={159} s={10} c="#fff" style={{ pointerEvents: "none" }}>Filter</T>
        <B x={858} y={143} w={32} h={32} r={16} bg="#f4f4f7" style={{ border: "1px solid #dcdce6", boxSizing: "border-box" }} /><Ic n={L.Bell} x={874} y={159} s={13} fill={INK} /><B x={876} y={151} w={6} h={6} r={3} bg="#e44" />

        <T x={292} y={200} s={10.500} c={MU}>What's Hot?</T><T x={292} y={223} s={19} wt={600}>Trending Now</T><T x={890} y={226} s={11} al="r" c={MU}>See All</T>
        <div style={{ position: "absolute", left: 292, top: 244, width: 599, height: 130, background: "linear-gradient(100deg,#9180c4,#7d80cc 45%,#8590d8)", clipPath: "path('M14 0H585Q599 0 599 14V62C599 80 578 74 577 92C576 105 575 130 556 130H42C24 130 25 108 18 92C10 76 0 78 0 62V14Q0 0 14 0Z')" }}>
          <img src={a("t19/banner")} alt="" style={{ position: "absolute", left: 250, top: 0, width: 300, height: 130, objectFit: "cover", opacity: 0.9, maskImage: "linear-gradient(90deg,#0000,#000 30%,#000 70%,#0000)" }} />
        </div>
        <B x={292} y={373} w={590} h={1} bg="#e4e4ec" />
        <T x={346} y={268} s={10.500} c="#fff" wt={500}>PLAYLIST</T><T x={346} y={292} s={18} wt={600} c="#fff">Top Song of The Month</T>
        <B x={346} y={320} w={71} h={32} r={16} bg={OR} onClick={pl.toggle} /><Ic n={pl.on ? L.Pause : L.Play} x={368} y={336} s={12} fill="#fff" c="#fff" style={{ pointerEvents: "none" }} /><T x={379} y={336} s={10} c="#fff" style={{ pointerEvents: "none" }}>{pl.on ? "Pause" : "Play"}</T>
        <B x={425} y={320} w={62} h={32} r={16} bg="#f4f2f8" onClick={() => setFollow(!follow)} /><T x={456} y={336} s={10} al="c" style={{ pointerEvents: "none" }}>{follow ? "Following" : "Follow"}</T>
        <Ic n={L.Ellipsis} x={511} y={336} s={16} c="#fff" />

        <T x={292} y={401} s={16} wt={600}>Made For You</T><T x={890} y={403} s={11} al="r" c={MU}>See All</T>
        {[["Fantastic Mix", "MBNel, Justin Bieber"], ["Discover Monthly", "CJR, Sheila On 7 and iKON"], ["Coffee Max", "Tower, Black Pink and RAWI"], ["New Releases", "Tulus, Tidak Tulus, and Vespa"], ["Daily Musics", "Owl Town, One Direction and..."]].map(([t, s], i) => {
          const x = [297, 419, 541, 664, 786][i];
          return (<div key={t}><Im src={a(`t19/m${i}`)} x={x} y={427} w={101} h={100} r={8} className="lift" style={{ boxShadow: "0 10px 16px -6px #0004" }} /><T x={x} y={537} s={9.500} wt={500}>{t}</T><T x={x} y={550} s={6.800} c={MU}>{s}</T></div>);
        })}
        <T x={292} y={590} s={16} wt={600}>Popular</T><T x={890} y={592} s={11} al="r" c={MU}>See All</T>
        <B x={292} y={609} w={599} h={51} r={4} bg="linear-gradient(90deg,#fff 10%,#fdeed8 45%,#eeeef8 80%,#e4e4f4)" />
        <Ic n={L.AudioLines} x={301} y={634} s={17} c={PU} />
        <T x={292} y={688} s={11.500} wt={600}>#2</T>
        {[["After School", "Weekly", "We Are", "151,818,835", "3:25"], ["Talk That Talk", "TWICE", "BETWEEN 1&2", "111,332,105", "2:56"]].map((r, i) => {
          const y = 634 + i * 54;
          return (
            <div key={r[0]}>
              <Im src={a(`t19/p${i}`)} x={325} y={y - 20} w={40} h={40} r={7} />
              <T x={376} y={y - 7} s={11} c={i ? INK : "#6a6ac8"} wt={500}>{r[0]}</T><T x={376} y={y + 9} s={9} c={i ? MU : "#6a6ac8"}>{r[1]}</T>
              <T x={537} y={y} s={10} c={i ? "#55556a" : "#7a7ac0"}>{r[2]}</T>
              <Ic n={L.Music} x={642} y={y} s={11} /><T x={652} y={y} s={10} c="#6a6a88">{r[3]}</T>
              <Ic n={L.Clock} x={740} y={y} s={11} /><T x={750} y={y} s={10} c="#6a6a88">{r[4]}</T>
              <Ic n={L.Heart} x={820} y={y} s={14} c={likes[i] ? "#e8423f" : INK} fill={likes[i] ? "#e8423f" : "none"} onClick={() => setLikes(likes.map((v, k) => (k === i ? !v : v)))} />
              <Ic n={L.Ellipsis} x={868} y={y} s={15} />
            </div>
          );
        })}

        <B x={912} y={122} w={194} h={58} r="0 14px 14px 14px" bg="linear-gradient(90deg,#f4f4fc,#fdf4ee)" />
        <Im src={a("t19/me")} x={925} y={133} w={34} h={34} r={17} />
        <T x={969} y={142} s={9.500} wt={600}>Muhammad Afin</T><T x={969} y={157} s={8} c={MU}>Free User</T><Ic n={L.EllipsisVertical} x={1086} y={149} s={14} />
        <T x={928} y={205} s={12} wt={600}>Section header</T><T x={1090} y={206} s={10} al="r" c={MU}>See All</T>
        {[["Cool (Your Rainow)", "NMIXX"], ["I Don't Wanna Go Out", "Wet Leg"], ["Abang Tukang Bakso", "Cravity"], ["Mari Sini Saya tidak beli", "Zhang Yi Xing"], ["HIGH", "The Chainsmokers"]].map(([t, s], i) => {
          const y = 241 + i * 45.500;
          return (<div key={t}><Im src={a(`t19/s${i}`)} x={928} y={y - 18} w={37} h={37} r={7} onClick={() => pl.setT(0)} /><T x={974} y={y - 8} s={9.500} wt={500}>{t}</T><T x={974} y={y + 8} s={8} c={MU}>{s}</T></div>);
        })}
        <B x={928} y={458} w={162} h={226} r={14} bg="linear-gradient(150deg,#8f88d0,#8678c8 50%,#a98ad0)" style={{ boxShadow: "0 16px 30px #8678c855", overflow: "hidden" }}>
          <svg width="162" height="226" fill="none" stroke="#fff" strokeOpacity=".28">{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M0 ${240 - i * 2}Q${60 + i * 8} ${130 + i * 9} 170 ${90 + i * 13}`} />)}{Array.from({ length: 12 }, (_, i) => <path key={"v" + i} d={`M${40 + i * 12} 226Q${90 + i * 8} 170 ${150 + i * 6} 90`} />)}</svg>
        </B>
        <T x={944} y={483} s={10} c="#fff" wt={500} ls={0.5}>FOR YOU</T>
        {["Get Your Free", "Premium Now", "For 1 Month"].map((l, i) => <T key={l} x={944} y={517 + i * 21} s={15.500} wt={600} c="#fff">{l}</T>)}
        {["Let's upgrade your", "account to premium for", "better experiences"].map((l, i) => <T key={l} x={944} y={585 + i * 13} s={9} c="#ecebff">{l}</T>)}
        <B x={944} y={636} w={94} h={31} r={16} bg={OR} onClick={() => {}} /><T x={991} y={652} s={10} c="#fff" al="c" style={{ pointerEvents: "none" }}>Get Premium</T>

        <B x={95} y={711} w={1011} h={68} r="0 0 14px 14px" bg="linear-gradient(90deg,#f6f6fc 40%,#fff1d8 75%,#eceaf6)" style={{ boxShadow: "0 -4px 14px #0000000a" }} />
        <Im src={a("t19/now")} x={115} y={722} w={47} h={46} r={9} />
        <T x={170} y={737} s={12} wt={500}>After Working</T><T x={170} y={754} s={10.500} c="#66667a">Moonthly</T>
        <Ic n={L.Heart} x={281} y={745} s={16} c="#e8423f" fill="#e8423f" />
        {[[347, L.SkipBack], [423, L.SkipForward]].map(([x, I], i) => (<div key={i}><B x={(x as number) - 16} y={729} w={32} h={32} r={16} bg="#eeeef4" onClick={() => pl.setT(i ? 204 : 0)} style={{ border: "1px solid #d4d4e0" }} /><Ic n={I as L.LucideIcon} x={x as number} y={746} s={11} fill={INK} style={{ pointerEvents: "none" }} /></div>))}
        <B x={372} y={729} w={32} h={32} r={16} bg={PU} onClick={pl.toggle} /><Ic n={pl.on ? L.Pause : L.Play} x={388} y={745} s={13} fill="#fff" c="#fff" style={{ pointerEvents: "none" }} />
        <T x={505} y={745} s={11} al="r" c={PU} wt={500}>{fmt(pl.t)}</T>
        <Slider x={518} y={745} w={398} v={pl.p} onChange={pl.seek} th={10} track="#e4e2ee" fill="linear-gradient(90deg,#7f7ec4,#9678c8)" />
        <T x={929} y={745} s={11}>3:25</T>
        <Ic n={L.Volume2} x={1002} y={745} s={15} fill={INK} /><Ic n={L.Shuffle} x={1039} y={745} s={15} /><Ic n={L.Repeat} x={1076} y={745} s={15} />
      </div>
    </Canvas>
  );
}
