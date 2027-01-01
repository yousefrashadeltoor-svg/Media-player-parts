import * as L from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Dots, Ic, Im, Scrub, Slider, T, Wave, usePlayer } from "../kit";

const LINE = "#e6e6e8", INK = "#151515", GR = "#6b6b70";

export default function CutCut() {
  const pl = usePlayer(1.1, 6.4);
  const [tab, setTab] = useState(0);
  const [rt, setRt] = useState(1);
  const [ratio, setRatio] = useState(0);
  const [zoom, setZoom] = useState(0.62);
  const [nav, setNav] = useState(0);
  const [gen, setGen] = useState(24);
  const [vis, setVis] = useState([true, true, true, true, true]);
  const head = 302 + pl.t * 151;
  const btn = (x: number, y: number, I: L.LucideIcon, s = 27, fn?: () => void) => (
    <>
      <B x={x - s / 2} y={y - s / 2} w={s} h={s} r={7} bg="#fff" onClick={fn} style={{ boxShadow: `0 0 0 1px ${LINE}` }} />
      <Ic n={I} x={x} y={y} s={13} c={INK} style={{ pointerEvents: "none" }} />
    </>
  );
  return (
    <Canvas w={1372} h={1029} bg="#c6c6c6" style={{ color: INK }}>
      <B x={66} y={47} w={1241} h={934} r={20} bg="#e9e9ea" style={{ boxShadow: "0 0 0 1px #fff, 0 20px 50px #0002" }} />
      <Dots x={87} y={69} d={11} gap={6} />
      <Ic n={L.PanelLeft} x={177} y={74} s={17} c={GR} /><Ic n={L.ChevronLeft} x={217} y={74} s={19} c={GR} /><Ic n={L.ChevronRight} x={244} y={74} s={19} c="#aaa" />
      <Ic n={L.ShieldHalf} x={424} y={74} s={16} c={GR} />
      <B x={442} y={62} w={502} h={25} r={7} bg="#e0e0e2" />
      <Ic n={L.Lock} x={663} y={75} s={10} c={GR} /><T x={674} y={75} s={11} c="#333">cutcut.com</T>
      <Ic n={L.RotateCw} x={932} y={74} s={13} c={GR} />
      <Ic n={L.CircleArrowDown} x={1227} y={74} s={15} c={GR} /><Ic n={L.Plus} x={1255} y={74} s={16} c={GR} /><Ic n={L.Copy} x={1282} y={74} s={15} c={GR} />
      <B x={72} y={101} w={1228} h={874} r="10px 10px 16px 16px" bg="#f4f4f5" />
      <B x={72} y={101} w={66} h={874} r="10px 0 0 16px" bg="#fff" style={{ borderRight: `1px solid ${LINE}` }} />
      <svg style={{ position: "absolute", left: 87, top: 125 }} width="36" height="36" viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill={INK} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x="16.8" y="3" width="2.4" height="11" fill="#fff" transform={`rotate(${i * 30} 18 18)`} />)}</svg>
      <B x={83} y={180 + nav * 58} w={44} h={43} r={9} bg="#f1f1f2" style={{ transition: "top .25s" }} />
      {([["Home", L.House], ["Projects", L.FolderClosed], ["Templates", L.Rows3], ["Brand Kit", L.Shapes], ["Assets", L.Sparkles], ["Audio", L.FileMusic]] as const).map(([l, I], i) => (
        <div key={l}><Ic n={I} x={105} y={195 + i * 58} s={14} c={INK} fill={INK} onClick={() => setNav(i)} /><T x={105} y={212 + i * 58} s={9.5} al="c" c={GR} onClick={() => setNav(i)}>{l}</T></div>
      ))}
      <Ic n={L.CircleHelp} x={105} y={818} s={14} c={INK} /><T x={105} y={836} s={9.5} al="c" c={GR}>Help</T>
      <Ic n={L.Settings} x={105} y={876} s={14} c={INK} /><T x={105} y={894} s={9.5} al="c" c={GR}>Settings</T>
      <Im src={a("t05/me")} x={91} y={927} w={28} h={28} r={8} />

      <B x={159} y={125} w={20} h={20} r={6} bg="#fff" /><Ic n={L.ArrowLeft} x={169} y={135} s={11} />
      <T x={188} y={135} s={13.5} wt={600}>happy-happy.mp4</T><Ic n={L.Pencil} x={312} y={134} s={12} c={GR} />
      <Ic n={L.CloudUpload} x={892} y={134} s={13} c={GR} /><T x={905} y={135} s={9.5} c={GR}>Last saved 16 minutes ago</T>
      <Im src={a("t05/collab")} x={1032} y={121} w={38} h={26} r={13} />
      <Ic n={L.PanelRight} x={1096} y={134} s={14} />
      <B x={1122} y={119} w={72} h={31} r={8} bg="#fff" onClick={() => {}} /><Ic n={L.Share2} x={1139} y={134} s={13} /><T x={1152} y={135} s={11.5} wt={500}>Share</T>
      <B x={1204} y={119} w={75} h={31} r={8} bg={INK} onClick={() => {}} /><Ic n={L.Upload} x={1221} y={134} s={13} c="#fff" /><T x={1234} y={135} s={11.5} c="#fff" wt={500} style={{ pointerEvents: "none" }}>Export</T>

      {/* لوحة الوسائط */}
      <B x={159} y={167} w={282} h={440} r={11} bg="#fff" style={{ boxShadow: `0 0 0 1px ${LINE}` }} />
      <B x={159} y={167} w={282} h={28} r="11px 11px 0 0" bg="#f0f0f1" />
      <B x={159 + [0, 66, 122, 194][tab]} y={167} w={[66, 56, 72, 88][tab]} h={29} r="9px 9px 0 0" bg="#fff" style={{ transition: "all .2s" }} />
      {([["Media", L.SquarePlay, 176], ["Text", L.Type, 243], ["Effects", L.Shapes, 301], ["Transitions", L.BetweenVerticalEnd, 370]] as const).map(([l, I, x], i) => (
        <div key={l}><Ic n={I} x={x} y={180} s={12} /><T x={x + 12} y={181} s={10} wt={500} onClick={() => setTab(i)}>{l}</T></div>
      ))}
      <B x={173} y={208} w={191} h={27} r={7} bg="#f0f0f1" /><Ic n={L.Search} x={186} y={222} s={12} c={GR} /><T x={199} y={222} s={10} c="#999">Search</T>
      <B x={372} y={208} w={54} h={26} r={7} style={{ boxShadow: `0 0 0 1px ${LINE}` }} /><Ic n={L.ListFilter} x={389} y={222} s={12} /><Ic n={L.ChevronDown} x={410} y={222} s={12} />
      <B x={175} y={247} w={119} h={82} r={9} bg="#f4f4f5" onClick={() => {}} /><Ic n={L.ImagePlus} x={234} y={279} s={15} /><T x={234} y={299} s={10} al="c">Import</T>
      {([[304, 246, 0, "Stand pose.mp4"], [173, 359, 1, "Start with coach.mp4"], [304, 359, 2, "Start.mp4"], [173, 471, 3, "Start with coach [1].mp4"], [304, 471, 4, "Start [1].mp4"]] as const).map(([x, y, i, l]) => (
        <div key={i}>
          <Im src={a(`t05/th${i}`)} x={x} y={y} w={122} h={84} r={9} onClick={() => pl.setT(i * 1.1)} />
          <T x={x} y={y + 98} s={9.5} wt={500}>{l}</T>
        </div>
      ))}

      {/* المعاينة */}
      <B x={455} y={165} w={567} h={444} r={11} bg="#fff" />
      <div style={{ position: "absolute", left: 457, top: 167, width: 562, height: 368, borderRadius: 10, overflow: "hidden" }}>
        <img src={a("t05/main")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${pl.on ? 1.08 : 1})`, transition: "transform 5s linear" }} />
      </div>
      <B x={654} y={483} w={168} h={25} r={7} bg="#201c1ccc" />
      <T x={738} y={496} s={10} c="#fff" al="c">{["Come on superman say it stupid line", "Don't suppose you could convince…", "She said, \"It's not now or never\"", "Superman, don't hold back"][Math.min(3, Math.floor(pl.t / 1.7))]}</T>
      <B x={475} y={559} w={153} h={27} r={7} style={{ boxShadow: `0 0 0 1px ${LINE}` }} />
      <T x={485} y={573} s={10}>00:00:0{Math.floor(pl.t)}:{String(Math.floor((pl.t % 1) * 60)).padStart(2, "0")}</T><T x={551} y={573} s={10}>/</T><T x={563} y={573} s={10} c="#1896b0">00:13:52:27</T>
      {btn(738, 573, pl.on ? L.Pause : L.Play, 27, pl.toggle)}
      {btn(913, 573, L.Music2)}{btn(951, 573, L.Crop)}{btn(988, 573, L.Maximize2)}

      {/* لوحة الذكاء */}
      <B x={1035} y={167} w={244} h={440} r={11} bg="#fff" />
      <B x={1035} y={167} w={244} h={28} r="11px 11px 0 0" bg="#f0f0f1" />
      <B x={[1035, 1121, 1217][rt]} y={167} w={[86, 96, 62][rt]} h={29} r="9px 9px 0 0" bg="#fff" />
      <Ic n={L.SquarePlus} x={1053} y={180} s={12} /><T x={1065} y={181} s={10} onClick={() => setRt(0)}>Assistant</T>
      <Ic n={L.TextSelect} x={1137} y={180} s={12} /><T x={1149} y={181} s={10} onClick={() => setRt(1)}>Text to Video</T>
      <Ic n={L.ImagePlay} x={1237} y={180} s={12} /><T x={1249} y={181} s={10} onClick={() => setRt(2)}>Image t</T>
      <T x={1049} y={214} s={11.5}>Description</T>
      <B x={1049} y={225} w={217} h={124} r={9} bg="#f1f1f2" />
      {["Create a high-energy sports video with a", "vibrant and dynamic atmosphere. Show", "athletes in intense motion running, jumping,", "training, and competing captured in cinematic", "slow motion and fast cuts. Use bold, saturated", "colors, dramatic lighting, and strong contrast..."].map((l, i) => <T key={i} x={1060} y={243 + i * 15.4} s={9.3}>{l}</T>)}
      <T x={1049} y={369} s={11.5}>Model</T>
      <B x={1050} y={382} w={215} h={29} r={8} style={{ boxShadow: `0 0 0 1px ${LINE}` }} /><Ic n={L.Cpu} x={1067} y={397} s={13} /><T x={1084} y={397} s={11} wt={500}>Google Veo 3</T><Ic n={L.ChevronDown} x={1250} y={397} s={12} />
      <T x={1049} y={432} s={11.5}>Ratio</T>
      <B x={1050} y={445} w={215} h={30} r={8} bg="#f1f1f2" />
      <B x={1053 + ratio * 42.5} y={448} w={39} h={24} r={6} bg="#fff" style={{ boxShadow: "0 1px 3px #0002", transition: "left .2s" }} />
      {["4:5", "1:1", "9:16", "16:9", "3:2"].map((r, i) => <T key={r} x={1072 + i * 42.6} y={460} s={11} al="c" onClick={() => setRatio(i)}>{r}</T>)}
      <T x={1049} y={495} s={11.5}>Duration</T>
      <B x={1050} y={508} w={215} h={29} r={8} style={{ boxShadow: `0 0 0 1px ${LINE}` }} /><Ic n={L.Hourglass} x={1067} y={523} s={12} /><T x={1084} y={523} s={11} wt={500}>10s</T><Ic n={L.ChevronDown} x={1250} y={523} s={12} />
      <T x={1049} y={582} s={10} c={GR}>My Credits</T><Ic n={L.Sparkles} x={1110} y={581} s={13} c="#2bb3d0" /><T x={1121} y={582} s={10} wt={600}>{gen}</T>
      <B x={1174} y={569} w={91} h={24} r={7} bg={INK} onClick={() => setGen(Math.max(0, gen - 4))} /><T x={1184} y={581} s={10} c="#fff" style={{ pointerEvents: "none" }}>Generate ✦ -4</T>

      {/* الخط الزمني */}
      <B x={159} y={622} w={1120} h={333} r={11} bg="#ececee" />
      <B x={159} y={655} w={1120} h={300} r={11} bg="#fff" />
      <B x={159} y={624} w={55} h={27} r={7} bg="#fff" /><Ic n={L.MousePointer2} x={176} y={637} s={12} /><Ic n={L.ChevronDown} x={197} y={637} s={12} />
      {btn(248, 637, L.Undo2)}{btn(281, 637, L.Redo2)}{btn(313, 637, L.SquareSplitHorizontal)}{btn(346, 637, L.Trash2)}{btn(378, 637, L.Bookmark)}
      {btn(1008, 637, L.Mic)}{btn(1057, 637, L.Link2)}{btn(1091, 637, L.Film)}{btn(1139, 637, L.ZoomIn, 27, () => setZoom(Math.min(1, zoom + 0.15)))}{btn(1265, 637, L.ZoomOut, 27, () => setZoom(Math.max(0, zoom - 0.15)))}
      <Slider x={1160} y={637} w={85} v={zoom} onChange={setZoom} th={3} track="#ccc" fill={INK} knob={8} knobStyle={{ background: INK }} />
      {["00.00", "01.00", "02.00", "03.00", "04.00", "05.00", "06.00"].map((t, i) => (
        <div key={t}>
          <T x={302 + i * 151} y={674} s={10} al="c" c={GR}>{t}</T>
          {i < 6 && Array.from({ length: 10 }, (_, k) => <B key={k} x={332 + i * 151 + k * 10} y={668} w={1} h={k % 3 === 0 ? 8 : 5} bg="#ccc" />)}
        </div>
      ))}
      {[717, 762, 813, 871, 922].map((y, i) => (
        <div key={y}>
          {btn(186, y, L.Lock)}{btn(220, y, vis[i] ? L.Eye : L.EyeOff, 27, () => setVis(vis.map((v, k) => (k === i ? !v : v))))}{btn(254, y, L.Volume2)}
          <B x={282} y={y - 25 + (i === 0 ? 8 : 0) + (i === 1 ? 7 : 0) + (i === 4 ? 8 : 0)} w={984} h={i < 2 || i === 4 ? 34 : 50} r={8} bg="#f4f4f5" />
        </div>
      ))}
      <div style={{ opacity: vis[0] ? 1 : 0.25 }}>
        {[[283, 413], [865, 401]].map(([x, w]) => (
          <div key={x}><B x={x} y={701} w={w} h={34} r={8} bg="#d269d6" onClick={() => {}} /><B x={x + 6} y={706} w={24} h={24} r={6} bg="#ffffff33" /><Ic n={L.Shapes} x={x + 18} y={718} s={13} c="#fff" fill="#fff" /><T x={x + 41} y={718} s={9.5} c="#fff">Sport Effects</T></div>
        ))}
      </div>
      <div style={{ opacity: vis[1] ? 1 : 0.25 }}>
        {([[384, 232, "Come on superman say it stupid line"], [620, 231, "Don't suppose you could convince your love"], [855, 232, "She said, \"It's not now or never"], [1090, 176, "Superman, don't hold back, just"]] as const).map(([x, w, l]) => (
          <B key={x} x={x} y={745} w={w} h={34} r={8} bg="#3aaec6" style={{ overflow: "hidden" }} onClick={() => {}}>
            <B x={6} y={5} w={24} h={24} r={6} bg="#ffffff33" /><Ic n={L.Type} x={18} y={17} s={12} c="#fff" /><T x={40} y={17} s={9.5} c="#fff">{l}</T>
          </B>
        ))}
      </div>
      <div style={{ opacity: vis[2] ? 1 : 0.25 }}>
        <Im src={a("t05/s0")} x={283} y={789} w={413} h={48} r={8} style={{ border: `2px solid ${INK}` }} />
        <Im src={a("t05/s1")} x={867} y={789} w={283} h={48} r={8} />
        <Im src={a("t05/s2")} x={1155} y={789} w={111} h={48} r={8} />
      </div>
      <div style={{ opacity: vis[3] ? 1 : 0.25 }}><Im src={a("t05/s3")} x={695} y={847} w={189} h={48} r={8} /></div>
      <B x={283} y={905} w={981} h={34} r={8} bg="#50505c" />
      <B x={288} y={910} w={24} h={24} r={6} bg="#ffffff22" /><Ic n={L.Music} x={300} y={922} s={13} c="#fff" /><T x={324} y={922} s={9.5} c="#fff">Happy Song.mp3</T>
      <Wave x={408} y={922} w={852} h={22} n={215} bw={2} c="#fff" env={(i) => (0.1 + Math.abs(Math.sin(i / 11)) * 0.5) * (0.4 + ((i * 13) % 7) / 8)} />
      <Scrub x={282} y={658} w={984} h={34} onChange={(v) => pl.setT((v * 984 - 20) / 151)} />
      <B x={head} y={672} w={1.5} h={268} bg={INK} style={{ pointerEvents: "none" }} />
      <B x={head - 3} y={669} w={5} h={5} r={2} style={{ border: `1.5px solid ${INK}`, background: "#fff" }} />
    </Canvas>
  );
}
