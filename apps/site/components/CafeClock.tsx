'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { StoreHours } from '@cch/shared';
import { cafeMoment, dateAt, lightFor, readOverride, type CafeMoment } from '@/lib/cafeClock';

interface CafeClockValue {
  moment: CafeMoment | null;
  hours: StoreHours;
}

const Ctx = createContext<CafeClockValue | null>(null);

/**
 * Live cafe light. Knows what time it is in Calabasas (or the ?t=HH:MM QA
 * override), shares the moment with everything time-aware, and writes the
 * light onto <html> as a wash over the photographs only: warm at opening,
 * clear at midday, golden toward close, and a blue dusk while closed. The
 * page ground stays the brand off-white at every hour. Before the browser
 * knows the time, nothing changes.
 */
export function CafeClock({ hours, children }: { hours: StoreHours; children: ReactNode }) {
  const [moment, setMoment] = useState<CafeMoment | null>(null);

  useEffect(() => {
    const override = readOverride(window.location.search);
    const started = Date.now();
    const anchor = override != null ? dateAt(hours, override) : null;
    const now = () => (anchor ? new Date(anchor.getTime() + (Date.now() - started)) : new Date());

    const root = document.documentElement;
    const tick = () => {
      const m = cafeMoment(hours, now());
      setMoment(m);
      const l = lightFor(m);
      root.style.setProperty('--cafe-wash', l.wash);
      root.dataset.cafeLight = '';
      root.dataset.sleep = String(l.sleeping);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [hours]);

  return <Ctx.Provider value={{ moment, hours }}>{children}</Ctx.Provider>;
}

export function useCafe(): CafeClockValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCafe must be used inside <CafeClock>');
  return v;
}
