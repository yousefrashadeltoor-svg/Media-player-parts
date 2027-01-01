import { useCallback, useEffect, useRef, useState } from 'react';
import coverHaze from '../assets/cover-haze.jpg';
import coverVelvet from '../assets/cover-velvet.jpg';
import coverOrchard from '../assets/cover-orchard.jpg';
import { demoDuration, getDemoUrl } from './synth';
import { imageFileToDataUrl, trackFromFile } from './media';
import { EQ_BANDS, type RepeatMode, type Track } from './types';

const STORE = 'haze-player:v1';

function defaults(): Track[] {
  return [
    { id: 'demo-haze', demo: 'haze', title: 'Purple haze', artist: 'Jimi hendrix', album: 'Woodstock', cover: coverHaze, duration: demoDuration('haze'), liked: true },
    { id: 'demo-velvet', demo: 'velvet', title: 'Velvet static', artist: 'Mono Arcade', album: 'Night bus', cover: coverVelvet, duration: demoDuration('velvet'), liked: false },
    { id: 'demo-orchard', demo: 'orchard', title: 'Glass orchard', artist: 'Ines Varga', album: 'Low tide', cover: coverOrchard, duration: demoDuration('orchard'), liked: false },
  ];
}

interface Saved {
  tracks?: Partial<Track>[];
  currentId?: string;
  shuffle?: boolean;
  repeat?: RepeatMode;
  volume?: number;
  eq?: number[];
}

function loadState() {
  const base = defaults();
  let saved: Saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORE) || '{}') ?? {};
  } catch {
    saved = {};
  }
  let tracks = base;
  if (Array.isArray(saved.tracks) && saved.tracks.length) {
    const byId = new Map(base.map((t) => [t.id, t]));
    const str = (v: unknown, d: string) => (typeof v === 'string' ? v : d);
    const merged = saved.tracks
      .map((s) => {
        const d = s && typeof s.id === 'string' ? byId.get(s.id) : undefined;
        if (!d || !s) return null;
        const cover = typeof s.cover === 'string' && s.cover.startsWith('data:image/') ? s.cover : d.cover;
        return { ...d, title: str(s.title, d.title), artist: str(s.artist, d.artist), album: str(s.album, d.album), liked: !!s.liked, cover };
      })
      .filter((t): t is Track => !!t);
    if (merged.length) tracks = merged;
  }
  const eq = Array.isArray(saved.eq) && saved.eq.length === EQ_BANDS.length && saved.eq.every((n) => typeof n === 'number') ? saved.eq : EQ_BANDS.map(() => 0);
  return {
    tracks,
    currentId: tracks.some((t) => t.id === saved.currentId) ? (saved.currentId as string) : tracks[0].id,
    shuffle: !!saved.shuffle,
    repeat: (['off', 'all', 'one'] as RepeatMode[]).includes(saved.repeat as RepeatMode) ? (saved.repeat as RepeatMode) : 'off',
    volume: typeof saved.volume === 'number' ? Math.min(1, Math.max(0, saved.volume)) : 0.9,
    eq,
  };
}

const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm)$/i;
export const isAudioFile = (f: File) => f.type.startsWith('audio/') || AUDIO_EXT.test(f.name);
export const isImageFile = (f: File) => f.type.startsWith('image/');

export function usePlayer(notify: (msg: string) => void) {
  const [init] = useState(loadState);
  const [tracks, setTracks] = useState<Track[]>(init.tracks);
  const [currentId, setCurrentId] = useState(init.currentId);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(init.shuffle);
  const [repeat, setRepeat] = useState<RepeatMode>(init.repeat);
  const [volume, setVolume] = useState(init.volume);
  const [eq, setEq] = useState<number[]>(init.eq);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!audioRef.current) {
    audioRef.current = new Audio();
    audioRef.current.preload = 'auto';
  }
  const graph = useRef<{ ctx: AudioContext; filters: BiquadFilterNode[] } | null>(null);
  const wantPlay = useRef(false);
  const switching = useRef(false);
  const notifyRef = useRef(notify);
  notifyRef.current = notify;

  const current = tracks.find((t) => t.id === currentId) ?? tracks[0];
  const S = useRef({ tracks, currentId: current.id, shuffle, repeat, eq });
  S.current = { tracks, currentId: current.id, shuffle, repeat, eq };

  const fail = useCallback((e: unknown) => {
    if ((e as DOMException)?.name === 'AbortError') return;
    wantPlay.current = false;
    setPlaying(false);
  }, []);

  /** Lazily routes the <audio> element through a 5-band equaliser. Must start from a user gesture. */
  const ensureGraph = useCallback(() => {
    if (graph.current) {
      if (graph.current.ctx.state === 'suspended') void graph.current.ctx.resume();
      return;
    }
    try {
      const AC: typeof AudioContext = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const source = ctx.createMediaElementSource(audioRef.current!);
      const filters = EQ_BANDS.map((b, i) => {
        const f = ctx.createBiquadFilter();
        f.type = b.type;
        f.frequency.value = b.freq;
        f.Q.value = 0.9;
        f.gain.value = S.current.eq[i] ?? 0;
        return f;
      });
      let node: AudioNode = source;
      for (const f of filters) {
        node.connect(f);
        node = f;
      }
      node.connect(ctx.destination);
      graph.current = { ctx, filters };
      if (ctx.state === 'suspended') void ctx.resume();
    } catch {
      /* the element keeps playing directly – only the EQ is unavailable */
    }
  }, []);

  const stepRef = useRef<(dir: 1 | -1, auto?: boolean) => void>(() => {});
  stepRef.current = (dir, auto = false) => {
    const a = audioRef.current!;
    const s = S.current;
    const len = s.tracks.length;
    const i = Math.max(0, s.tracks.findIndex((t) => t.id === s.currentId));
    let n = i;
    if (s.shuffle && len > 1) {
      do n = Math.floor(Math.random() * len);
      while (n === i);
    } else {
      n = i + dir;
      if (n >= len) {
        if (auto && s.repeat === 'off') {
          wantPlay.current = false;
          setPlaying(false);
          n = 0;
        } else n = 0;
      }
      if (n < 0) n = len - 1;
    }
    if (n === i) {
      a.currentTime = 0;
      setTime(0);
      if (wantPlay.current) a.play().catch(fail);
      else a.pause();
      return;
    }
    setCurrentId(s.tracks[n].id);
  };

  // ---- element events ------------------------------------------------------
  useEffect(() => {
    const a = audioRef.current!;
    const onPlay = () => {
      wantPlay.current = true;
      setPlaying(true);
    };
    const onPause = () => {
      if (switching.current || a.ended) return;
      wantPlay.current = false;
      setPlaying(false);
    };
    const onTime = () => setTime(a.currentTime);
    const onDuration = () => {
      const d = a.duration;
      if (!Number.isFinite(d) || d <= 0) return;
      setDuration(d);
      const s = S.current;
      const t = s.tracks.find((x) => x.id === s.currentId);
      if (t && Math.abs(t.duration - d) > 0.5) setTracks((ts) => ts.map((x) => (x.id === t.id ? { ...x, duration: d } : x)));
    };
    const onEnded = () => {
      if (S.current.repeat === 'one') {
        a.currentTime = 0;
        a.play().catch(fail);
      } else stepRef.current(1, true);
    };
    const onError = () => {
      if (switching.current || !a.getAttribute('src')) return;
      wantPlay.current = false;
      setPlaying(false);
      setLoading(false);
      notifyRef.current('تعذّر تشغيل هذا الملف الصوتي');
    };
    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('seeked', onTime);
    a.addEventListener('durationchange', onDuration);
    a.addEventListener('ended', onEnded);
    a.addEventListener('error', onError);
    return () => {
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('seeked', onTime);
      a.removeEventListener('durationchange', onDuration);
      a.removeEventListener('ended', onEnded);
      a.removeEventListener('error', onError);
      a.pause();
    };
  }, [fail]);

  // ---- load the current track ---------------------------------------------------
  const sourceKey = current.src ?? `demo:${current.demo}`;
  const knownDuration = useRef(current.duration);
  knownDuration.current = current.duration;
  const currentSrc = current.src;
  const currentDemo = current.demo;
  useEffect(() => {
    const a = audioRef.current!;
    let cancelled = false;
    switching.current = true;
    a.pause();
    a.removeAttribute('src');
    a.load();
    setTime(0);
    setDuration(knownDuration.current || 0);
    setLoading(true);
    const ready = currentSrc ? Promise.resolve(currentSrc) : getDemoUrl(currentDemo ?? '');
    ready
      .then((url) => {
        if (cancelled) return;
        a.src = url;
        a.load();
        switching.current = false;
        setLoading(false);
        if (wantPlay.current) a.play().catch(fail);
      })
      .catch(() => {
        if (cancelled) return;
        switching.current = false;
        setLoading(false);
        fail(null);
        notifyRef.current('تعذّر تجهيز المقطع');
      });
    return () => {
      cancelled = true;
    };
  }, [sourceKey, currentSrc, currentDemo, fail]);

  // ---- volume / eq --------------------------------------------------------------
  useEffect(() => {
    audioRef.current!.volume = volume;
  }, [volume]);

  useEffect(() => {
    graph.current?.filters.forEach((f, i) => {
      f.gain.value = eq[i] ?? 0;
    });
  }, [eq]);

  // ---- persistence (demo edits + preferences; uploaded audio lives for the session) ----
  useEffect(() => {
    const data: Saved = {
      tracks: tracks
        .filter((t) => t.demo)
        .map((t) => ({ id: t.id, title: t.title, artist: t.artist, album: t.album, liked: t.liked, cover: t.cover.startsWith('data:image/') ? t.cover : undefined })),
      currentId,
      shuffle,
      repeat,
      volume,
      eq,
    };
    try {
      localStorage.setItem(STORE, JSON.stringify(data));
    } catch {
      /* storage full or unavailable – nothing to do */
    }
  }, [tracks, currentId, shuffle, repeat, volume, eq]);

  // ---- actions ---------------------------------------------------------------------
  const toggle = useCallback(() => {
    const a = audioRef.current!;
    ensureGraph();
    if (wantPlay.current) {
      wantPlay.current = false;
      setPlaying(false);
      a.pause();
    } else {
      wantPlay.current = true;
      setPlaying(true);
      if (a.getAttribute('src')) a.play().catch(fail);
    }
  }, [ensureGraph, fail]);

  const next = useCallback(() => stepRef.current(1), []);
  const prev = useCallback(() => {
    const a = audioRef.current!;
    if (a.currentTime > 3) {
      a.currentTime = 0;
      setTime(0);
    } else stepRef.current(-1);
  }, []);

  const seek = useCallback((t: number) => {
    const a = audioRef.current!;
    if (!a.getAttribute('src') || !Number.isFinite(a.duration)) return;
    const v = Math.min(Math.max(0, t), Math.max(0, a.duration - 0.05));
    a.currentTime = v;
    setTime(v);
  }, []);

  const seekBy = useCallback((delta: number) => seek(audioRef.current!.currentTime + delta), [seek]);

  const select = useCallback(
    (id: string) => {
      if (id === S.current.currentId) {
        toggle();
        return;
      }
      ensureGraph();
      wantPlay.current = true;
      setPlaying(true);
      setCurrentId(id);
    },
    [ensureGraph, toggle],
  );

  const toggleShuffle = useCallback(() => setShuffle((v) => !v), []);
  const toggleRepeat = useCallback((mode: 'all' | 'one') => setRepeat((r) => (r === mode ? 'off' : mode)), []);

  const updateTrack = useCallback((id: string, patch: Partial<Track>) => {
    setTracks((ts) => ts.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const toggleLike = useCallback((id: string) => {
    setTracks((ts) => ts.map((t) => (t.id === id ? { ...t, liked: !t.liked } : t)));
  }, []);

  const setCover = useCallback(
    async (id: string, file: Blob) => {
      const url = await imageFileToDataUrl(file, 640);
      updateTrack(id, { cover: url });
    },
    [updateTrack],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      const audio = files.filter(isAudioFile);
      if (!audio.length) return 0;
      ensureGraph();
      const made = await Promise.all(audio.map(trackFromFile));
      setTracks((ts) => [...ts, ...made]);
      wantPlay.current = true;
      setPlaying(true);
      setCurrentId(made[0].id);
      return made.length;
    },
    [ensureGraph],
  );

  const removeTrack = useCallback((id: string) => {
    const s = S.current;
    if (s.tracks.length <= 1) return;
    const i = s.tracks.findIndex((t) => t.id === id);
    if (i < 0) return;
    const gone = s.tracks[i];
    if (id === s.currentId) setCurrentId((s.tracks[i + 1] ?? s.tracks[i - 1]).id);
    setTracks((ts) => ts.filter((t) => t.id !== id));
    if (gone.src) setTimeout(() => URL.revokeObjectURL(gone.src!), 1500);
  }, []);

  const resetDemos = useCallback(() => {
    setTracks((ts) => [...defaults(), ...ts.filter((t) => t.src)]);
  }, []);

  const setEqBand = useCallback((i: number, v: number) => setEq((e) => e.map((x, k) => (k === i ? v : x))), []);

  // ---- OS media controls -----------------------------------------------------------
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const set = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        /* unsupported action */
      }
    };
    set('play', () => !wantPlay.current && toggle());
    set('pause', () => wantPlay.current && toggle());
    set('previoustrack', prev);
    set('nexttrack', next);
    set('seekto', (d) => typeof d.seekTime === 'number' && seek(d.seekTime));
    return () => {
      (['play', 'pause', 'previoustrack', 'nexttrack', 'seekto'] as MediaSessionAction[]).forEach((a) => set(a, null));
    };
  }, [toggle, prev, next, seek]);

  useEffect(() => {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: current.title,
        artist: current.artist,
        album: current.album,
        artwork: [{ src: current.cover, sizes: '512x512' }],
      });
    } catch {
      /* artwork URL not accepted – metadata is optional */
    }
  }, [current.title, current.artist, current.album, current.cover]);

  useEffect(() => {
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
  }, [playing]);

  return {
    tracks,
    current,
    playing,
    loading,
    time,
    duration,
    shuffle,
    repeat,
    volume,
    eq,
    toggle,
    next,
    prev,
    seek,
    seekBy,
    select,
    toggleShuffle,
    toggleRepeat,
    setVolume,
    setEq,
    setEqBand,
    updateTrack,
    toggleLike,
    setCover,
    addFiles,
    removeTrack,
    resetDemos,
  };
}

export type PlayerApi = ReturnType<typeof usePlayer>;
