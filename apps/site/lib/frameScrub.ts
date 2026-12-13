'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type FrameSet = { dir: string; count: number; w: number; h: number };

/** Parallel frame fetches. Two keeps decode work from crowding the scrub. */
const LANES = 2;

const frameUrl = (dir: string, i: number) => `${dir}/${String(i + 1).padStart(4, '0')}.webp`;

/**
 * One scroll position picks one film frame, drawn cover-fit on a canvas in a
 * pinned stage. Frames load when the section comes near: every 4th frame
 * first, the rest once the pin is entered. `onProgress` drives everything
 * else in the stage off the same progress, so the page moves as one system.
 */
export function frameScrub(opts: {
  el: HTMLElement;
  canvas: HTMLCanvasElement;
  set: FrameSet;
  filmEnd?: number;
  onProgress?: (p: number) => void;
  onFirstFrame?: () => void;
  /** Called once when the section first comes near (frames start loading). */
  onLive?: () => void;
  cover?: boolean;
  /** Relative scroll weight per frame (default 1): busy frames get more scroll. */
  weight?: (i: number) => number;
}) {
  const { el, canvas, set, filmEnd = 1, onProgress, onFirstFrame, onLive, cover = true, weight } = opts;
  // Cumulative scroll share per frame, so a weighted frame holds longer.
  const cum: number[] = [];
  {
    let t = 0;
    for (let i = 0; i < set.count; i++) { t += weight ? weight(i) : 1; cum.push(t); }
    for (let i = 0; i < set.count; i++) cum[i] /= t;
  }
  const frameAt = (fp: number) => {
    let lo = 0, hi = set.count - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < fp) lo = m + 1; else hi = m; }
    return lo;
  };
  gsap.registerPlugin(ScrollTrigger);
  const frames: (HTMLImageElement | null)[] = new Array(set.count).fill(null);
  const ctx = canvas.getContext('2d')!;
  let progress = 0;
  let drawn = -1;
  let trigger: ScrollTrigger | null = null;
  let lead: ScrollTrigger | null = null;
  let disposed = false;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    drawn = -1;
    draw();
  };
  const nearest = (want: number) => {
    for (let d = 0; d < set.count; d++) {
      if (frames[want - d]) return want - d;
      if (frames[want + d]) return want + d;
    }
    return -1;
  };
  const draw = () => {
    const fp = Math.min(1, progress / filmEnd);
    const want = weight ? frameAt(fp) : Math.min(set.count - 1, Math.round(fp * (set.count - 1)));
    const i = nearest(want);
    if (i < 0 || i === drawn) return;
    const img = frames[i]!;
    const cw = canvas.width;
    const ch = canvas.height;
    const s = cover
      ? Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      : Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    drawn = i;
  };
  const paint = (p: number) => {
    progress = p;
    draw();
    onProgress?.(p);
  };

  const coarse: number[] = [];
  const fine: number[] = [];
  for (let i = 0; i < set.count; i += 4) coarse.push(i);
  for (const step of [2, 1]) for (let i = 0; i < set.count; i += step) if (i % 4 && !fine.includes(i)) fine.push(i);
  let order = coarse.slice();
  let next = 0;
  let fineQueued = false;
  const pump = () => {
    if (disposed || next >= order.length) return;
    const i = order[next++];
    const img = new window.Image();
    img.decoding = 'async';
    // Decode off the main thread before the frame is ever drawn, so a scrub
    // never pays for a decode mid-frame.
    img.onload = () => {
      const done = () => {
        if (disposed) return;
        frames[i] = img;
        if (i === 0) onFirstFrame?.();
        draw();
        pump();
      };
      img.decode().then(done, done);
    };
    img.onerror = pump;
    img.src = frameUrl(set.dir, i);
  };
  const queueFine = () => {
    if (fineQueued) return;
    fineQueued = true;
    const idle = next >= order.length;
    order = order.concat(fine);
    if (idle) for (let k = 0; k < LANES; k++) pump();
  };

  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      el.dataset.filmLive = '';
      onLive?.();
      size();
      for (let k = 0; k < LANES; k++) pump();
      trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        onEnter: queueFine,
        onEnterBack: queueFine,
        onUpdate: (self) => paint(self.progress),
      });
      // The fine pass starts a screen before the pin, so a scrub never waits.
      lead = ScrollTrigger.create({ trigger: el, start: 'top bottom', onEnter: queueFine, onEnterBack: queueFine });
      if (trigger.progress > 0 || lead.isActive) queueFine();
      paint(trigger.progress);
    },
    { rootMargin: '1200px 0px' },
  );
  io.observe(el);
  window.addEventListener('resize', size);
  return () => {
    disposed = true;
    io.disconnect();
    window.removeEventListener('resize', size);
    trigger?.kill();
    lead?.kill();
  };
}
