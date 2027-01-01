import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import type { PlayerApi } from './usePlayer';
import { EQ_BANDS, EQ_PRESETS, formatTime, type Skin } from './types';
import { CloseIcon, HeartIcon, PlusIcon, ResetIcon, VolumeIcon } from './icons';

function Sheet(props: { skin: Skin; title: string; subtitle?: string; auto?: boolean; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);
  return (
    <aside className={`sheet${props.auto ? ' is-auto' : ''}`} data-skin={props.skin} role="dialog" aria-label={props.title} dir="rtl" lang="ar">
      <header className="sheet-head">
        <div>
          <h2>{props.title}</h2>
          {props.subtitle && <p>{props.subtitle}</p>}
        </div>
        <button ref={closeRef} type="button" className="sheet-x" aria-label="إغلاق" onClick={props.onClose}>
          <CloseIcon />
        </button>
      </header>
      <div className="sheet-body">{props.children}</div>
      {props.footer && <footer className="sheet-foot">{props.footer}</footer>}
    </aside>
  );
}

export function QueueSheet({ p, skin, onClose, onAdd }: { p: PlayerApi; skin: Skin; onClose: () => void; onAdd: () => void }) {
  const total = p.tracks.reduce((s, t) => s + (t.duration || 0), 0);
  const demoCount = p.tracks.filter((t) => t.demo).length;
  return (
    <Sheet
      skin={skin}
      title="قائمة التشغيل"
      subtitle={`عدد المقاطع: ${p.tracks.length} · المدة ${formatTime(total)}`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="sheet-btn is-primary" onClick={onAdd}>
            <PlusIcon />
            إضافة ملفات صوتية
          </button>
          <button type="button" className="sheet-btn" onClick={p.resetDemos} aria-label="استعادة المقاطع التجريبية" title="استعادة المقاطع التجريبية">
            <ResetIcon />
          </button>
        </>
      }
    >
      <ul className="q-list">
        {p.tracks.map((t) => {
          const isCurrent = t.id === p.current.id;
          return (
            <li key={t.id} className="q-row" data-current={isCurrent || undefined}>
              <button type="button" className="q-main" onClick={() => p.select(t.id)} aria-current={isCurrent || undefined} aria-label={`${isCurrent && p.playing ? 'إيقاف' : 'تشغيل'} ${t.title || 'مقطع بلا عنوان'}`}>
                <span className="q-thumb">
                  <img src={t.cover} alt="" loading="lazy" />
                  {isCurrent && (
                    <span className="q-bars" data-playing={p.playing || undefined} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </span>
                <span className="q-text">
                  <span className="q-title">
                    <span className="q-name" dir="auto">
                      {t.title || 'بلا عنوان'}
                    </span>
                    {t.demo && <span className="q-tag">تجريبي</span>}
                  </span>
                  <span className="q-sub" dir="auto">
                    {[t.artist, t.album].filter(Boolean).join(' · ') || '—'}
                  </span>
                </span>
                {t.liked && <HeartIcon filled style={{ width: 14, height: 14, color: 'var(--accent)', flex: 'none' }} />}
                <span className="q-time">{t.duration ? formatTime(t.duration) : '–:––'}</span>
              </button>
              <button type="button" className="q-x" disabled={p.tracks.length <= 1} onClick={() => p.removeTrack(t.id)} aria-label={`إزالة ${t.title || 'المقطع'} من القائمة`} title="إزالة من القائمة">
                <CloseIcon />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="sheet-note">
        {demoCount > 0 && 'المقاطع التجريبية موسيقى مولَّدة داخل المتصفح، وليست التسجيلات الأصلية. '}
        أضف ملفاتك (MP3 وغيرها) أو اسحبها إلى الصفحة؛ يُقرأ العنوان والفنان وصورة الغلاف من الملف تلقائياً. الملفات المضافة تبقى حتى إغلاق الصفحة.
      </p>
    </Sheet>
  );
}

export function EqSheet({ p, skin, onClose }: { p: PlayerApi; skin: Skin; onClose: () => void }) {
  const lastVolume = useRef(p.volume || 0.9);
  if (p.volume > 0) lastVolume.current = p.volume;
  const preset = EQ_PRESETS.find((x) => x.gains.every((g, i) => g === p.eq[i]))?.id;
  const fill = (ratio: number) => ({ ['--v' as string]: `${Math.round(ratio * 100)}%` }) as CSSProperties;

  return (
    <Sheet skin={skin} title="الصوت والمعادل" auto onClose={onClose}>
      <div className="eq-row">
        <button type="button" className="eq-mute" aria-pressed={p.volume === 0} aria-label={p.volume === 0 ? 'إلغاء الكتم' : 'كتم الصوت'} onClick={() => p.setVolume(p.volume === 0 ? lastVolume.current : 0)}>
          <VolumeIcon level={p.volume} />
        </button>
        <input className="rng" type="range" min={0} max={1} step={0.01} value={p.volume} style={fill(p.volume)} aria-label="مستوى الصوت" onChange={(e) => p.setVolume(Number(e.target.value))} />
        <span className="eq-value">{Math.round(p.volume * 100)}%</span>
      </div>

      <div className="eq-sep" />

      <div className="eq-chips" role="group" aria-label="إعدادات جاهزة">
        {EQ_PRESETS.map((x) => (
          <button key={x.id} type="button" className="eq-chip" aria-pressed={preset === x.id} onClick={() => p.setEq(x.gains)}>
            {x.label}
          </button>
        ))}
      </div>

      {EQ_BANDS.map((b, i) => {
        const g = p.eq[i] ?? 0;
        return (
          <label key={b.freq} className="eq-row">
            <span className="eq-label" dir="ltr">
              {b.label} Hz
            </span>
            <input className="rng" type="range" min={-12} max={12} step={1} value={g} style={fill((g + 12) / 24)} aria-label={`${b.label} هرتز`} aria-valuetext={`${g} ديسيبل`} onChange={(e) => p.setEqBand(i, Number(e.target.value))} />
            <span className="eq-value">
              {g > 0 ? '+' : ''}
              {g} dB
            </span>
          </label>
        );
      })}
      <p className="sheet-note">يُطبَّق المعادل مباشرةً على الصوت أثناء التشغيل، وتُحفظ إعداداتك تلقائياً.</p>
    </Sheet>
  );
}
