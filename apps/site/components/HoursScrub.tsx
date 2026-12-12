'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { formatClock, getStoreStatus, type StoreHours } from '@cch/shared';
import { Magnetic } from '@cch/design';

const PHOTOS = [
  { src: '/photos/good-things-hoodie.jpg', alt: 'Iced matcha and an iced latte in CCH cans' },
  { src: '/photos/tote.jpg', alt: 'The CCH tote at a cafe table' },
  { src: '/photos/trucker-hat.jpg', alt: 'The CCH trucker hat' },
  { src: '/photos/navy-hat.jpg', alt: 'The Calabasas Coffee House navy hat' },
  { src: '/photos/merch-hoodie.jpg', alt: 'An iced coffee and a CCH hoodie' },
  { src: '/photos/blue-hoodie.jpg', alt: 'An iced coffee and the CCH blue hoodie' },
  { src: '/photos/community-park.jpg', alt: 'Friends on the grass with CCH drinks' },
];

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}
function clock(min: number) {
  const total = Math.round(min);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return formatClock(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
}

/**
 * The signature scene. A pinned stage that scrubs one day at CCH, from the
 * opening hour to the closing hour the owners set, as you scroll. The clock,
 * the day bar and the film strip of their own photos are driven by the same
 * scroll progress, so the whole stage moves as one. The marker on the bar is
 * the real time in Calabasas right now.
 */
export function HoursScrub({ hours, orderUrl }: { hours: StoreHours; orderUrl: string }) {
  const root = useRef<HTMLElement>(null);
  const day = hours.weekly.find((d) => !d.closed) ?? { open: '07:00', close: '16:00' };
  const allSame = hours.weekly.every((d) => !d.closed && d.open === day.open && d.close === day.close);
  const open = toMinutes(day.open);
  const close = toMinutes(day.close);
  const [now, setNow] = useState<{ pct: number | null; label: string } | null>(null);

  useEffect(() => {
    const s = getStoreStatus(hours);
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: hours.timezone || 'America/Los_Angeles',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === 'hour')?.value) % 24;
    const m = Number(parts.find((p) => p.type === 'minute')?.value);
    const mins = h * 60 + m;
    const pct = mins >= open && mins <= close ? (mins - open) / (close - open) : null;
    setNow({ pct, label: s.isOpen ? 'Now' : s.label.replace(' · ', ', ') });
  }, [hours, open, close]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const timeEl = el.querySelector<HTMLElement>('[data-clock]')!;
    const fill = el.querySelector<HTMLElement>('[data-fill]')!;
    const strip = el.querySelector<HTMLElement>('[data-strip]')!;

    const ctx = gsap.context(() => {
      fill.style.transform = 'scaleX(0)';
      const state = { p: 0 };
      gsap.to(state, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
        onUpdate: () => {
          // Hold the closing time over the last 2% so the settled frame reads it exactly.
          const p = state.p > 0.98 ? 1 : state.p;
          timeEl.textContent = clock(open + p * (close - open));
          fill.style.transform = `scaleX(${p})`;
          const travel = strip.scrollWidth - strip.clientWidth;
          strip.style.transform = `translate3d(${-p * travel}px,0,0)`;
        },
      });
    }, el);
    return () => ctx.revert();
  }, [open, close]);

  const ticks: number[] = [];
  for (let t = Math.ceil(open / 60) * 60; t <= close; t += 60) ticks.push(t);

  return (
    <section
      ref={root}
      aria-labelledby="hours-title"
      className="relative bg-cch-night text-paper motion-safe:h-[260vh]"
    >
      <div className="flex min-h-svh flex-col justify-between overflow-hidden py-14 motion-safe:sticky motion-safe:top-[4.3rem] motion-safe:h-[calc(100svh-4.3rem)] sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="hours-title" className="font-display text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.95] tracking-[-0.02em]">
              {formatClock(day.open).replace(':00', '')} to {formatClock(day.close).replace(':00', '')}.
              <br />
              <span className="text-matcha-soft">{allSame ? 'Every day.' : 'Most days.'}</span>
            </h2>
            <p
              data-clock
              aria-hidden
              className="font-display text-[clamp(3.4rem,11vw,9.5rem)] leading-none tracking-[-0.03em] tabular-nums text-paper/90"
            >
              {formatClock(day.open)}
            </p>
          </div>

          {/* The day bar: opening to closing, one tick per hour. */}
          <div className="relative mt-10" aria-hidden>
            <div className="h-px w-full bg-paper/25" />
            <div data-fill className="absolute left-0 top-0 h-[3px] w-full origin-left -translate-y-px bg-matcha-soft" />
            <div className="mt-3 flex justify-between text-[0.85rem] text-paper/60">
              {ticks.map((t) => (
                <span key={t} className="tabular-nums">
                  <span className="sm:hidden">{clock(t).replace(/:00 (AM|PM)/, '')}</span>
                  <span className="hidden sm:inline">{clock(t).replace(':00', '')}</span>
                </span>
              ))}
            </div>
            {now?.pct != null && (
              <div className="absolute -top-7 -translate-x-1/2 text-[0.8rem] font-semibold text-matcha-soft" style={{ left: `${now.pct * 100}%` }}>
                {now.label}
                <span className="mx-auto mt-1 block h-5 w-px bg-matcha-soft" />
              </div>
            )}
          </div>
        </div>

        {/* Film strip of their own photographs, driven by the same scroll. */}
        <div className="mt-10 overflow-hidden">
          <div data-strip className="flex gap-4 pl-5 will-change-transform sm:gap-6 sm:pl-8 motion-reduce:flex-wrap">
            {PHOTOS.map((p, i) => (
              <div
                key={i}
                className={`relative shrink-0 overflow-hidden bg-cch-blue-dark ${i % 2 ? 'h-[30vh] w-[22vh] self-end' : 'h-[36vh] w-[28vh]'}`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="30vh" className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-5 px-5 sm:px-8">
          <p className="max-w-md text-[1.08rem] text-paper/75">
            Specialty coffee &amp; ceremonial matcha on Park Sorrento, Calabasas.
          </p>
          <Magnetic>
            <a href={orderUrl} className="btn-light" data-cursor="Order">
              <span data-magnetic-label>Order ahead</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
