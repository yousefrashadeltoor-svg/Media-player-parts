import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

const files = import.meta.glob("./assets/{t*,x}/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
/** رابط صورة من مجلد assets مثل a("t02/art") */
export const a = (p: string) => files[`./assets/${p}.jpg`];

/** عند true تتوقف الحركة (للصور المصغرة) */
export const Still = createContext(false);

type Box = {
  x?: number; y?: number; w?: number | string; h?: number; r?: number | string; bg?: string;
  className?: string; style?: CSSProperties; children?: ReactNode; onClick?: () => void; title?: string; dir?: "rtl" | "ltr";
};

export function Canvas({ w, h, bg, font, children, style }: { w: number; h: number; bg?: string; font?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div dir="ltr" className="tpl" style={{ position: "relative", width: w, height: h, overflow: "hidden", background: bg, fontFamily: font ?? "Inter, sans-serif", textAlign: "left", ...style }}>
      {children}
    </div>
  );
}

export function B({ x = 0, y = 0, w, h, r, bg, className, style, children, onClick, title, dir }: Box) {
  return (
    <div
      dir={dir}
      title={title}
      onClick={onClick}
      className={(onClick ? "hit " : "") + (className ?? "")}
      style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, background: bg, ...style }}
    >
      {children}
    </div>
  );
}

type TP = { x: number; y: number; s?: number; wt?: number; c?: string; al?: "l" | "c" | "r"; ff?: string; ls?: number; style?: CSSProperties; children: ReactNode; onClick?: () => void };
/** نص متموضع حسب مركزه العمودي */
export function T({ x, y, s = 14, wt = 400, c, al = "l", ff, ls, style, children, onClick }: TP) {
  return (
    <div
      dir="auto"
      onClick={onClick}
      className={onClick ? "hit" : undefined}
      style={{ position: "absolute", left: x, top: y - s, height: s * 2, lineHeight: `${s * 2}px`, fontSize: s, fontWeight: wt, color: c, whiteSpace: "nowrap", fontFamily: ff, letterSpacing: ls, transform: al === "c" ? "translateX(-50%)" : al === "r" ? "translateX(-100%)" : undefined, ...style }}
    >
      {children}
    </div>
  );
}

export function Im({ src, x = 0, y = 0, w, h, r, style, onClick, className, pos }: Box & { src: string; pos?: string }) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      onClick={onClick}
      className={(onClick ? "hit " : "") + (className ?? "")}
      style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, objectFit: "cover", objectPosition: pos, maxWidth: "none", ...style }}
    />
  );
}

/** أيقونة متمركزة عند (x,y) */
export function Ic({ n: N, x, y, s = 18, c = "currentColor", sw = 1.8, fill = "none", onClick, style }: { n: LucideIcon; x: number; y: number; s?: number; c?: string; sw?: number; fill?: string; onClick?: () => void; style?: CSSProperties }) {
  return (
    <span onClick={onClick} className={onClick ? "hit" : undefined} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, display: "block", ...style }}>
      <N size={s} color={c} strokeWidth={sw} fill={fill} style={{ display: "block" }} />
    </span>
  );
}

export function Dots({ x, y, d = 12, gap = 8 }: { x: number; y: number; d?: number; gap?: number }) {
  return (
    <>
      {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
        <B key={c} x={x + i * (d + gap)} y={y} w={d} h={d} r={d} bg={c} />
      ))}
    </>
  );
}

function useDrag(onChange?: (v: number) => void, vertical = false) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const v = vertical ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
    onChange?.(Math.min(1, Math.max(0, v)));
  };
  return {
    ref,
    onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); set(e); },
    onPointerMove: (e: React.PointerEvent) => { if (e.buttons) set(e); },
  };
}

/** شريط تمرير قابل للسحب. v من 0 إلى 1 و y هو مركز المسار */
export function Slider({ x, y, w, v, onChange, th = 4, track = "#ffffff44", fill = "#fff", knob = 0, knobStyle }: { x: number; y: number; w: number; v: number; onChange?: (v: number) => void; th?: number; track?: string; fill?: string; knob?: number; knobStyle?: CSSProperties }) {
  const d = useDrag(onChange);
  const H = Math.max(knob, th, 16);
  return (
    <div {...d} style={{ position: "absolute", left: x, top: y - H / 2, width: w, height: H, cursor: "pointer", touchAction: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: (H - th) / 2, height: th, borderRadius: th, background: track }} />
      <div style={{ position: "absolute", left: 0, width: `${v * 100}%`, top: (H - th) / 2, height: th, borderRadius: th, background: fill }} />
      {knob > 0 && <div style={{ position: "absolute", left: `calc(${v * 100}% - ${knob / 2}px)`, top: (H - knob) / 2, width: knob, height: knob, borderRadius: knob, background: "#fff", boxShadow: "0 1px 6px #0004", ...knobStyle }} />}
    </div>
  );
}

/** منطقة سحب شفافة (للخطوط الزمنية) */
export function Scrub({ x, y, w, h, onChange }: { x: number; y: number; w: number; h: number; onChange: (v: number) => void }) {
  const d = useDrag(onChange);
  return <div {...d} style={{ position: "absolute", left: x, top: y, width: w, height: h, cursor: "ew-resize", touchAction: "none" }} />;
}

/** مشغّل زمني خفيف: [الوقت, تغيير الوقت, يعمل؟, تبديل] */
export function usePlayer(start: number, total: number, auto = false) {
  const still = useContext(Still);
  const [t, setT] = useState(start);
  const [on, setOn] = useState(auto);
  useEffect(() => {
    if (!on || still) return;
    const id = setInterval(() => setT((v) => (v + 0.1 >= total ? 0 : v + 0.1)), 100);
    return () => clearInterval(id);
  }, [on, total, still]);
  return { t, setT, on, toggle: () => setOn((o) => !o), p: t / total, seek: (v: number) => setT(v * total) };
}

export const fmt = (s: number, pad = false) => {
  const m = Math.floor(s / 60);
  return `${pad ? String(m).padStart(2, "0") : m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

/** موجة صوتية */
export function Wave({ x, y, w, h, n, c, bw = 2, p = 1, c2, anim, env }: { x: number; y: number; w: number; h: number; n: number; c: string; bw?: number; p?: number; c2?: string; anim?: boolean; env?: (i: number) => number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y - h / 2, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "space-between", pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={anim ? "eq" : undefined} style={{ width: bw, height: Math.max(bw, h * (env ? env(i) : 0.25 + rnd(i) * 0.75)), background: i / n <= p ? c : c2 ?? c, borderRadius: bw, animationDelay: `${-rnd(i + 9) * 1.2}s` }} />
      ))}
    </div>
  );
}

/** إطار جهاز لوحي واقعي */
export function Tablet({ x, y, w, h, r = 36, bez = 22, children, screen = "#111" }: { x: number; y: number; w: number; h: number; r?: number; bez?: number; children?: ReactNode; screen?: string }) {
  return (
    <>
      <B x={x + 90} y={y - 4} w={34} h={5} r={3} bg="#555a62" />
      <B x={x + 135} y={y - 4} w={34} h={5} r={3} bg="#555a62" />
      <B x={x} y={y} w={w} h={h} r={r} bg="#0b0c0e" style={{ boxShadow: "0 0 0 2px #6b7079, 0 0 0 4px #2b2e33, 0 40px 70px -10px #0009" }} />
      <B x={x + bez / 2} y={y + h / 2 - 3} w={7} h={7} r={7} bg="#1c2433" />
      <div style={{ position: "absolute", left: x + bez, top: y + bez, width: w - bez * 2, height: h - bez * 2, borderRadius: r - bez, overflow: "hidden", background: screen }}>
        <div style={{ position: "absolute", left: -(x + bez), top: -(y + bez) }}>{children}</div>
      </div>
    </>
  );
}

/** حالة اختيار بسيطة */
export function useSel<T>(init: T) {
  return useState<T>(init);
}
