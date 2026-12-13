'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FilmStills } from './FilmStills';
import { frameScrub } from '@/lib/frameScrub';

/** Lines shown as the film plays: every one is from the shop catalog (FACTS.md). */
export const LINES = [
  { from: -0.05, to: 0.15, text: 'USDA Certified Organic' },
  { from: 0.19, to: 0.35, text: 'Locally roasted in small batches' },
  { from: 0.4, to: 0.62, text: 'Third party tested for mold, pesticides and heavy metals' },
  { from: 0.68, to: 1.05, text: 'Roasted and blended to our specification by people who do it better than we could.' },
];

/** The film plays over the first 88% of the pin; the rest holds on the cup. */
const FILM_END = 0.88;

const SETS = {
  desktop: { dir: '/film/d', count: 469, w: 1280, h: 720 },
  mobile: { dir: '/film/m', count: 469, w: 540, h: 960 },
};

/**
 * Real-photo cut-outs (generated as macro photographs, background removed)
 * that ride in front of the film at their own depth and cross the frame edge.
 * x/y are where they sit mid-flight (percent of the stage), d is depth: the
 * nearer, the faster and bigger they move. `at` is the film progress where
 * each one passes closest.
 */
const FG = [
  { src: 'bean-motionblur-a', x: 8, y: 30, d: 1.5, s: 0.9, r: -18, at: 0.06 },
  { src: 'bean-three-quarter', x: 84, y: 18, d: 1.1, s: 0.55, r: 24, at: 0.1 },
  { src: 'bean-airborne', x: 76, y: 70, d: 0.7, s: 0.38, r: -8, at: 0.16 },
  { src: 'bean-profile', x: 16, y: 78, d: 0.9, s: 0.42, r: 40, at: 0.2 },
  { src: 'grounds-spray-a', x: 88, y: 46, d: 1.3, s: 0.8, r: 0, at: 0.3 },
  { src: 'grounds-spray-b', x: 6, y: 58, d: 1.0, s: 0.7, r: 12, at: 0.36 },
  { src: 'bean-motionblur-b', x: 90, y: 84, d: 1.6, s: 1.0, r: 160, at: 0.44 },
  { src: 'bean-crease-flat', x: 12, y: 16, d: 0.6, s: 0.34, r: -30, at: 0.5 },
  { src: 'grounds-spray-c', x: 80, y: 12, d: 0.8, s: 0.6, r: 0, at: 0.78 },
  { src: 'bean-back', x: 88, y: 8, d: 1.2, s: 0.5, r: 70, at: 0.9 },
];

/**
 * GRIND TO CUP. One continuous photoreal shot (beans, grinder, portafilter,
 * the pull into the real CCH mug), scrubbed by scroll in a pinned stage, with
 * real cut-out beans and grounds flying past in front of it at their own
 * depths. Reduced motion gets five stills.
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
    const narrow = window.matchMedia('(max-aspect-ratio: 4/5)').matches || window.innerWidth < 640;
    const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-gtc-line]'));
    const panel = el.querySelector<HTMLElement>('[data-gtc-panel]');
    const fg = Array.from(el.querySelectorAll<HTMLImageElement>('[data-fg]'));
    // The cut-outs load with the film, then decode up front so their first
    // flight never decodes mid-scroll.
    const loadFg = () =>
      fg.forEach((f) => {
        f.src = f.dataset.src!;
        f.decode?.().catch(() => {});
      });
    const vh = () => window.innerHeight;
    return frameScrub({
      el,
      canvas,
      set: narrow ? SETS.mobile : SETS.desktop,
      filmEnd: FILM_END,
      onFirstFrame: () => setReady(true),
      onLive: loadFg,
      // The two-handed pass at the machine (frames ~255-280) gets twice the scroll.
      weight: (i) => (i >= 254 && i <= 280 ? 2 : 1),
      onProgress: (p) => {
        let any = 0;
        lines.forEach((l, k) => {
          const { from, to } = LINES[k];
          const a = Math.min(1, Math.max(0, Math.min((p - from) / 0.04, (to - p) / 0.04)));
          any = Math.max(any, a);
          l.style.opacity = String(a);
          l.style.transform = `translate3d(0, ${(1 - a) * 12}px, 0)`;
        });
        if (panel) panel.style.opacity = String(any);
        const fp = Math.min(1, p / FILM_END);
        const h = vh();
        fg.forEach((f, k) => {
          const { d, at, r } = FG[k];
          const t = (fp - at) / 0.22; // -1..1 across its pass
          if (t < -1.2 || t > 1.2) {
            f.style.opacity = '0';
            return;
          }
          // Comes from deep in the shot toward the lens: grows, speeds up,
          // and leaves past the frame edge.
          const grow = 0.35 + Math.max(0, t + 1) * 0.9 * d;
          const y = -t * h * 0.55 * d;
          const fade = Math.min(1, (t + 1.2) / 0.35) * Math.min(1, (1.2 - t) / 0.25);
          f.style.opacity = String(Math.max(0, fade));
          f.style.transform = `translate3d(-50%, calc(-50% + ${y.toFixed(1)}px), 0) scale(${grow.toFixed(3)}) rotate(${(r + t * 40 * d).toFixed(1)}deg)`;
        });
      },
    });
  }, []);

  return (
    <section ref={root} aria-label="From the grinder to the cup" className="relative h-[560vh] bg-cch-night motion-reduce:h-auto motion-reduce:bg-transparent">
      <FilmStills />
      <div className="sticky top-[4.3rem] h-[calc(100svh-4.3rem)] overflow-hidden motion-reduce:hidden">
        {/* The film sits in a frame so the flying beans can break its edge. */}
        <div className="absolute inset-x-0 bottom-[8.75rem] top-0 sm:inset-[4.5vh_4vw]">
          <Image
            src="/film/still-1.webp"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="One shot from the grinder to the cup: beans in the grinder, grounds falling into the portafilter, the espresso pulled straight into the CCH mug"
          />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {FG.map((f) => (
            <img
              key={f.src}
              data-fg
              data-src={`/film/fg/${f.src}.webp`}
              alt=""
              decoding="async"
              className="absolute h-auto max-w-none will-change-transform"
              style={{ left: `${f.x}%`, top: `${f.y}%`, opacity: 0, width: `calc(clamp(110px, 16vw, 260px) * ${f.s})` }}
              width={420}
              height={420}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-[6vw] sm:pb-[8vh]">
          <div data-gtc-panel className="relative max-w-[30rem] bg-paper px-5 py-3 sm:bg-paper/92 sm:px-6 sm:py-5" style={{ opacity: 0 }}>
            <p className="kicker">The coffee</p>
            <div className="relative mt-1 h-[5.4rem] sm:mt-2 sm:h-[6.4rem]">
              {LINES.map((l) => (
                <p key={l.text} data-gtc-line className="absolute inset-x-0 top-0 font-display text-[clamp(1.2rem,2.4vw,2rem)] leading-[1.1] text-cch-night" style={{ opacity: 0 }}>
                  {l.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
