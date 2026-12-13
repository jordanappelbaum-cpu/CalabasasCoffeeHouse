'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Lines shown as the film plays: every one is from the shop catalog (FACTS.md). */
const LINES = [
  { from: -0.05, to: 0.34, text: 'USDA Certified Organic' },
  { from: 0.38, to: 0.52, text: 'Third party tested for mold, pesticides and heavy metals' },
  // No line over the roaster: it is generated footage, not their roaster.
  { from: 0.72, to: 0.86, text: 'Locally roasted in small batches' },
  { from: 0.89, to: 1.05, text: 'Roasted and blended to our specification by people who do it better than we could.' },
];

/** The five keyframes of the film, used as the reduced-motion stills. */
const STILLS = [
  { src: '/film/still-1.webp', alt: 'A coffee seedling pushing up through dark wet soil' },
  { src: '/film/still-2.webp', alt: 'A coffee branch with cherries ripening from green to red' },
  { src: '/film/still-3.webp', alt: 'A ripe coffee cherry split open, showing its two beans' },
  { src: '/film/still-4.webp', alt: 'Coffee beans turning brown in a drum roaster' },
  { src: '/film/still-5.webp', alt: 'Roasted coffee falling into the Calabasas Coffee House mug' },
];

/** The film plays over the first 86% of the pin; the last 14% holds on the cup. */
const FILM_END = 0.86;

/** Frame sets, extracted from one film: a lighter, portrait-cropped set for phones. */
const SETS = {
  desktop: { dir: '/film/d', count: 258, w: 1280, h: 720 },
  mobile: { dir: '/film/m', count: 258, w: 540, h: 960 },
} as const;

const frameUrl = (dir: string, i: number) => `${dir}/${String(i + 1).padStart(4, '0')}.webp`;

/**
 * GROUND TO CUP. Real-looking macro film (seedling, branch, split cherry,
 * roaster, the CCH mug), scrubbed by scroll in a pinned stage: one scroll
 * position picks the frame, like the 7-to-4 clock. Frames are fetched only
 * when the section comes near, coarse frames first so scrubbing works before
 * the set is complete. Reduced motion gets the five keyframes as stills.
 */
export function GroundToCup() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const narrow = window.matchMedia('(max-aspect-ratio: 4/5)').matches || window.innerWidth < 640;
    const set = narrow ? SETS.mobile : SETS.desktop;
    const frames: (HTMLImageElement | null)[] = new Array(set.count).fill(null);
    const ctx = canvas.getContext('2d')!;
    const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-gtc-line]'));
    const panel = el.querySelector<HTMLElement>('[data-gtc-panel]');
    let progress = 0;
    let drawn = -1;
    let trigger: ScrollTrigger | null = null;
    let disposed = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      drawn = -1;
      draw();
    };

    // Nearest loaded frame to the wanted one, searching outwards.
    const nearest = (want: number) => {
      for (let d = 0; d < set.count; d++) {
        if (frames[want - d]) return want - d;
        if (frames[want + d]) return want + d;
      }
      return -1;
    };

    const draw = () => {
      const fp = Math.min(1, progress / FILM_END);
      const want = Math.min(set.count - 1, Math.round(fp * (set.count - 1)));
      const i = nearest(want);
      if (i < 0 || i === drawn) return;
      const img = frames[i]!;
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      drawn = i;
    };

    const paint = (p: number) => {
      progress = p;
      draw();
      let any = 0;
      lines.forEach((l, k) => {
        const { from, to } = LINES[k];
        const a = Math.min(1, Math.max(0, Math.min((p - from) / 0.04, (to - p) / 0.04)));
        any = Math.max(any, a);
        l.style.opacity = String(a);
        l.style.transform = `translate3d(0, ${(1 - a) * 12}px, 0)`;
      });
      // The panel only shows while a line is on it.
      if (panel) panel.style.opacity = String(any);
    };

    // Coarse pass (every 4th frame) when the section comes near; the fine pass
    // only once the pin is actually entered, so a visitor who never scrolls
    // that far never downloads the full set.
    const coarse: number[] = [];
    const fine: number[] = [];
    for (let i = 0; i < set.count; i += 4) coarse.push(i);
    for (const step of [2, 1]) for (let i = 0; i < set.count; i += step) if (i % 4 && !fine.includes(i)) fine.push(i);
    let order: number[] = coarse.slice();
    let fineQueued = false;
    const queueFine = () => {
      if (fineQueued) return;
      fineQueued = true;
      order = order.concat(fine);
      for (let k = 0; k < 4; k++) pumpRef();
    };
    let pumpRef: () => void = () => {};

    const load = () => {
      let next = 0;
      const pump = () => {
        if (disposed || next >= order.length) return;
        const i = order[next++];
        const img = new window.Image();
        img.decoding = 'async';
        img.onload = () => {
          frames[i] = img;
          if (i === 0) setReady(true);
          draw();
          pump();
        };
        img.onerror = pump;
        img.src = frameUrl(set.dir, i);
      };
      pumpRef = () => {
        if (next < order.length) pump();
      };
      for (let k = 0; k < 4; k++) pump();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.dataset.filmLive = '';
        size();
        load();
        trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
          onEnter: queueFine,
          onEnterBack: queueFine,
          onUpdate: (self) => paint(self.progress),
        });
        if (trigger.progress > 0) queueFine();
        paint(trigger.progress);
      },
      { rootMargin: '1200px 0px' }
    );
    io.observe(el);
    window.addEventListener('resize', size);

    return () => {
      disposed = true;
      io.disconnect();
      window.removeEventListener('resize', size);
      trigger?.kill();
    };
  }, []);

  return (
    <section ref={root} aria-label="From the ground to the cup" className="relative h-[420vh] bg-cch-night motion-reduce:h-auto motion-reduce:bg-transparent">
      {/* Reduced motion: the five keyframes as stills, no pinning. */}
      <div className="mx-auto hidden max-w-7xl px-5 py-24 sm:px-8 motion-reduce:block">
        <p className="kicker">The coffee</p>
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {STILLS.map((p, i) => (
            <li key={p.src} className={`relative aspect-[4/5] overflow-hidden bg-oat ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover" />
            </li>
          ))}
        </ol>
        <ul className="mt-8 grid gap-2 text-[1.08rem] text-ink-soft sm:grid-cols-2">
          {LINES.map((l) => (
            <li key={l.text} className="border-t border-line pt-3">{l.text}</li>
          ))}
        </ul>
      </div>

      <div className="sticky top-[4.3rem] h-[calc(100svh-4.3rem)] overflow-hidden motion-reduce:hidden">
        {/* First keyframe holds the stage until the frames arrive. */}
        <Image
          src={STILLS[0].src}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" role="img" aria-label="Coffee from seedling to cup: a seedling, a branch of ripening cherries, a split cherry, the roaster, and the CCH mug" />
        {/* A whisper of grain over the film: dithers any banding in the dark, smooth areas. */}
        <div aria-hidden className="film-grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8 sm:pb-12">
          <div className="mx-auto max-w-7xl">
            <div data-gtc-panel className="relative max-w-[30rem] bg-paper/92 px-5 py-4 sm:px-6 sm:py-5" style={{ opacity: 0 }}>
              <p className="kicker">The coffee</p>
              <div className="relative mt-2 h-[7rem] sm:h-[6.4rem]">
                {LINES.map((l) => (
                  <p
                    key={l.text}
                    data-gtc-line
                    className="absolute inset-x-0 top-0 font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.1] text-cch-night"
                    style={{ opacity: 0 }}
                  >
                    {l.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
