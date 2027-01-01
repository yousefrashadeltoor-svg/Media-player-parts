import type { Track } from './types';

/** Downscale an image file and return it as a JPEG data URL (small enough to persist). */
export async function imageFileToDataUrl(file: Blob, max: number, quality = 0.86): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * scale));
    c.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const g = c.getContext('2d');
    if (!g) throw new Error('canvas unavailable');
    g.fillStyle = '#1b1430';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** A generated vinyl-style cover for tracks that have no artwork. */
export function placeholderCover(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const a = 246 + (h % 64);
  const b = a + 34 + ((h >> 4) % 44);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>
<defs>
<linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${a} 78% 58%)'/><stop offset='1' stop-color='hsl(${b} 80% 20%)'/></linearGradient>
<radialGradient id='r' cx='.28' cy='.2' r='.8'><stop offset='0' stop-color='#fff' stop-opacity='.38'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient>
</defs>
<rect width='400' height='400' fill='url(#g)'/><rect width='400' height='400' fill='url(#r)'/>
<g fill='none' stroke='#fff'>
<circle cx='200' cy='200' r='148' stroke-opacity='.10' stroke-width='2'/>
<circle cx='200' cy='200' r='122' stroke-opacity='.16' stroke-width='2'/>
<circle cx='200' cy='200' r='96' stroke-opacity='.12' stroke-width='2'/>
<circle cx='200' cy='200' r='52' stroke-opacity='.5' stroke-width='3'/>
</g>
<circle cx='200' cy='200' r='12' fill='#fff' fill-opacity='.9'/>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function fromFileName(name: string): { title: string; artist: string } {
  const base = name.replace(/\.[^.]+$/, '').replace(/_/g, ' ').trim();
  const m = base.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  if (m) return { artist: m[1].trim(), title: m[2].replace(/^\d+\s*[-.]?\s*/, '').trim() || m[2].trim() };
  return { title: base.replace(/^\d+\s*[-.]\s*/, '') || base, artist: '' };
}

let uid = 0;

/** Build a Track from a user supplied audio file, reading embedded tags and artwork when present. */
export async function trackFromFile(file: File): Promise<Track> {
  const guess = fromFileName(file.name);
  const track: Track = {
    id: `file-${Date.now().toString(36)}-${uid++}`,
    title: guess.title,
    artist: guess.artist || 'فنان غير معروف',
    album: '',
    cover: '',
    duration: 0,
    liked: false,
    src: URL.createObjectURL(file),
  };
  try {
    const { parseBlob } = await import('music-metadata');
    const meta = await parseBlob(file, { duration: false });
    const c = meta.common;
    if (c.title) track.title = c.title;
    if (c.artist) track.artist = c.artist;
    if (c.album) track.album = c.album;
    if (meta.format.duration) track.duration = meta.format.duration;
    const pic = c.picture?.[0];
    if (pic) {
      const blob = new Blob([new Uint8Array(pic.data)], { type: pic.format || 'image/jpeg' });
      track.cover = await imageFileToDataUrl(blob, 640).catch(() => '');
    }
  } catch {
    /* tags are optional – the file name is a fine fallback */
  }
  if (!track.cover) track.cover = placeholderCover(track.title + track.artist);
  return track;
}
