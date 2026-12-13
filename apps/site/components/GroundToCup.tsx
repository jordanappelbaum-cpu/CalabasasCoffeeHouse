'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Steam } from './Steam';
import type { GroundScene } from './groundScene';

/** Lines shown as the scene plays: every one is from the shop catalog (FACTS.md). */
const LINES = [
  { from: 0.02, to: 0.3, text: 'USDA Certified Organic' },
  { from: 0.4, to: 0.64, text: 'Third party tested for mold, pesticides and heavy metals' },
  { from: 0.68, to: 0.84, text: 'Locally roasted in small batches' },
  { from: 0.87, to: 1.01, text: 'Roasted and blended to our specification by people who do it better than we could.' },
];

const POSTERS = [
  { src: '/scene/gtc-1.webp', alt: 'A coffee seedling breaking through the soil' },
  { src: '/scene/gtc-2.webp', alt: 'A coffee branch with green cherries' },
  { src: '/scene/gtc-3.webp', alt: 'The cherries ripened red' },
  { src: '/scene/gtc-4.webp', alt: 'Two roasted beans tumbling' },
  { src: '/scene/gtc-5.webp', alt: 'Coffee grounds falling into the CCH mug' },
];

/** Devices that get the still poster sequence instead of live 3D. */
function wantsPosters(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if ((nav.deviceMemory ?? 8) <= 2) return true;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl');
    if (!gl) return true;
    if (coarse) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      if (/Mali-(4|T6|T7)|Adreno \(TM\) [2-4]\d\d|PowerVR SGX|SwiftShader/i.test(name)) return true;
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return true;
  }
  return false;
}

/**
 * GROUND TO CUP. Eli's "coffee beans growing from the ground", remade to flow:
 * one pinned stage, one scroll position, seedling to grounds in the CCH mug.
 * three.js is fetched only when the section comes near the viewport, so it
 * never touches the first load. Reduced motion, data saver and weak devices
 * get five stills rendered from the same scene.
 */
export function GroundToCup() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [steamAt, setSteamAt] = useState<{ x: number; y: number; w: number } | null>(null);
  const [frame, setFrame] = useState(0);
  const [stills, setStills] = useState(false);

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    // Reduced motion never pins: CSS shows the still grid instead (no JS, no shift).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const capture = new URLSearchParams(window.location.search).has('gtc-capture');
    const posters = !capture && wantsPosters();
    let scene: GroundScene | null = null;
    let trigger: ScrollTrigger | null = null;
    let disposed = false;
    const lines = Array.from(el.querySelectorAll<HTMLElement>('[data-gtc-line]'));
    if (capture) {
      // Poster capture: transparent page so the stills carry no ground colour
      // and sit on whatever light the cafe clock sets.
      el.querySelector<HTMLElement>('[data-gtc-kicker]')?.style.setProperty('opacity', '0');
      document.documentElement.style.setProperty('background', 'transparent', 'important');
      document.body.style.setProperty('background', 'transparent', 'important');
    }

    const paint = (p: number) => {
      if (posters) setFrame(Math.min(POSTERS.length - 1, Math.floor(p * POSTERS.length)));
      else scene?.setProgress(p);
      lines.forEach((l, i) => {
        const { from, to } = LINES[i];
        const a = Math.min(1, Math.max(0, Math.min((p - from) / 0.04, (to - p) / 0.04)));
        l.style.opacity = String(capture ? 0 : a);
        l.style.transform = `translate3d(0, ${(1 - a) * 14}px, 0)`;
      });
      const mouth = !posters && p > 0.92 ? scene?.cupMouth() ?? null : null;
      setSteamAt((prev) => {
        if (!mouth) return prev ? null : prev;
        if (prev && Math.abs(prev.x - mouth.x) < 2 && Math.abs(prev.y - mouth.y) < 2) return prev;
        return mouth;
      });
    };

    const boot = async () => {
      if (posters) setStills(true);
      else {
        const { createGroundScene } = await import('./groundScene');
        if (disposed) return;
        scene = createGroundScene(canvas, '/photos/cch-mug.png');
      }
      trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => paint(self.progress),
      });
      paint(trigger.progress);
      (window as unknown as { __gtc?: (p: number) => void }).__gtc = paint;
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          boot();
        }
      },
      { rootMargin: '900px 0px' }
    );
    io.observe(el);
    const onResize = () => scene?.resize();
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      io.disconnect();
      window.removeEventListener('resize', onResize);
      trigger?.kill();
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} aria-label="From the ground to the cup" className="relative h-[420vh] motion-reduce:h-auto">
      {/* Reduced motion: the five stills, laid out, no pinning. */}
      <div className="mx-auto hidden max-w-7xl px-5 py-24 sm:px-8 motion-reduce:block">
        <p className="kicker">The coffee</p>
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {POSTERS.map((p, i) => (
            <li key={p.src} className={`relative aspect-[3/4] overflow-hidden bg-oat ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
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
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        {stills && (
          // Low-power devices: the same scene as stills, stepped by the same scroll.
          <div className="absolute inset-0 flex items-end justify-center lg:justify-end lg:pr-[8%]">
            <div className="relative h-full w-full max-w-[min(100%,75svh)]">
              {POSTERS.map((p, i) => (
                <Image
                  key={p.src}
                  src={p.src}
                  alt={i === frame ? p.alt : ''}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-contain object-bottom transition-opacity duration-500 ${i === frame ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>
        )}
        <div className="pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-start px-5 pt-10 sm:px-8 lg:justify-center lg:pt-0">
          <p className="kicker" data-gtc-kicker>The coffee</p>
          <div className="relative mt-5 h-[9rem] max-w-[24rem] sm:h-[10rem] lg:max-w-[30rem]">
            {LINES.map((l) => (
              <p
                key={l.text}
                data-gtc-line
                className="absolute inset-x-0 top-0 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.01em] text-cch-night"
                style={{ opacity: 0 }}
              >
                {l.text}
              </p>
            ))}
          </div>
        </div>
        {steamAt && (
          <div
            className="pointer-events-none absolute"
            style={{
              left: steamAt.x - steamAt.w * 1.1,
              top: steamAt.y - steamAt.w * 3.1,
              width: steamAt.w * 2.2,
              height: steamAt.w * 3.2,
            }}
          >
            <Steam className="h-full w-full" />
          </div>
        )}
      </div>
    </section>
  );
}
