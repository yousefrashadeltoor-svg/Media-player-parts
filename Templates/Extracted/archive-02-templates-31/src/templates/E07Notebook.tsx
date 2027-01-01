import { Play, Plus, Loader2, FileCode2, Database, FileSpreadsheet, Cpu } from "lucide-react";
import { useState } from "react";
import { Canvas } from "../kit";

const cells = [
  "import pandas as pd\nimport matplotlib.pyplot as plt\n\nsales = pd.read_csv(\"sales_2026.csv\")\nsales.head()",
  "monthly = sales.groupby(\"month\")[\"revenue\"].sum()\nmonthly.plot(kind=\"bar\", color=\"#4f7cff\")",
  "top = sales.groupby(\"region\").revenue.sum().nlargest(3)\nprint(top)",
];
const vals = [42, 55, 49, 68, 74, 63, 81, 77, 90, 86, 97, 112];

function hl(s: string) {
  return s.split(/("[^"]*"|\b(?:import|as|print|from)\b|\b\d+\b)/g).map((p, i) => i % 2 ? <span key={i} style={{ color: p.startsWith('"') ? "#0a7d45" : /\d/.test(p) ? "#b35c00" : "#8b2fc9" }}>{p}</span> : p);
}

export default function Notebook() {
  const [ran, setRan] = useState([1, 2, 0]);
  const [busy, setBusy] = useState(-1);
  const [count, setCount] = useState(2);
  const [extra, setExtra] = useState<string[]>([]);
  const run = (i: number) => { setBusy(i); setTimeout(() => { setBusy(-1); setRan((r) => r.map((v, k) => (k === i ? count + 1 : v))); setCount((c) => c + 1); }, 800); };
  return (
    <Canvas w={1440} h={960} bg="#f7f8fa" style={{ color: "#1b2030" }}>
      <div className="flex h-12 items-center gap-4 border-b border-black/10 bg-white px-5 text-sm">
        <b>📓 sales-analysis.ipynb</b>{["File", "Edit", "View", "Run", "Kernel", "Help"].map((m) => <span key={m} className="hit text-black/55">{m}</span>)}
        <div className="flex-1" /><Cpu size={15} /><span>Python 3.13</span><span className={`h-2 w-2 rounded-full ${busy >= 0 ? "bg-amber-500" : "bg-green-500"}`} />
      </div>
      <aside className="absolute left-0 top-12 h-[912px] w-60 border-r border-black/10 bg-white p-4 text-sm">
        <div className="mb-3 text-xs font-bold text-black/40">WORKSPACE</div>
        {([["sales-analysis.ipynb", FileCode2], ["sales_2026.csv", FileSpreadsheet], ["regions.csv", FileSpreadsheet], ["warehouse.db", Database]] as const).map(([f, I], i) => <div key={f} className={`hit flex items-center gap-2 rounded px-2 py-1.5 ${i === 0 ? "bg-blue-50 text-blue-700" : ""}`}><I size={15} />{f}</div>)}
        <div className="mb-2 mt-8 text-xs font-bold text-black/40">VARIABLES</div>
        {[["sales", "DataFrame 1284×6"], ["monthly", "Series 12"], ["top", "Series 3"]].map(([k, v]) => <div key={k} className="flex justify-between py-1 font-mono text-xs"><span>{k}</span><span className="text-black/45">{v}</span></div>)}
      </aside>
      <main className="absolute left-60 top-12 h-[912px] w-[1200px] space-y-3 overflow-auto p-6">
        <h1 className="text-2xl font-bold">Revenue Analysis — 2026</h1>
        {[...cells, ...extra].map((c, i) => (
          <div key={i} className="flex gap-3">
            <button onClick={() => i < 3 && run(i)} className="mt-2 flex h-8 w-16 shrink-0 items-center justify-center gap-1 rounded-md font-mono text-xs text-black/45 hover:bg-black/5">{busy === i ? <Loader2 size={14} className="animate-spin" /> : <><Play size={11} />[{ran[i] || " "}]</>}</button>
            <div className="min-w-0 flex-1">
              {i < 3 ? <pre className="rounded-lg border border-black/10 bg-white p-3 font-mono text-[13px] leading-5">{hl(c)}</pre> : <textarea placeholder="# write code here" className="w-full rounded-lg border border-blue-300 bg-white p-3 font-mono text-[13px] outline-none" />}
              {ran[i] > 0 && i === 0 && (
                <table className="mt-2 w-[560px] bg-white text-right font-mono text-xs">
                  <thead><tr className="border-b border-black/20">{["", "date", "region", "product", "units", "revenue"].map((h) => <th key={h} className="p-1">{h}</th>)}</tr></thead>
                  <tbody>{[["0", "2026-01-03", "Riyadh", "Tablet", "4", "7196"], ["1", "2026-01-03", "Jeddah", "Laptop", "2", "9800"], ["2", "2026-01-04", "Cairo", "Monitor", "7", "6293"]].map((r) => <tr key={r[0]} className="odd:bg-black/[.03]">{r.map((v, k) => <td key={k} className="p-1">{v}</td>)}</tr>)}</tbody>
                </table>
              )}
              {ran[i] > 0 && i === 1 && (
                <div className="mt-2 flex h-52 items-end gap-3 rounded-lg bg-white p-4">
                  {vals.map((v, k) => <div key={k} className="flex flex-1 flex-col items-center gap-1 text-[10px]"><div title={`${v}k`} className="grow-up w-full rounded-t bg-[#4f7cff] hover:bg-[#2f55d4]" style={{ height: v * 1.45 }} />{"JFMAMJJASOND"[k]}</div>)}
                </div>
              )}
              {ran[i] > 0 && i === 2 && <pre className="mt-2 font-mono text-xs leading-5">{"region\nRiyadh    342180\nDubai     287455\nCairo     201932\nName: revenue, dtype: int64"}</pre>}
            </div>
          </div>
        ))}
        <button onClick={() => setExtra([...extra, ""])} className="ml-[76px] flex items-center gap-2 rounded-lg border border-dashed border-black/25 px-4 py-2 text-sm text-black/55"><Plus size={14} /> Code cell</button>
      </main>
    </Canvas>
  );
}
