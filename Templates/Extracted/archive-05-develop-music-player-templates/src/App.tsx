import { useCallback, useEffect, useRef, useState, type CSSProperties, type DragEvent, type ReactNode } from 'react';
import wallDark from './assets/wall-dark.jpg';
import wallLight from './assets/wall-light.jpg';
import { Player } from './player/Player';
import { EqSheet, QueueSheet } from './player/Sheets';
import { CheckIcon, GripIcon, ImageIcon, ResetIcon, SplitIcon } from './player/icons';
import { imageFileToDataUrl } from './player/media';
import { isImageFile, usePlayer } from './player/usePlayer';
import type { Layout, RenderLayout, Skin } from './player/types';
import { cn } from './utils/cn';

const UI_STORE = 'haze-ui:v1';
const AR_FONT = "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, system-ui, sans-serif";

interface Ui {
  skin: Skin;
  layout: Layout;
  split: boolean;
  wallpaper: string | null;
}

const SKINS: { id: Skin; label: string; swatch: CSSProperties }[] = [
  { id: 'soft-light', label: 'ناعم فاتح', swatch: { background: 'linear-gradient(145deg,#ffffff,#dcd9e6)' } },
  { id: 'soft-dark', label: 'ناعم داكن', swatch: { background: 'linear-gradient(145deg,#3a3946,#1e1d25)' } },
  { id: 'glass-light', label: 'زجاجي فاتح', swatch: { background: 'linear-gradient(145deg,rgba(255,255,255,.95),rgba(255,140,210,.75) 60%,#8f6cf5)' } },
  { id: 'glass-dark', label: 'زجاجي داكن', swatch: { background: 'linear-gradient(145deg,#8f6cf5,#2a1470 55%,#0e0626)' } },
];

function loadUi(): Ui {
  const fallback: Ui = { skin: 'glass-dark', layout: 'stacked', split: false, wallpaper: null };
  try {
    const s = JSON.parse(localStorage.getItem(UI_STORE) || '{}') ?? {};
    return {
      skin: SKINS.some((k) => k.id === s.skin) ? s.skin : fallback.skin,
      layout: s.layout === 'wide' ? 'wide' : 'stacked',
      split: !!s.split,
      wallpaper: typeof s.wallpaper === 'string' && s.wallpaper.startsWith('data:image/') ? s.wallpaper : null,
    };
  } catch {
    return fallback;
  }
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return matches;
}

function DockButton(props: { pressed?: boolean; onClick: () => void; label: string; showLabel?: 'always' | 'sm'; children?: ReactNode }) {
  const mode = props.showLabel ?? 'always';
  return (
    <button
      type="button"
      aria-pressed={props.pressed}
      aria-label={props.label}
      title={props.label}
      onClick={props.onClick}
      className={cn(
        'flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-2xl px-3 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9a8ff]',
        props.pressed ? 'bg-white text-[#1d1340] shadow-[0_4px_14px_rgba(0,0,0,.25)]' : 'text-white/85 hover:bg-white/12 hover:text-white',
      )}
    >
      {props.children}
      <span className={cn(mode === 'sm' && 'hidden sm:inline')}>{props.label}</span>
    </button>
  );
}

function SplitHandle({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const dragging = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const setFrom = (clientX: number) => {
    const r = rootRef.current?.parentElement?.getBoundingClientRect();
    if (!r) return;
    onChange(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-y-0 z-20" style={{ left: `${value}%` }}>
      <div className="absolute inset-y-0 -left-px w-0.5 bg-white/75 shadow-[0_0_14px_rgba(20,0,60,.45)]" />
      <button
        type="button"
        role="slider"
        aria-label="فاصل المقارنة بين النمط الفاتح والداكن"
        aria-orientation="horizontal"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(value)}
        title="اسحب للمقارنة"
        className="pointer-events-auto absolute top-4 left-0 grid size-11 -translate-x-1/2 cursor-ew-resize touch-none place-items-center rounded-full bg-white text-[#2a1b6b] shadow-[0_8px_22px_rgba(20,0,60,.4)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9a8ff]"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = true;
        }}
        onPointerMove={(e) => dragging.current && setFrom(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') onChange(Math.max(4, value - 2));
          else if (e.key === 'ArrowRight') onChange(Math.min(96, value + 2));
          else return;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <GripIcon className="size-5" />
      </button>
    </div>
  );
}

export default function App() {
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const notify = useCallback((text: string) => setToast({ id: Date.now() + Math.random(), text }), []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const p = usePlayer(notify);
  const [ui, setUi] = useState<Ui>(loadUi);
  const [splitPos, setSplitPos] = useState(50);
  const [panel, setPanel] = useState<'queue' | 'eq' | null>(null);
  const audioInput = useRef<HTMLInputElement>(null);
  const wallInput = useRef<HTMLInputElement>(null);

  const isCompact = useMedia('(max-width: 719px)');
  const canWide = useMedia('(min-width: 1100px)');
  const layout: RenderLayout = isCompact ? 'compact' : ui.layout === 'wide' && canWide ? 'wide' : 'stacked';

  useEffect(() => {
    try {
      localStorage.setItem(UI_STORE, JSON.stringify(ui));
    } catch {
      // The wallpaper may be too large to persist – keep the rest of the preferences.
      try {
        localStorage.setItem(UI_STORE, JSON.stringify({ ...ui, wallpaper: null }));
      } catch {
        /* storage unavailable */
      }
    }
  }, [ui]);

  // ---- actions -----------------------------------------------------------------
  const { toggle, seekBy, addFiles, setCover } = p;
  const currentId = p.current.id;
  const currentTitle = p.current.title;
  const currentArtist = p.current.artist;

  const addAudio = useCallback(
    async (files: File[]) => {
      const n = await addFiles(files);
      notify(n ? `تمت إضافة الملفات إلى القائمة (${n})` : 'لم يُعثر على ملفات صوتية مدعومة');
      return n;
    },
    [addFiles, notify],
  );

  const share = useCallback(async () => {
    const text = [currentTitle, currentArtist].filter(Boolean).join(' — ');
    try {
      if (navigator.share) {
        await navigator.share({ title: currentTitle, text });
        return;
      }
      await navigator.clipboard.writeText(text);
      notify('تم نسخ اسم المقطع والفنان');
    } catch (e) {
      if ((e as DOMException)?.name !== 'AbortError') notify('تعذّرت المشاركة على هذا المتصفح');
    }
  }, [currentTitle, currentArtist, notify]);

  const setWallpaper = async (file: File | undefined) => {
    if (!file) return;
    try {
      const url = await imageFileToDataUrl(file, 1920, 0.82);
      setUi((u) => ({ ...u, wallpaper: url }));
      notify('تم تغيير الخلفية');
    } catch {
      notify('تعذّر قراءة هذه الصورة');
    }
  };

  const onDrop = async (e: DragEvent) => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const image = files.find(isImageFile);
    const hasAudio = files.some((f) => !isImageFile(f));
    if (hasAudio) await addAudio(files);
    else if (image) {
      try {
        await setCover(currentId, image);
        notify('تم تغيير صورة الغلاف');
      } catch {
        notify('تعذّر قراءة هذه الصورة');
      }
    }
  };

  // ---- keyboard shortcuts ----------------------------------------------------------
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        setPanel(null);
        return;
      }
      const el = e.target as HTMLElement | null;
      if (el?.closest?.('input, textarea, select, [contenteditable="true"], [role="slider"]')) return;
      if (e.code === 'Space') {
        if (el?.closest?.('button, a')) return;
        e.preventDefault();
        toggle();
      } else if (e.key === 'ArrowRight') seekBy(5);
      else if (e.key === 'ArrowLeft') seekBy(-5);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle, seekBy]);

  // ---- stages -----------------------------------------------------------------------
  const family = ui.skin.startsWith('glass') ? 'glass' : 'soft';
  const lightSkin = `${family}-light` as Skin;
  const darkSkin = `${family}-dark` as Skin;
  const sheetSkin = ui.split ? darkSkin : ui.skin;

  const wallpaperFor = (skin: Skin) => ui.wallpaper ?? (skin === 'soft-light' ? null : skin.endsWith('light') ? wallLight : wallDark);

  const stage = (skin: Skin, top = false) => {
    const wp = wallpaperFor(skin);
    return (
      <div
        className={cn('stage', top && 'is-top')}
        data-skin={skin}
        data-layout={layout}
        style={{ backgroundImage: wp ? `url("${wp}")` : undefined, clipPath: top ? `inset(0 0 0 ${splitPos}%)` : undefined }}
      >
        <Player
          p={p}
          layout={layout}
          panel={panel}
          onQueue={() => setPanel((v) => (v === 'queue' ? null : 'queue'))}
          onEq={() => setPanel((v) => (v === 'eq' ? null : 'eq'))}
          onAdd={() => audioInput.current?.click()}
          onShare={share}
          onNotify={notify}
        />
      </div>
    );
  };

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#140a3c]" onDragOver={(e) => e.dataTransfer.types.includes('Files') && e.preventDefault()} onDrop={onDrop}>
      <h1 className="sr-only">قوالب مشغّل الموسيقى</h1>

      <div className="relative">
        {ui.split ? (
          <>
            {stage(lightSkin)}
            {stage(darkSkin, true)}
            <SplitHandle value={splitPos} onChange={setSplitPos} />
          </>
        ) : (
          stage(ui.skin)
        )}
      </div>

      {/* usage hint */}
      <p
        dir="rtl"
        lang="ar"
        style={{ fontFamily: AR_FONT }}
        className="pointer-events-none fixed top-4 left-4 z-10 hidden max-w-[19rem] rounded-2xl border border-white/10 bg-[#140c2a]/60 px-3.5 py-2 text-[12.5px] leading-relaxed text-white/90 backdrop-blur-xl [@media(min-width:1280px)_and_(min-height:780px)]:block"
      >
        انقر على الغلاف أو النصوص لتعديلها، واسحب ملفاتك الصوتية أو صورة إلى الصفحة.
      </p>

      {/* template dock */}
      <nav dir="rtl" lang="ar" aria-label="اختيار القالب" style={{ fontFamily: AR_FONT }} className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-2">
        <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[26px] border border-white/10 bg-[#140c2a]/72 p-1.5 text-white shadow-[0_20px_50px_rgba(8,0,40,.5)] backdrop-blur-2xl">
          {canWide && (
            <>
              <div role="group" aria-label="التخطيط" className="flex gap-1">
                <DockButton label="عمودي" pressed={ui.layout === 'stacked'} onClick={() => setUi((u) => ({ ...u, layout: 'stacked' }))} />
                <DockButton label="أفقي" pressed={ui.layout === 'wide'} onClick={() => setUi((u) => ({ ...u, layout: 'wide' }))} />
              </div>
              <span aria-hidden="true" className="mx-1 h-6 w-px bg-white/15" />
            </>
          )}

          <div role="group" aria-label="النمط" className="flex gap-1">
            {SKINS.map((s) => {
              const active = ui.split ? s.id.startsWith(family) : ui.skin === s.id;
              return (
                <DockButton key={s.id} label={s.label} showLabel="sm" pressed={active} onClick={() => setUi((u) => ({ ...u, skin: s.id }))}>
                  <span aria-hidden="true" className="relative grid size-5 flex-none place-items-center rounded-full ring-1 ring-black/15" style={s.swatch}>
                    {active && <CheckIcon className={cn('size-3 sm:hidden', s.id.endsWith('light') ? 'text-[#3b2a7a]' : 'text-white')} />}
                  </span>
                </DockButton>
              );
            })}
          </div>

          <span aria-hidden="true" className="mx-1 h-6 w-px bg-white/15" />

          <DockButton label="مقارنة" showLabel="sm" pressed={ui.split} onClick={() => setUi((u) => ({ ...u, split: !u.split }))}>
            <SplitIcon className="size-5 flex-none" />
          </DockButton>
          <DockButton label="الخلفية" showLabel="sm" onClick={() => wallInput.current?.click()}>
            <ImageIcon className="size-5 flex-none" />
          </DockButton>
          {ui.wallpaper && (
            <button
              type="button"
              aria-label="استعادة الخلفية الأصلية"
              title="استعادة الخلفية الأصلية"
              onClick={() => setUi((u) => ({ ...u, wallpaper: null }))}
              className="grid size-11 cursor-pointer place-items-center rounded-2xl text-white/85 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9a8ff]"
            >
              <ResetIcon className="size-[18px]" />
            </button>
          )}
        </div>
      </nav>

      {panel === 'queue' && <QueueSheet p={p} skin={sheetSkin} onClose={() => setPanel(null)} onAdd={() => audioInput.current?.click()} />}
      {panel === 'eq' && <EqSheet p={p} skin={sheetSkin} onClose={() => setPanel(null)} />}

      {/* toast */}
      <div role="status" aria-live="polite" dir="rtl" lang="ar" style={{ fontFamily: AR_FONT }} className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
        {toast && (
          <div key={toast.id} className="toast-in rounded-full border border-white/10 bg-[#140c2a]/88 px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_12px_30px_rgba(8,0,40,.45)] backdrop-blur-xl">
            {toast.text}
          </div>
        )}
      </div>

      <input
        ref={audioInput}
        type="file"
        accept="audio/*,.mp3,.m4a,.aac,.flac,.ogg,.opus,.wav"
        multiple
        hidden
        tabIndex={-1}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          if (files.length) void addAudio(files);
        }}
      />
      <input
        ref={wallInput}
        type="file"
        accept="image/*"
        hidden
        tabIndex={-1}
        onChange={(e) => {
          void setWallpaper(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </main>
  );
}
