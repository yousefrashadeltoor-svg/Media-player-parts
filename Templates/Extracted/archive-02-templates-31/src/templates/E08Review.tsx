import { Check, GitPullRequest, MessageSquarePlus, FileDiff, Terminal, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { Canvas } from "../kit";

type L = [string, string];
const files: { name: string; add: number; del: number; lines: L[] }[] = [
  { name: "src/player/useAudio.ts", add: 7, del: 3, lines: [[" ", "export function useAudio(src: string) {"], [" ", "  const ref = useRef<HTMLAudioElement>(null);"], ["-", "  const [time, setTime] = useState(0);"], ["-", "  setInterval(() => setTime(ref.current!.currentTime), 100);"], ["+", "  const [time, setTime] = useState(0);"], ["+", "  useEffect(() => {"], ["+", "    const el = ref.current;"], ["+", "    if (!el) return;"], ["+", "    const sync = () => setTime(el.currentTime);"], ["+", "    el.addEventListener(\"timeupdate\", sync);"], ["+", "    return () => el.removeEventListener(\"timeupdate\", sync);"], ["-", "  return { ref, time };"], [" ", "  }, [src]);"], [" ", "  return { ref, time };"], [" ", "}"]] },
  { name: "src/ui/Seekbar.tsx", add: 2, del: 1, lines: [[" ", "export function Seekbar({ value, onSeek }: Props) {"], ["-", "  return <div onClick={onSeek} />;"], ["+", "  return <input type=\"range\" value={value}"], ["+", "    aria-label=\"Seek\" onChange={onSeek} />;"], [" ", "}"]] },
  { name: "README.md", add: 1, del: 0, lines: [[" ", "# Media Kit"], ["+", "Keyboard: space to play, arrows to seek."]] },
];

export default function CodeReview() {
  const [f, setF] = useState(0);
  const [split, setSplit] = useState<number | null>(8);
  const [comments, setComments] = useState<string[]>(["تنظيف المستمع هنا ممتاز — هذا يحل تسرب الذاكرة."]);
  const [draft, setDraft] = useState("");
  const [ok, setOk] = useState(false);
  let o = 11, n = 11;
  return (
    <Canvas w={1440} h={960} bg="#0d1117" style={{ color: "#d0d7de" }}>
      <div className="flex h-20 items-center gap-4 border-b border-white/10 px-6">
        <GitPullRequest color={ok ? "#a371f7" : "#3fb950"} />
        <div><div className="text-lg font-semibold">Fix audio timer memory leak <span className="text-white/35">#128</span></div><div className="text-xs text-white/45">yousef wants to merge 3 commits into <code className="text-[#79c0ff]">main</code> from <code className="text-[#79c0ff]">fix/timer-leak</code></div></div>
        <div className="flex-1" /><button onClick={() => setOk(!ok)} className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${ok ? "bg-[#8250df]" : "bg-[#238636]"}`}><Check size={15} />{ok ? "Approved" : "Approve changes"}</button>
      </div>
      <aside className="absolute left-0 top-20 h-[880px] w-72 border-r border-white/10 p-4 text-sm">
        <div className="mb-3 text-white/45">{files.length} files changed</div>
        {files.map((x, i) => <button key={x.name} onClick={() => { setF(i); setSplit(null); }} className={`mb-1 flex w-full items-center gap-2 rounded-md px-2 py-2 text-left ${f === i ? "bg-white/10" : "hover:bg-white/5"}`}><FileDiff size={14} /><span className="flex-1 truncate">{x.name.split("/").pop()}</span><span className="text-xs text-[#3fb950]">+{x.add}</span><span className="text-xs text-[#f85149]">−{x.del}</span></button>)}
        <div className="mt-8 rounded-lg border border-white/10 p-3 text-xs"><div className="mb-2 font-semibold">Checks</div>{["build · 41s", "unit tests · 128 passed", "lint · no issues"].map((c) => <div key={c} className="flex items-center gap-2 py-1"><Check size={13} color="#3fb950" />{c}</div>)}</div>
      </aside>
      <main className="absolute left-72 top-20 h-[660px] w-[1152px] overflow-auto p-5">
        <div className="overflow-hidden rounded-lg border border-white/10">
          <div className="flex items-center gap-2 bg-[#161b22] px-4 py-2 font-mono text-xs"><ChevronDown size={14} />{files[f].name}</div>
          {files[f].lines.map(([k, t], i) => (
            <div key={i}>
              <div onClick={() => setSplit(i)} className="hit group flex font-mono text-[13px] leading-6" style={{ background: k === "+" ? "#12261e" : k === "-" ? "#2d1618" : undefined }}>
                <span className="w-12 pr-2 text-right text-white/30">{k === "+" ? "" : o++}</span><span className="w-12 pr-2 text-right text-white/30">{k === "-" ? "" : n++}</span>
                <span className="w-6 text-center">{k}</span><span className="flex-1 whitespace-pre">{t}</span><MessageSquarePlus size={14} className="mr-3 mt-1 opacity-0 group-hover:opacity-100" />
              </div>
              {split === i && (
                <div dir="rtl" className="m-3 rounded-lg border border-white/10 bg-[#161b22] p-3 text-sm">
                  <div className="mb-2 flex justify-between"><b>المراجعة</b><button onClick={() => setSplit(null)}><X size={14} /></button></div>
                  {comments.map((c, j) => <div key={j} className="mb-2 rounded bg-black/30 p-2">{c}</div>)}
                  <form onSubmit={(e) => { e.preventDefault(); if (draft) setComments([...comments, draft]); setDraft(""); }} className="flex gap-2"><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="أضف تعليقاً..." className="flex-1 rounded border border-white/15 bg-transparent px-3 py-1.5 outline-none" /><button className="rounded bg-[#238636] px-4">إرسال</button></form>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
      <div className="absolute bottom-0 left-72 h-[220px] w-[1152px] border-t border-white/10 bg-[#010409] p-4 font-mono text-xs leading-6">
        <div className="mb-1 flex items-center gap-2 text-white/45"><Terminal size={14} /> TERMINAL</div>
        <div><span className="text-[#3fb950]">➜ media-kit</span> npm test</div>
        {["✓ useAudio cleans up listeners (12 ms)", "✓ Seekbar announces value to screen readers (8 ms)", "✓ playlist advances on end (21 ms)"].map((t) => <div key={t} className="text-white/70">  {t}</div>)}
        <div className="text-[#3fb950]">Tests: 128 passed, 128 total</div>
        <div><span className="text-[#3fb950]">➜ media-kit</span> <span className="blink">▋</span></div>
      </div>
    </Canvas>
  );
}
