import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, Slider, T, usePlayer, fmt } from "../kit";

const INK = "#1b1b3a", MU = "#9a9ab0", GR = "linear-gradient(90deg,#f78fe8,#8f84f5)";
const songs = [["Skyline", "Khalid", "Skyline", 200], ["Flowers", "Miley Cyrus", "Endless Summer", 201], ["Can I Get It", "Adele", "30", 210], ["CUFF IT", "Beyonce", "RENAISSANCE", 225], ["Love Again", "Dua Lipa", "Future Nostalgia", 258], ["Bones", "Imagine Dragons", "Mercury - Acts 1 & 2", 165]] as const;

export default function Musicon() {
  const [cur, setCur] = useState(2);
  const pl = usePlayer(168, songs[cur][3], true);
  const [nav, setNav] = useState(0);
  const [like, setLike] = useState(true);
  const [vol, setVol] = useState(0.65);
  const pick = (i: number) => { setCur((i + 6) % 6); pl.setT(0); if (!pl.on) pl.toggle(); };
  return (
    <Canvas w={1200} h={853} bg="#f4f8fd" font="Manrope, sans-serif" style={{ color: INK }}>
      <B x={292} y={0} w={616} h={853} r={22} bg="#fff" />
      <T x={33} y={55} s={55} ff="'Gloock', serif" ls={-1.5} style={{ background: "linear-gradient(90deg,#f878e8,#a883f0)", WebkitBackgroundClip: "text", color: "transparent" }}>Musicon</T>
      <T x={33} y={113} s={13} wt={700}>Menu</T><T x={33} y={393} s={13} wt={700}>Library</T>
      {([["Home", L.House, 141], ["Genres", L.AudioLines, 181], ["Albums", L.Files, 221], ["Artists", L.UserRound, 261], ["Podcasts", L.Mic, 301], ["Radio", L.Disc, 341], ["Recent", L.Search, 421], ["Liked Songs", L.Heart, 461], ["Favourite Artist", L.Star, 501], ["Playlist", L.Files, 541], ["Create Playlist", L.Plus, 588]] as const).map(([l, I, y], i) => (
        <div key={l}><Ic n={I} x={43} y={y} s={17} fill={i === 0 && nav === 0 ? INK : "none"} c={nav === i ? "#8f5cf0" : INK} /><T x={66} y={y} s={13.500} wt={nav === i ? 700 : 500} c={nav === i ? "#1b1b3a" : "#2c2c48"} onClick={() => setNav(i)}>{l}</T></div>
      ))}
      <Ic n={L.ChevronLeft} x={321} y={56} s={19} /><Ic n={L.ChevronRight} x={369} y={56} s={19} />
      <B x={458} y={39} w={433} h={33} r={17} bg="#f4f6f9" /><Ic n={L.Search} x={862} y={56} s={18} />
      <input style={{ position: "absolute", left: 475, top: 43, width: 370, height: 26, border: 0, outline: 0, background: "transparent", fontSize: 13 }} />
      <Im src={a("t14/banner")} x={309} y={100} w={583} h={200} r={18} />
      <T x={328} y={215} s={12} wt={500}>Playlist</T>
      <T x={328} y={247} s={29} ff="'Gloock', serif" c="#3a3ab8" ls={-0.5}>Everyday Favorites</T>
      <T x={328} y={274} s={10.500} c="#66668a">260 songs, about 10 hr</T>
      <T x={325} y={328} s={13} al="c">#</T><T x={358} y={328} s={13}>Title</T><T x={658} y={328} s={13}>Album</T><T x={887} y={328} s={13} al="r">Time</T>
      <B x={308} y={339} w={583} h={1.500} bg="#b8b8c8" />
      <B x={300} y={353 + cur * 60} w={600} h={47} bg="#f4f7fc" style={{ borderLeft: "2px solid #8a8aa8", transition: "top .3s" }} />
      {songs.map(([t, ar, al, d], i) => {
        const y = 377 + i * 60;
        return (
          <div key={t}>
            <B x={300} y={y - 25} w={600} h={50} onClick={() => pick(i)} />
            {cur === i ? <Ic n={pl.on ? L.CirclePause : L.CirclePlay} x={325} y={y + 1} s={18} sw={1.500} onClick={pl.toggle} /> : <T x={325} y={y} s={12.500} al="c">{i + 1}</T>}
            <Im src={a(`t14/c${i}`)} x={358} y={y - 24} w={47} h={47} r={7} style={{ pointerEvents: "none" }} />
            <T x={418} y={y - 11} s={13.500} wt={500}>{t}</T><T x={418} y={y + 12} s={11.500} c={MU}>{ar}</T>
            <T x={659} y={y} s={i < 2 ? 11.500 : 13} wt={500}>{al}</T>
            <T x={887} y={y} s={11.500} wt={500} al="r">{fmt(d)}</T>
          </div>
        );
      })}
      <B x={309} y={730} w={582} h={109} r={18} bg="#f4f9fd" />
      <Ic n={L.ExternalLink} x={332} y={766} s={16} /><Ic n={L.Airplay} x={365} y={766} s={17} />
      <Ic n={L.Repeat} x={513} y={766} s={17} /><Ic n={L.Rewind} x={553} y={766} s={17} onClick={() => pick(cur - 1)} />
      <B x={583} y={749} w={34} h={34} r={17} bg="#cfd0e0" onClick={pl.toggle} /><Ic n={pl.on ? L.Pause : L.Play} x={600} y={766} s={17} style={{ pointerEvents: "none" }} />
      <Ic n={L.FastForward} x={646} y={766} s={17} onClick={() => pick(cur + 1)} /><Ic n={L.Shuffle} x={686} y={766} s={17} onClick={() => pick(Math.floor(Math.random() * 6))} />
      <Ic n={L.Volume2} x={788} y={766} s={17} />
      <Slider x={805} y={766} w={73} v={vol} onChange={setVol} th={3} track="#b8b8c8" fill={GR} />
      <T x={346} y={811} s={11.500} al="r" wt={500}>{fmt(pl.t)}</T>
      <Slider x={359} y={810} w={481} v={pl.p} onChange={pl.seek} th={3} track="#8d8da0" fill={GR} />
      <T x={853} y={811} s={11.500} wt={500}>{fmt(songs[cur][3])}</T>

      <Im src={a("t14/me")} x={928} y={36} w={40} h={40} r={8} />
      <T x={976} y={45} s={13} wt={500}>Olive Cooper</T><T x={976} y={67} s={11} c={MU}>premium account</T>
      <Ic n={L.Bell} x={1156} y={55} s={17} />
      <T x={928} y={113} s={13} wt={600}>Recent Played</T><T x={1166} y={113} s={11} al="r" wt={500}>See All</T>
      {[2, 3, 1].length && ([["Can I Get It", "Adele", 2], ["CUFF IT", "Beyonce", 3], ["Flowers", "Miley Cyrus", 1], ["West Coast", "Imagine Dragons", 0], ["WAKE UP!", "Zivert", 4], ["Thunder", "Imagine Dragons", 5]] as const).map(([t, ar, k], i) => {
        const y = 164 + i * 60;
        return (<div key={t}><Im src={a(`t14/rc${i}`)} x={928} y={y - 23} w={47} h={47} r={7} onClick={() => pick(k)} /><T x={988} y={y - 11} s={13} wt={600}>{t}</T><T x={988} y={y + 12} s={11.500} c={MU}>{ar}</T><Ic n={L.EllipsisVertical} x={1156} y={y} s={15} /></div>);
      })}
      <Im src={cur === 2 ? a("t14/big") : a(`t14/c${cur}`)} x={928} y={515} w={235} h={235} r={16} />
      <T x={928} y={778} s={13.500} wt={600}>{songs[cur][0]}</T><T x={928} y={801} s={11.500} c={MU}>{songs[cur][1]}</T>
      <Ic n={L.Heart} x={1156} y={789} s={17} c="#c77df0" fill={like ? "#c77df0" : "none"} onClick={() => setLike(!like)} />
    </Canvas>
  );
}
