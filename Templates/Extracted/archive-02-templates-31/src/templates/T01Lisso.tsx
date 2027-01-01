import { Bell, ChevronDown, Flame, Mic, PencilLine, Phone, Play, Plus, Sparkle, BarChart2, Check } from "lucide-react";
import { useState } from "react";
import { a, B, Canvas, Ic, Im, T, Wave } from "../kit";

const INK = "#0b0b0b", MUTE = "#a3a3a6";

export default function Lisso() {
  const [tab, setTab] = useState(0);
  const [team, setTeam] = useState(true);
  const [mic, setMic] = useState(false);
  const [joined, setJoined] = useState(false);
  const [ai, setAi] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const card = { boxShadow: "0 14px 34px -18px #0003" };
  const meet = (y: number, title: string, when: string, who: string, rem: string) => (
    <>
      <Ic n={Phone} x={559} y={y + 37} s={15} fill={INK} sw={0} />
      <T x={574} y={y + 37} s={22} ls={-0.5}>{title}</T>
      <B x={893} y={y + 26} w={59} h={21} r={11} bg="#56c08b" />
      <T x={922} y={y + 37} s={12} c="#fff" al="c">Meeting</T>
      <B x={552} y={y + 66} w={400} h={1} bg="#e8edf0" />
      <T x={552} y={y + 106} c={MUTE}>When:</T><T x={710} y={y + 106} c={MUTE}>Team:</T><T x={890} y={y + 107} c={MUTE}>Reminder:</T>
      <T x={552} y={y + 128}>{when}</T><T x={710} y={y + 128}>{who}</T><T x={890} y={y + 128}>{rem}</T>
    </>
  );
  return (
    <Canvas w={1504} h={1128} bg="#93969c" font="'Inter Tight', Inter, sans-serif" style={{ color: INK }}>
      <div style={{ position: "absolute", left: 76, top: 104, width: 1353, height: 920, borderRadius: 38, overflow: "hidden", background: "#ece5e1" }}>
        <Im src={a("t01/dune")} x={0} y={0} w={1353} h={920} style={{ filter: "brightness(1.22) saturate(.75) contrast(.92)" }} />
        <B x={0} y={0} w={1353} h={920} bg="linear-gradient(180deg,#f4efec 0%,#efe8e6cc 40%,#f0e8ec55 75%,#fff0 100%)" />
      </div>
      {/* الشريط العلوي */}
      <B x={86} y={115} w={1332} h={60} r={30} bg="#fff" />
      <svg style={{ position: "absolute", left: 103, top: 133 }} width="25" height="25" viewBox="0 0 24 24">
        {[0, 90, 180, 270].map((d) => <path key={d} d="M12 11C9 9 8 5 11 2c3-1 5 2 3 4-2 1-2 3-2 5z" fill={INK} transform={`rotate(${d} 12 12)`} />)}
      </svg>
      <T x={135} y={144} s={27} wt={600} ls={-1}>Lisso</T>
      {[["Dashboard", 537], ["Tasks", 670], ["Productivity", 768], ["AI Analysis", 902]].map(([l, x], i) => (
        <T key={l} x={x as number} y={147} s={15} wt={tab === i ? 600 : 400} onClick={() => setTab(i)}>{l}</T>
      ))}
      <B x={1179} y={125} w={175} h={40} r={20} bg="#ececec" />
      <B x={team ? 1264 : 1179} y={128} w={87} h={34} r={20} bg={INK} style={{ transition: "left .3s" }} />
      <T x={1222} y={145} s={15} al="c" c={team ? INK : "#fff"} onClick={() => setTeam(false)}>Private</T>
      <T x={1306} y={145} s={15} al="c" c={team ? "#fff" : INK} onClick={() => setTeam(true)}>Team</T>
      <B x={1369} y={125} w={41} h={41} r={21} bg={INK} />
      <Ic n={Bell} x={1389} y={145} s={16} c="#fff" fill="#fff" />
      {/* الترحيب */}
      <Im src={a("t01/me")} x={119} y={213} w={48} h={48} r={24} />
      <T x={182} y={238} s={44} ls={-1.6}>Hi, Marco!</T>
      <T x={751} y={245} s={22} wt={500} al="c" ls={-0.4}>Today’s Tasks</T>
      <T x={1204} y={242} s={15}>Team:</T>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <B x={1261 + i * 28.5} y={223} w={38} h={38} r={19} bg="#fff" />
          <Im src={a(`t01/tm${i}`)} x={1269 + i * 28.5} y={231} w={22} h={22} r={11} />
        </div>
      ))}
      <B x={1345} y={223} w={38} h={38} r={19} bg="#fff" />
      <T x={1364} y={242} s={15} al="c">+9</T>
      <B x={121} y={294} w={1262} h={1} bg="#0000001a" />
      {/* العمود الأيسر */}
      <B x={120} y={340} w={307} h={62} r={31} bg="#d9cdc8" />
      <B x={129} y={348} w={46} h={46} r={23} bg="#fff" />
      <svg style={{ position: "absolute", left: 140, top: 359 }} width="24" height="24" viewBox="0 0 24 24" fill="#f8cf5c">
        <path d="M12 12L3 3h9zM12 12l9-9v9zM12 12l9 9h-9zM12 12l-9 9v-9z" />
      </svg>
      <T x={198} y={361} s={18} wt={500}>VinteX Project</T>
      <T x={198} y={382} s={16} c="#8d8480">Design &amp; Development</T>
      <Ic n={ChevronDown} x={398} y={371} s={17} />
      <T x={119} y={523} s={117} ls={-6}>85%</T>
      <T x={121} y={590} s={17}>Today’s productivity</T>
      <B x={121} y={633} w={307} h={144} r={28} bg="#f9d165" />
      <T x={140} y={663} s={16}>Project Activity</T>
      <B x={345} y={652} w={64} h={22} r={11} bg="#6b74dc" />
      <T x={377} y={663} s={12} c="#fff" al="c">Statistic</T>
      {[["26h", "Sync Calls", 140], ["11h", "Workshops", 246], ["6h", "Reviews", 357]].map(([n, l, x]) => (
        <div key={l}>
          <T x={x as number} y={721} s={35} wt={600} ls={-1.5}>{n}</T>
          <T x={x as number} y={749} s={14} c="#8a7640">{l}</T>
        </div>
      ))}
      <B x={253} y={765} w={43} h={43} r={22} bg="#fff" />
      <Ic n={PencilLine} x={275} y={787} s={17} sw={2.2} />
      {/* البطاقات */}
      <B x={529} y={340} w={446} h={243} r={32} bg="#fff" style={card} />
      {meet(340, "Weekly Strategy Sync", "Today, 10:00 AM", "Marketing & Growth", "15 min")}
      <B x={552} y={504} w={400} h={1} bg="#e8edf0" />
      {[0, 1, 2].map((i) => <Im key={i} src={a(`t01/av${i}`)} x={553 + i * 20} y={532} w={22} h={22} r={11} style={{ border: "1px solid #eee" }} />)}
      <B x={612} y={531} w={23} h={23} r={12} bg="#eef1f3" />
      <T x={623} y={543} s={11} al="c">+7</T>
      <T x={647} y={542} c="#8c8c90">{joined ? "You’re in the call ✓" : "Ready to join?"}</T>
      <B x={822} y={522} w={130} h={39} r={20} bg={joined ? "#56c08b" : "#edf0f2"} onClick={() => setJoined(!joined)} />
      <T x={887} y={542} al="c" c={joined ? "#fff" : INK} style={{ pointerEvents: "none" }}>{joined ? "Leave" : "Join a meeting"}</T>

      {/* البطاقة المائلة */}
      <div style={{ position: "absolute", left: 531, top: 614, width: 444, height: 240, transform: "rotate(-3deg)", borderRadius: 32, background: "#fff", boxShadow: "0 30px 40px -18px #00000030" }}>
        <Ic n={BarChart2} x={29} y={38} s={18} sw={3} />
        <T x={45} y={39} s={22} ls={-0.5}>Design Review</T>
        <B x={278} y={26} w={95} h={22} r={11} bg="#e0453b" />
        <Ic n={Flame} x={290} y={37} s={13} c="#fff" fill="#fff" />
        <T x={299} y={37} s={12} c="#fff">High Priority</T>
        <B x={377} y={24} w={44} h={21} r={11} bg="#f9d165" />
        <T x={399} y={35} s={12} al="c">Task</T>
        <B x={22} y={66} w={401} h={1} bg="#e8edf0" />
        <T x={22} y={106} c={MUTE}>Topic:</T><T x={180} y={106} c={MUTE}>Description:</T><T x={360} y={107} c={MUTE}>Deadline:</T>
        <T x={22} y={127}>VinteX Website</T>
        <T x={180} y={128}>Check the design of</T><T x={180} y={144}>the main page</T>
        <T x={360} y={128}>Mar 22</T>
        <B x={22} y={164} w={401} h={1} bg="#e8edf0" />
        <T x={20} y={203} c={MUTE}>Performers:</T>
        {[3, 4].map((n, i) => <Im key={n} src={a(`t01/av${n}`)} x={105 + i * 20} y={191} w={22} h={22} r={11} style={{ border: "1px solid #eee" }} />)}
        <B x={280} y={181} w={142} h={37} r={19} bg={INK} onClick={() => setAi(!ai)} />
        <Ic n={ai ? Check : Sparkle} x={303} y={200} s={16} c="#f9d165" fill={ai ? "none" : "#f9d165"} />
        <T x={320} y={200} c="#fff" style={{ pointerEvents: "none" }}>{ai ? "AI is on it…" : "Ask AI to start"}</T>
      </div>
      <div className="float" style={{ position: "absolute", left: 960, top: 728, width: 62, height: 58, mixBlendMode: "multiply" }}><Im src={a("t01/plane")} w={62} h={58} style={{ filter: "brightness(1.08) contrast(1.1)", maskImage: "radial-gradient(closest-side,#000 75%,#0000)" }} /></div>

      <div style={{ position: "absolute", left: 0, top: 888, width: 1504, height: 136, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -888 }}>
          <B x={529} y={888} w={446} h={200} r={32} bg="#fff" />
          {meet(889, "VinteX Team Sync", "Fri, 5:30 PM", "Head of Sales & AI", "10 min")}
        </div>
      </div>
      {/* الطلبات السريعة */}
      <B x={1076} y={347} w={28} h={28} r={14} bg="#fff" />
      <T x={1090} y={362} s={18} c="#ff8a1f" al="c">✿</T>
      <T x={1114} y={361} s={22} ls={-0.5}>Quick requests</T>
      <Ic n={Plus} x={1318} y={361} s={15} />
      <T x={1330} y={361} s={15}>Set Task</T>
      {[["Analyze the call summary and highlight the", "main topic points"], ["Create a PDF document with completed", "tasks for the week"], ["Fix the Gantt chart according to the", "updated task data in project"]].map((l, i) => {
        const y = 387 + i * 74.5;
        const d = done.includes(i);
        return (
          <div key={i}>
            <B x={1077} y={y} w={307} h={1} bg="#0000001a" />
            <T x={1077} y={y + 28} s={14.5} c={d ? "#999" : INK}>{l[0]}</T>
            <T x={1077} y={y + 47} s={14.5} c={d ? "#999" : INK}>{l[1]}</T>
            <Ic n={d ? Check : Play} x={1378} y={y + 37} s={11} fill={d ? "none" : INK} onClick={() => setDone(d ? done.filter((v) => v !== i) : [...done, i])} />
          </div>
        );
      })}
      <B x={1063} y={636} w={326} h={142} r={26} bg="#ffffff66" />
      <B x={1079} y={653} w={79} h={22} r={11} bg="#6b74dc" />
      <T x={1118} y={664} s={12} c="#fff" al="c">Voice Tasks</T>
      <T x={1079} y={712} s={22} ls={-0.5}>{mic ? "Listening…" : "Say something"}</T>
      <T x={1079} y={733} s={22} ls={-0.5}>to Misso!</T>
      <Wave x={1238} y={716} w={150} h={62} n={32} bw={2} c="#6b74dc" anim={mic} env={(i) => Math.max(0.1, Math.abs(Math.sin(i * 0.33 + 0.9)) * (0.4 + ((i * 7) % 5) / 8))} />
      <B x={1206} y={765} w={43} h={43} r={22} bg={mic ? "#e0453b" : "#fff"} onClick={() => setMic(!mic)} />
      <Ic n={Mic} x={1227} y={786} s={17} c={mic ? "#fff" : INK} sw={2.4} style={{ pointerEvents: "none" }} />
    </Canvas>
  );
}
