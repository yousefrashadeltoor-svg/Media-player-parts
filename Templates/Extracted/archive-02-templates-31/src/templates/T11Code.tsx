import * as L from "lucide-react";
import { useState } from "react";
import { B, Canvas, Dots, Ic, T, Tablet } from "../kit";

const LN = "#252b36", PU = "#c792ea", BU = "#82aaff", ST = "#e8a27a", GN = "#8fd3b0", TX = "#d5dbe7";
const MONO = "'JetBrains Mono', monospace";

const app = `import { fetchStats, createChart } from './data.js';

const dashboard = document.querySelector("#dashboard");
const API_ENDPOINT = "/api/v1/metrics";

export async function renderDashboard() {
    const data = await fetchStats(API_ENDPOINT);
    if (!data) return showPlaceholder();

    const cardContainer = document.getElementById("cards");
    cardContainer.innerHTML = data.map(item => \`
        <div class="card">
            <h3>\${item.title}</h3>
            <span class="value">\${item.value}</span>
            <span class="trend up">+\${item.growth}%</span>
        </div>
    \`).join('');

    createChart("#chart-canvas", data.history);
    console.log("Dashboard rendered successfully.");
}

renderDashboard();
`;
const files: Record<string, string> = {
  "app.js": app,
  "index.html": `<!doctype html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <link rel="stylesheet" href="style.css">\n</head>\n<body>\n    <main id="dashboard">\n        <div id="cards"></div>\n        <canvas id="chart-canvas"></canvas>\n    </main>\n</body>\n</html>`,
  "style.css": `:root {\n    --bg: #0f1522;\n    --card: #1a2233;\n}\n\n.card {\n    background: var(--card);\n    border-radius: 12px;\n    padding: 16px;\n}\n\n.trend.up {\n    color: #4ade80;\n}`,
};

function hl(line: string) {
  const re = /(\/\/.*)|("[^"]*"|'[^']*'|`)|\b(import|from|const|export|async|function|await|if|return|let)\b|(<\/?[\w!]+|>)|\b([a-zA-Z_]\w*)(?=\()|(\$\{[^}]*\})/g;
  const out: React.ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    out.push(line.slice(last, m.index));
    const c = m[1] ? "#667085" : m[2] ? ST : m[3] ? PU : m[4] ? GN : m[5] ? BU : "#a5d6ff";
    out.push(<span key={m.index} style={{ color: c }}>{m[0]}</span>);
    last = re.lastIndex;
  }
  out.push(line.slice(last));
  return out;
}

export default function CodeEditor() {
  const [file, setFile] = useState("app.js");
  const [code, setCode] = useState(files);
  const [ai, setAi] = useState(true);
  const [applied, setApplied] = useState(false);
  const [mobile, setMobile] = useState(false);
  const lines = code[file].split("\n");
  const ins = (s: string) => setCode({ ...code, [file]: s === "undo" ? files[file] : code[file] + (s === "tab" ? "    " : s) });
  const ico: Record<string, [string, string]> = { "app.js": ["JS", "#e8c547"], "index.html": ["5", "#e4572e"], "style.css": ["3", "#3b9ae1"] };
  const badge = (f: string, x: number, y: number) => (<><B x={x - 5.500} y={y - 5.500} w={11} h={11} r={2} bg={ico[f][1]} /><T x={x} y={y + 0.500} s={6.500} wt={800} al="c" c="#111">{ico[f][0]}</T></>);
  return (
    <Canvas w={1344} h={756} bg="linear-gradient(135deg,#3b3f46,#2a2d33 60%,#23262b)" style={{ color: TX }}>
      <Tablet x={181} y={57} w={981} h={643} r={46} bez={28} screen="#0f131c">
        <B x={209} y={85} w={925} h={587} bg="#111621" />
        <Dots x={221} y={95} d={10} gap={6} />
        <B x={247} y={117} w={1} h={533} bg={LN} />
        <B x={209} y={117} w={2} h={35} bg="#8b7cf6" />
        {[L.Files, L.Search, L.GitBranch, L.Blocks, L.Puzzle].map((I, i) => <Ic key={i} n={I} x={229} y={135 + i * 36.500} s={18} c={i ? "#8a93a5" : "#fff"} sw={1.500} />)}
        <Ic n={L.CircleUser} x={229} y={595} s={18} c="#8a93a5" sw={1.500} /><Ic n={L.Settings} x={229} y={631} s={18} c="#8a93a5" sw={1.500} />
        <T x={261} y={132} s={10} wt={600}>PROJECT: portfolio-app</T>
        <B x={255} y={168 + (["app.js", "index.html", "style.css"].indexOf(file)) * 21} w={126} h={21} r={3} bg="#273044" />
        <Ic n={L.FolderOpen} x={267} y={157} s={12} /><T x={279} y={158} s={10.500}>src</T>
        {Object.keys(files).map((f, i) => (<div key={f}>{badge(f, 280, 179 + i * 21)}<T x={292} y={179 + i * 21} s={10.500} onClick={() => setFile(f)}>{f}</T></div>))}
        <Ic n={L.FolderOpen} x={267} y={241} s={12} /><T x={279} y={242} s={10.500}>assets</T>
        <T x={280} y={263} s={12} c="#f59e0b" al="c">✱</T><T x={292} y={263} s={10.500}>logo.svg</T>
        <Ic n={L.FileText} x={267} y={284} s={11} /><T x={279} y={284} s={10.500}>package.json</T>
        <Ic n={L.FileText} x={267} y={305} s={11} /><T x={279} y={305} s={10.500}>README.md</T>
        <B x={388} y={117} w={1} h={533} bg={LN} />

        {Object.keys(files).map((f, i) => {
          const x = 389 + i * 96;
          return (<div key={f}><B x={x} y={117} w={96} h={30} bg={file === f ? "#171e2e" : "transparent"} onClick={() => setFile(f)} style={{ borderRight: `1px solid ${LN}`, borderTop: file === f ? "2px solid #6d8cff" : "2px solid transparent", boxSizing: "border-box" }} />{badge(f, x + 15, 132)}<T x={x + 26} y={132} s={10} onClick={() => setFile(f)}>{f}</T>{file === f && <Ic n={L.X} x={x + 84} y={132} s={11} />}</div>);
        })}
        <Ic n={L.Columns2} x={777} y={131} s={12} /><Ic n={L.Ellipsis} x={798} y={131} s={13} />
        <T x={401} y={159} s={10} c="#8a93a5">src  ›  <span style={{ color: "#e8c547" }}>▪</span> {file}  ›  ⬡ {file === "app.js" ? "renderDashboard()" : "root"}</T>
        <div style={{ position: "absolute", left: 389, top: 176, width: 426, height: 432, overflow: "hidden", fontFamily: MONO, fontSize: 9.650 }}>
          <div style={{ position: "absolute", left: 0, top: 16.300 * 11, width: 426, height: 16, background: "#ffffff0a" }} />
          {lines.map((l, i) => (
            <div key={i} style={{ position: "relative", height: 16.300, lineHeight: "16.3px", whiteSpace: "pre" }}>
              <span style={{ position: "absolute", left: 0, width: 27, textAlign: "right", color: "#5b6477" }}>{i + 1}</span>
              <span style={{ position: "absolute", left: 46 }}>{hl(l)}{i === 17 && <span className="blink" style={{ color: "#fff" }}>▏</span>}</span>
            </div>
          ))}
        </div>
        <B x={407} y={611} w={392} h={31} r={7} bg="#1b2231" style={{ border: `1px solid ${LN}` }} />
        {["()", "{}", "[]", "<", ">", "=", ";", "=>", "$", "const", "let", "function", "tab", "undo"].map((k, i) => (
          <T key={k} x={[422, 446, 470, 492, 512, 532, 552, 573, 597, 627, 661, 700, 747, 776][i]} y={627} s={10.500} al="c" ff={i < 9 ? MONO : undefined} onClick={() => ins(k)}>{k}</T>
        ))}

        <B x={816} y={117} w={318} h={533} bg="#0e1320" style={{ borderLeft: `1px solid ${LN}` }} />
        <Ic n={L.ArrowLeft} x={832} y={132} s={13} /><Ic n={L.ArrowRight} x={853} y={132} s={13} c="#667" /><Ic n={L.RotateCw} x={875} y={132} s={12} />
        <B x={891} y={122} w={183} h={21} r={5} bg="#1a2130" /><T x={897} y={133} s={10}>http://localhost:5173/dashboard</T>
        <B x={mobile ? 1104 : 1081} y={122} w={23} h={21} r={4} bg="#2c3548" />
        <Ic n={L.Monitor} x={1092} y={132} s={12} onClick={() => setMobile(false)} /><Ic n={L.Smartphone} x={1115} y={132} s={12} onClick={() => setMobile(true)} />
        <T x={832} y={175} s={15} wt={700} c="#fff">Analytics Dashboard</T>
        {[["Revenue", "$14,280", "+12%", 832], ["Active Users", "1,842", "+8%", 981]].map(([l, v, g, x]) => (
          <div key={l}>
            <B x={x as number} y={201} w={137} h={76} r={7} bg="#1a2233" style={{ border: `1px solid ${LN}` }} />
            <T x={(x as number) + 11} y={219} s={9.500} c="#aeb6c6">{l}</T><T x={(x as number) + 11} y={240} s={17} wt={700} c="#fff">{v}</T>
            <T x={(x as number) + 11} y={259} s={9.500} c="#4ade80">{applied ? `▲ ${g}` : g}</T>
          </div>
        ))}
        <B x={832} y={289} w={287} h={ai ? 92 : 300} r={7} bg="#161e2e" />
        <svg style={{ position: "absolute", left: 843, top: 296 }} width="266" height={ai ? 84 : 284} viewBox="0 0 266 84" preserveAspectRatio="none">
          <path d="M0 74C20 55 34 50 52 58S88 70 108 50 130 36 150 48 172 66 194 34 228 40 240 36 256 22 266 10V84H0Z" fill="#8b5cf622" />
          <path d="M0 74C20 55 34 50 52 58S88 70 108 50 130 36 150 48 172 66 194 34 228 40 240 36 256 22 266 10" fill="none" stroke="#9b7bf7" strokeWidth="2" />
          <path d="M0 84C20 72 34 66 52 74S88 80 108 68 130 56 150 66 172 76 194 54 228 60 240 58 256 46 266 38" fill="none" stroke="#38bdd8" strokeWidth="2" />
        </svg>
        {ai ? (
          <>
            <B x={816} y={382} w={318} h={268} bg="#131927" style={{ borderTop: `1px solid ${LN}`, borderLeft: `1px solid ${LN}` }} />
            <B x={956} y={384} w={38} h={3} r={2} bg="#555e70" />
            <Ic n={L.Sparkles} x={835} y={397} s={13} c="#8b7cf6" /><T x={848} y={397} s={10.500} wt={700}>AI ASSISTANT</T>
            <Ic n={L.X} x={1116} y={397} s={12} onClick={() => setAi(false)} />
            <B x={829} y={410} w={6} h={6} r={3} bg="#22c55e" /><T x={839} y={414} s={9} c="#b8c0d0">Online - Claude-4 / GPT-4</T><T x={1121} y={414} s={9} al="r" c="#8a93a5">Context: app.js</T>
            <B x={816} y={428} w={318} h={1} bg={LN} />
            <B x={871} y={441} w={250} h={44} r={8} bg="#2a3143" />
            <T x={880} y={456} s={9.800}>Add a trend indicator to the dashboard cards</T><T x={880} y={471} s={9.800}>based on item.growth.</T>
            <B x={829} y={498} w={293} h={68} r={8} bg="#1c2334" style={{ border: `1px solid ${LN}`, boxSizing: "border-box" }} />
            <T x={838} y={513} s={9.800}>Here's the update for card template in app.js:</T>
            <B x={838} y={527} w={275} h={28} r={4} bg="#0f1420" />
            <T x={846} y={541} s={8.200} ff={MONO} style={{ whiteSpace: "pre" }}>{hl('<span class="trend up">+${item.growth}%</span>')}</T>
            <B x={829} y={575} w={142} h={24} r={6} bg={applied ? "#16a34a" : "linear-gradient(90deg,#4f7df3,#9355e8)"} onClick={() => setApplied(true)} style={{ boxShadow: "0 0 14px #7c5cf666" }} />
            <Ic n={L.Check} x={867} y={587} s={12} c="#fff" /><T x={880} y={587} s={10} c="#fff" wt={600} style={{ pointerEvents: "none" }}>{applied ? "Applied" : "Apply Code"}</T>
            <B x={980} y={575} w={142} h={24} r={6} style={{ border: "1px solid #3a4358", boxSizing: "border-box" }} onClick={() => ins("\n// trend indicator added")} />
            <T x={1051} y={587} s={10} al="c" style={{ pointerEvents: "none" }}>Insert at Cursor</T>
            <B x={829} y={612} w={293} h={26} r={6} bg="#1a2132" style={{ border: `1px solid ${LN}`, boxSizing: "border-box" }} />
            <input placeholder="Ask AI to write, debug, or refactor..." style={{ position: "absolute", left: 838, top: 614, width: 250, height: 22, background: "transparent", border: 0, outline: 0, color: TX, fontSize: 9.800 }} />
            <Ic n={L.Send} x={1106} y={625} s={13} />
          </>
        ) : (
          <><B x={1080} y={605} w={40} h={34} r={8} bg="#6d5ce7" onClick={() => setAi(true)} /><Ic n={L.Sparkles} x={1100} y={622} s={16} c="#fff" style={{ pointerEvents: "none" }} /></>
        )}
        <B x={209} y={650} w={925} h={22} bg="#141a26" style={{ borderTop: `1px solid ${LN}` }} />
        <Ic n={L.GitBranch} x={227} y={661} s={11} /><T x={235} y={661} s={9.500}>main</T><Ic n={L.RefreshCw} x={270} y={661} s={10} /><Ic n={L.CircleAlert} x={292} y={661} s={10} /><T x={301} y={661} s={9.500}>0 problems</T>
        <T x={832} y={661} s={9.500} c="#e8c547">{"{ }"}</T><T x={848} y={661} s={9.500}>JavaScript</T><T x={904} y={661} s={9.500}>Spaces: 4</T><T x={960} y={661} s={9.500}>((•)) Live Server: 5173</T>
        <Ic n={L.Check} x={1066} y={661} s={10} c="#4ade80" /><T x={1076} y={661} s={9.500}>Connected</T>
      </Tablet>
    </Canvas>
  );
}
