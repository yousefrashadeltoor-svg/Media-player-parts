/**
 * Built-in demo music.
 * Each demo is synthesised once in the browser, encoded to a WAV blob and handed
 * to the regular <audio> element – so demos and user files share exactly the
 * same playback path (seeking, EQ, media keys, …).
 */

type Chord = [rootOffset: number, intervals: number[]];

interface Spec {
  bpm: number;
  bars: number;
  root: number; // midi note of the key (bass register)
  prog: Chord[];
  padWave: OscillatorType;
  arpWave: OscillatorType;
  arpDiv: 8 | 16;
  arpPattern: number[]; // indexes into the chord (>= chord length -> next octave)
  bass: (number | null)[]; // 8 eighth-note steps, semitones above chord root
  kick: number[]; // beat positions inside a bar
  swing: number; // 0..0.4
  cutoff: number; // pad / arp brightness
  seed: number;
}

const SPECS: Record<string, Spec> = {
  haze: {
    bpm: 92,
    bars: 32,
    root: 40, // E
    prog: [
      [0, [0, 3, 7, 10]],
      [3, [0, 4, 7, 12]],
      [5, [0, 4, 7, 10]],
      [0, [0, 3, 7, 10]],
    ],
    padWave: 'sawtooth',
    arpWave: 'square',
    arpDiv: 8,
    arpPattern: [0, 2, 3, 2, 4, 3, 2, 1],
    bass: [0, null, 0, 12, null, 0, 7, 10],
    kick: [0, 1.5, 2, 3.5],
    swing: 0.14,
    cutoff: 1500,
    seed: 7,
  },
  velvet: {
    bpm: 112,
    bars: 44,
    root: 45, // A
    prog: [
      [0, [0, 3, 7, 10]],
      [-4, [0, 4, 7, 11]],
      [3, [0, 4, 7, 11]],
      [-2, [0, 4, 7, 9]],
    ],
    padWave: 'sawtooth',
    arpWave: 'sawtooth',
    arpDiv: 16,
    arpPattern: [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 4, 2, 5, 4, 2, 1],
    bass: [0, 0, 12, 0, 0, 12, 0, 7],
    kick: [0, 1, 2, 3],
    swing: 0,
    cutoff: 2200,
    seed: 21,
  },
  orchard: {
    bpm: 78,
    bars: 28,
    root: 38, // D
    prog: [
      [0, [0, 4, 7, 11]],
      [-3, [0, 3, 7, 10]],
      [5, [0, 4, 7, 11]],
      [7, [0, 5, 7, 10]],
    ],
    padWave: 'triangle',
    arpWave: 'triangle',
    arpDiv: 8,
    arpPattern: [0, 2, 1, 3, 2, 4, 3, 1],
    bass: [0, null, null, 7, 0, null, 12, null],
    kick: [0, 2.5],
    swing: 0.3,
    cutoff: 1300,
    seed: 3,
  },
};

const TAIL = 2;
const SAMPLE_RATE = 32000;

export function demoDuration(id: string): number {
  const s = SPECS[id];
  return s ? (s.bars * 4 * 60) / s.bpm + TAIL : 0;
}

export function isDemo(id: string | undefined): boolean {
  return !!id && id in SPECS;
}

const mtof = (m: number) => 440 * 2 ** ((m - 69) / 12);

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Stereo = [Float32Array, Float32Array];

/** Per-context toolbox: tiny synth voices built from Web Audio nodes. */
function kit(ctx: OfflineAudioContext, beat: number, rand: () => number) {
  const out = ctx.createGain();
  out.connect(ctx.destination);

  const pan = (value: number, dest: AudioNode): AudioNode => {
    if (!ctx.createStereoPanner) return dest;
    const p = ctx.createStereoPanner();
    p.pan.value = value;
    p.connect(dest);
    return p;
  };

  let echoIn: GainNode | null = null;
  const echo = (): AudioNode => {
    if (echoIn) return echoIn;
    echoIn = ctx.createGain();
    const delay = ctx.createDelay(2);
    delay.delayTime.value = beat * 0.75;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.42;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    const wet = ctx.createGain();
    wet.gain.value = 0.34;
    echoIn.connect(delay);
    delay.connect(tone);
    tone.connect(feedback);
    feedback.connect(delay);
    tone.connect(wet);
    wet.connect(out);
    return echoIn;
  };

  let noise: AudioBuffer | null = null;
  const noiseBuffer = () => {
    if (!noise) {
      noise = ctx.createBuffer(1, SAMPLE_RATE, SAMPLE_RATE);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = rand() * 2 - 1;
    }
    return noise;
  };

  const tone = (type: OscillatorType, freq: number, t: number, dur: number, peak: number, attack: number, dest: AudioNode, detune = 0, sustain = 0) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    if (sustain > 0) {
      g.gain.linearRampToValueAtTime(peak * sustain, t + dur * 0.8);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
    } else {
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.02);
  };

  const hit = (t: number, dur: number, peak: number, type: BiquadFilterType, freq: number, q: number, panning = 0) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffer();
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(panning ? pan(panning, out) : out);
    s.start(t, rand() * 0.5);
    s.stop(t + dur + 0.02);
  };

  const kick = (t: number, peak = 0.9) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(155, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.11);
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.connect(g);
    g.connect(out);
    o.start(t);
    o.stop(t + 0.36);
  };

  return { ctx, out, pan, echo, tone, hit, kick };
}

type Kit = ReturnType<typeof kit>;

/**
 * The song is arranged from short 4-bar stems (pad, arp, bass, drums, fill, two leads).
 * Each stem is rendered once in its own small OfflineAudioContext and then layered
 * sample-accurately in plain typed arrays – orders of magnitude cheaper than
 * scheduling the whole song as one huge audio graph.
 */
async function render(spec: Spec): Promise<Stereo> {
  const OAC: typeof OfflineAudioContext =
    window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  const beat = 60 / spec.bpm;
  const bar = beat * 4;
  const cycleLen = bar * 4;
  const chord = (b: number) => {
    const [rootOff, ivs] = spec.prog[b % spec.prog.length];
    return { root: spec.root + rootOff, ivs };
  };

  const stem = async (seed: number, build: (k: Kit) => void): Promise<Stereo> => {
    const ctx = new OAC(2, Math.ceil((cycleLen + TAIL) * SAMPLE_RATE), SAMPLE_RATE);
    build(kit(ctx, beat, rng(spec.seed * 97 + seed)));
    const buf = await ctx.startRendering();
    return [buf.getChannelData(0), buf.getChannelData(1)];
  };

  const pad = stem(1, (k) => {
    const f = k.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 0.8;
    f.frequency.setValueAtTime(spec.cutoff * 0.55, 0);
    f.frequency.linearRampToValueAtTime(spec.cutoff, cycleLen * 0.75);
    f.frequency.linearRampToValueAtTime(spec.cutoff * 0.55, cycleLen);
    f.connect(k.out);
    const l = k.pan(-0.55, f);
    const r = k.pan(0.55, f);
    for (let b = 0; b < 4; b++) {
      const c = chord(b);
      c.ivs.forEach((iv, i) => {
        const hz = mtof(c.root + 12 + iv);
        k.tone(spec.padWave, hz, b * bar, bar + 0.35, 0.05, 0.4, i % 2 ? l : r, -7, 0.8);
        k.tone(spec.padWave, hz, b * bar, bar + 0.35, 0.05, 0.4, i % 2 ? r : l, 8, 0.8);
      });
    }
  });

  const arp = stem(2, (k) => {
    const f = k.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 2.5;
    f.frequency.setValueAtTime(spec.cutoff * 0.9, 0);
    f.frequency.linearRampToValueAtTime(spec.cutoff * 2.2, cycleLen * 0.5);
    f.frequency.linearRampToValueAtTime(spec.cutoff * 0.9, cycleLen);
    f.connect(k.out);
    f.connect(k.echo());
    const l = k.pan(-0.35, f);
    const r = k.pan(0.35, f);
    const stepDur = bar / spec.arpDiv;
    for (let b = 0; b < 4; b++) {
      const c = chord(b);
      for (let s = 0; s < spec.arpDiv; s++) {
        const idx = spec.arpPattern[s % spec.arpPattern.length];
        const iv = c.ivs[idx % c.ivs.length] + 12 * Math.floor(idx / c.ivs.length);
        const off = s % 2 ? stepDur * spec.swing : 0;
        k.tone(spec.arpWave, mtof(c.root + 24 + iv), b * bar + s * stepDur + off, stepDur * 1.7, 0.1, 0.006, s % 2 ? l : r);
      }
    }
  });

  const bass = stem(3, (k) => {
    const f = k.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 520;
    f.connect(k.out);
    const stepDur = bar / 8;
    for (let b = 0; b < 4; b++) {
      const c = chord(b);
      spec.bass.forEach((n, s) => {
        if (n === null) return;
        const off = s % 2 ? stepDur * spec.swing : 0;
        const hz = mtof(c.root - 12 + n);
        k.tone('triangle', hz, b * bar + s * stepDur + off, stepDur * 0.95, 0.42, 0.008, f, 0, 0.6);
        k.tone('sawtooth', hz, b * bar + s * stepDur + off, stepDur * 0.9, 0.1, 0.008, f, 0, 0.4);
      });
    }
  });

  const drums = stem(4, (k) => {
    for (let b = 0; b < 4; b++) {
      const t0 = b * bar;
      spec.kick.forEach((p) => k.kick(t0 + p * beat));
      [1, 3].forEach((p) => {
        k.hit(t0 + p * beat, 0.17, 0.3, 'bandpass', 1900, 0.8);
        k.tone('triangle', 190, t0 + p * beat, 0.09, 0.22, 0.002, k.out);
      });
      for (let h = 0; h < 8; h++) {
        const off = h % 2 ? (beat / 2) * spec.swing : 0;
        k.hit(t0 + h * (beat / 2) + off, h % 2 ? 0.06 : 0.035, h % 2 ? 0.1 : 0.06, 'highpass', 7200, 0.7, h % 2 ? 0.25 : -0.25);
      }
    }
  });

  const fill = stem(5, (k) => {
    const t0 = 3 * bar + 3 * beat;
    for (let r = 0; r < 4; r++) k.hit(t0 + (r * beat) / 4, 0.11, 0.17 + r * 0.045, 'bandpass', 1400 + r * 320, 1, r % 2 ? 0.2 : -0.2);
  });

  const lead = (seed: number) =>
    stem(seed, (k) => {
      const rand = rng(spec.seed * 13 + seed);
      let idx = 2;
      for (let b = 0; b < 4; b++) {
        const c = chord(b);
        const scale = [...c.ivs, ...c.ivs.map((v) => v + 12)];
        const starts = b % 2 ? [0, 1.5, 2.5] : [0, 1, 2, 3.5];
        starts.forEach((st, i) => {
          idx = Math.max(1, Math.min(scale.length - 1, idx + Math.round(rand() * 4 - 2)));
          const dur = ((starts[i + 1] ?? 4) - st) * beat * 0.92;
          const hz = mtof(c.root + 24 + scale[idx]);
          k.tone('sine', hz, b * bar + st * beat, dur, 0.12, 0.03, k.out, 0, 0.7);
          k.tone('triangle', hz * 2, b * bar + st * beat, dur, 0.035, 0.03, k.pan(i % 2 ? 0.2 : -0.2, k.echo()), 4, 0.5);
        });
      }
    });

  const [sPad, sArp, sBass, sDrums, sFill, sLeadA, sLeadB] = await Promise.all([pad, arp, bass, drums, fill, lead(6), lead(7)]);

  // ---- arrangement -------------------------------------------------------------
  const cycles = Math.round(spec.bars / 4);
  const N = Math.ceil((spec.bars * bar + TAIL) * SAMPLE_RATE);
  const L = new Float32Array(N);
  const R = new Float32Array(N);
  const add = (st: Stereo, cycle: number, gain: number) => {
    const off = Math.round(cycle * cycleLen * SAMPLE_RATE);
    const n = Math.min(st[0].length, N - off);
    const [l, r] = st;
    for (let i = 0; i < n; i++) {
      L[off + i] += l[i] * gain;
      R[off + i] += r[i] * gain;
    }
  };
  const mid = Math.floor(cycles / 2);
  for (let c = 0; c < cycles; c++) {
    const last = c === cycles - 1;
    const breakdown = c === mid;
    add(sPad, c, 1);
    add(sArp, c, c === 0 ? 0.55 : Math.min(1, 0.7 + c * 0.06));
    if (c >= 1) add(sBass, c, breakdown ? 0.8 : 1);
    if (c >= 1 && !breakdown && !last) add(sDrums, c, 1);
    if (c >= 1 && !last && (c + 1 === mid || breakdown || c === cycles - 2 || c % 2 === 0)) add(sFill, c, 1);
    if (c > mid && !last) add(c % 2 ? sLeadA : sLeadB, c, 1);
  }

  // ---- master: fades + soft limiter ------------------------------------------------
  const fadeIn = Math.round(0.4 * SAMPLE_RATE);
  const fadeOut = Math.round(1.6 * SAMPLE_RATE);
  for (let i = 0; i < N; i++) {
    let g = 1.05;
    if (i < fadeIn) g *= i / fadeIn;
    else if (i > N - fadeOut) g *= (N - i) / fadeOut;
    L[i] = Math.tanh(L[i] * g);
    R[i] = Math.tanh(R[i] * g);
  }
  return [L, R];
}

function encodeWav([l, r]: Stereo): Blob {
  const n = l.length;
  const bytes = n * 4;
  const ab = new ArrayBuffer(44 + bytes);
  const v = new DataView(ab);
  const str = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
  };
  str(0, 'RIFF');
  v.setUint32(4, 36 + bytes, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 2, true);
  v.setUint32(24, SAMPLE_RATE, true);
  v.setUint32(28, SAMPLE_RATE * 4, true);
  v.setUint16(32, 4, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, bytes, true);
  const out = new Int16Array(ab, 44, n * 2);
  for (let i = 0, j = 0; i < n; i++) {
    out[j++] = l[i] * 32767;
    out[j++] = r[i] * 32767;
  }
  return new Blob([ab], { type: 'audio/wav' });
}

const cache = new Map<string, Promise<string>>();

/** Returns an object URL for the demo, rendering it on first use. */
export function getDemoUrl(id: string): Promise<string> {
  let p = cache.get(id);
  if (!p) {
    const spec = SPECS[id];
    if (!spec) return Promise.reject(new Error(`unknown demo ${id}`));
    p = render(spec).then((b) => URL.createObjectURL(encodeWav(b)));
    p.catch(() => cache.delete(id));
    cache.set(id, p);
  }
  return p;
}
