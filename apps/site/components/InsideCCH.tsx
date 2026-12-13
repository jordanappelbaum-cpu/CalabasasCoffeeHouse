'use client';

import { useEffect, useRef, useState } from 'react';
import { CCH } from '@cch/design';
import { frameScrub } from '@/lib/frameScrub';
import { OrderButton } from './OrderButton';
import { KineticType } from './KineticType';

/**
 * INSIDE CCH. A forward walk through the real room: every stop starts on a
 * real photo of the shop (research/interior, sourced in FACTS.md) and only
 * the camera moves. Scroll walks it; the last part of the pin hands over to
 * how ordering works. Reduced motion: the steps alone, no film.
 */
const COUNT = 509;
const FILM_END = 0.84;
const f = (frame: number) => ((frame - 1) / (COUNT - 1)) * FILM_END;

const STOPS = [
  { from: f(1), to: f(97), kicker: 'The shop shelf', text: 'CCH coffee, matcha and merch, on the shelf by the door.', href: CCH.shop, link: 'Shop online' },
  { from: f(104), to: f(200), kicker: 'The big table', text: 'Eight seats around one table in the middle of the room.' },
  { from: f(207), to: f(303), kicker: 'The counter', text: 'The marble counter, where orders are picked up.' },
  { from: f(310), to: f(406), kicker: 'The menu', text: 'Everything on the board is on our order page too.' },
  { from: f(413), to: f(509), kicker: 'The patio', text: 'Tables outside under the arcade.' },
];

const SETS = {
  desktop: { dir: '/walk/d', count: COUNT, w: 720, h: 900 },
  mobile: { dir: '/walk/m', count: COUNT, w: 540, h: 960 },
};

function Steps({ orderUrl }: { orderUrl: string }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-7">
      <li>
        <p className="kicker text-cch-sand">1. Order ahead</p>
        <p className="mt-2 text-[1.08rem] text-paper/90">Pick your drinks on our Toast order page, now or scheduled for later.</p>
        <div className="mt-3"><OrderButton href={orderUrl} className="btn-light" compact /></div>
      </li>
      <li>
        <p className="kicker text-cch-sand">2. Pick up</p>
        <p className="mt-2 text-[1.08rem] text-paper/90">At the counter, {CCH.street}, {CCH.city}.</p>
        <a href={CCH.maps} className="mt-3 inline-block text-paper underline decoration-paper/40 decoration-2 underline-offset-[6px] hover:decoration-paper" data-cursor="Map">Directions</a>
      </li>
      <li>
        <p className="kicker text-cch-sand">3. Take it home</p>
        <p className="mt-2 text-[1.08rem] text-paper/90">Our coffee, matcha and merch ship from the shop.</p>
        <a href={CCH.shop} className="mt-3 inline-block text-paper underline decoration-paper/40 decoration-2 underline-offset-[6px] hover:decoration-paper" data-cursor="Shop">The shop</a>
      </li>
      <li>
        <p className="kicker text-cch-sand">4. Say hi</p>
        <p className="mt-2 text-[1.08rem] text-paper/90">New drinks are announced on Instagram.</p>
        <a href={CCH.instagram} className="mt-3 inline-block text-paper underline decoration-paper/40 decoration-2 underline-offset-[6px] hover:decoration-paper" data-cursor="Open">@calabasascoffeehouse</a>
      </li>
    </ol>
  );
}

export function InsideCCH({ orderUrl }: { orderUrl: string }) {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const narrow = window.innerWidth < 900;
    const caps = Array.from(el.querySelectorAll<HTMLElement>('[data-walk-stop]'));
    const steps = el.querySelector<HTMLElement>('[data-walk-steps]');
    const filmBox = el.querySelector<HTMLElement>('[data-walk-film]');
    return frameScrub({
      el,
      canvas,
      set: narrow ? SETS.mobile : SETS.desktop,
      filmEnd: FILM_END,
      onFirstFrame: () => setReady(true),
      onProgress: (p) => {
        caps.forEach((c, k) => {
          const { from, to } = STOPS[k];
          const a = Math.min(1, Math.max(0, Math.min((p - from) / 0.025, (to - p) / 0.025)));
          c.style.opacity = String(a);
          c.style.transform = `translate3d(0, ${(1 - a) * 14}px, 0)`;
          c.style.pointerEvents = a > 0.5 ? 'auto' : 'none';
        });
        const s = Math.min(1, Math.max(0, (p - FILM_END - 0.01) / 0.06));
        if (steps) {
          steps.style.opacity = String(s);
          steps.style.transform = `translate3d(0, ${(1 - s) * 24}px, 0)`;
          steps.style.pointerEvents = s > 0.5 ? 'auto' : 'none';
        }
        if (filmBox) filmBox.style.opacity = String(1 - s * (narrow ? 0.82 : 0.55));
      },
    });
  }, []);

  return (
    <section ref={root} aria-labelledby="inside-title" className="relative h-[620vh] bg-cch-night text-paper motion-reduce:h-auto">
      <div className="mx-auto hidden max-w-7xl px-5 py-24 sm:px-8 motion-reduce:block">
        <p className="kicker text-paper/70">Inside CCH</p>
        <div className="mt-8"><Steps orderUrl={orderUrl} /></div>
      </div>
      <div className="sticky top-[4.3rem] h-[calc(100svh-4.3rem)] overflow-hidden motion-reduce:hidden">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-1 lg:grid-cols-[1fr_minmax(0,0.9fr)] lg:gap-12 lg:px-8">
          <div className="relative z-10 hidden flex-col justify-center lg:flex">
            <p className="kicker text-paper/70">Inside CCH</p>
            <KineticType
              id="inside-title"
              text="Come see how it works"
              className="kt-night mt-4 font-display text-[clamp(2.8rem,4.6vw,4.6rem)] leading-[0.95] tracking-[-0.02em]"
            />
            <p className="mt-6 max-w-md text-[1.08rem] text-paper/75">
              A walk through the shop on Park Sorrento, from the door to the patio.
            </p>
          </div>
          <div data-walk-film className="absolute inset-0 lg:relative lg:my-8">
            <canvas
              ref={canvasRef}
              className={`h-full w-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
              role="img"
              aria-label="A walk through Calabasas Coffee House: the shop shelf and the big table, the marble counter and espresso machine, the menu board, and the patio"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cch-night/70 to-transparent lg:hidden" />
          </div>
        </div>
        {/* Stop captions: over the film on phones, beside it on desktop. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8 lg:pb-14">
          <div className="mx-auto max-w-7xl">
            <div className="relative h-[8.5rem] max-w-md">
              {STOPS.map((s) => (
                <div key={s.kicker} data-walk-stop className="absolute inset-x-0 bottom-0 bg-cch-night/88 px-5 py-4 lg:bg-transparent lg:px-0" style={{ opacity: 0 }}>
                  <p className="kicker text-cch-sand">{s.kicker}</p>
                  <p className="mt-1 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.12]">{s.text}</p>
                  {s.href && (
                    <a href={s.href} className="pointer-events-auto mt-2 inline-block text-paper underline decoration-paper/40 underline-offset-4" data-cursor="Shop">{s.link}</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* How it works: the walk ends here. */}
        <div data-walk-steps className="absolute inset-0 z-20 flex items-center bg-cch-night/80 lg:bg-cch-night/92" style={{ opacity: 0, pointerEvents: 'none' }}>
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <p className="kicker text-paper/70">How it works</p>
            <div className="mt-6 max-w-3xl"><Steps orderUrl={orderUrl} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
