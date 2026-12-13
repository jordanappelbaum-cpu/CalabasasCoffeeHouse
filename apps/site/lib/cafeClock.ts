/**
 * The cafe's clock, in Calabasas time, from the hours in site_settings.
 *
 * Everything time-aware on the site (the light, the open sign, the hours
 * scene's "now" marker, the Order buttons' sleep state) reads this, so a QA
 * override (?t=HH:MM) moves all of it together. Weekend and holiday logic come
 * only from the row: `weekly` per day, `overrides` per date.
 */

import { getStoreStatus, formatClock, type StoreHours } from '@cch/shared';

const DAY_MS = 86_400_000;

function partsIn(tz: string, d: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return {
    dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
    ymd: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')) + Number(get('second')) / 60,
  };
}

function toMin(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** "?t=21:00" -> minutes after midnight, or null. */
export function readOverride(search: string): number | null {
  const m = new URLSearchParams(search).get('t')?.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const mm = Number(m[2]);
  return h < 24 && mm < 60 ? h * 60 + mm : null;
}

/** A Date whose wall clock in the store's zone is today at `minutes`. */
export function dateAt(hours: StoreHours, minutes: number, base = new Date()): Date {
  const tz = hours.timezone || 'America/Los_Angeles';
  const cur = partsIn(tz, base).minutes;
  return new Date(base.getTime() + (minutes - cur) * 60_000);
}

function dayHours(hours: StoreHours, dow: number, ymd: string) {
  const o = hours.overrides?.find((x) => x.date === ymd);
  const b = hours.weekly.find((d) => d.dow === dow);
  if (o) {
    if (o.closed) return null;
    const open = o.open ?? b?.open;
    const close = o.close ?? b?.close;
    return open && close ? { open, close } : null;
  }
  if (!b || b.closed) return null;
  return { open: b.open, close: b.close };
}

export interface CafeMoment {
  now: Date;
  isOpen: boolean;
  /** 0 at opening, 1 at closing; null while closed. */
  phase: number | null;
  /** Next opening, when closed. */
  nextOpen: Date | null;
  /** "7" or "7:30" style label for the next opening. */
  nextOpenLabel: string | null;
  statusLabel: string;
}

export function cafeMoment(hours: StoreHours, now: Date): CafeMoment {
  const tz = hours.timezone || 'America/Los_Angeles';
  const s = getStoreStatus(hours, now);
  const p = partsIn(tz, now);
  const today = dayHours(hours, p.dow, p.ymd);

  let phase: number | null = null;
  if (s.isOpen && today) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    phase = Math.max(0, Math.min(1, (p.minutes - o) / Math.max(1, c - o)));
  }

  let nextOpen: Date | null = null;
  let nextOpenLabel: string | null = null;
  if (!s.isOpen) {
    for (let i = 0; i <= 7; i++) {
      const probe = new Date(now.getTime() + i * DAY_MS);
      const pp = partsIn(tz, probe);
      const h = dayHours(hours, pp.dow, pp.ymd);
      if (!h) continue;
      const openMin = toMin(h.open);
      if (i === 0 && p.minutes >= openMin) continue;
      nextOpen = new Date(probe.getTime() + (openMin - pp.minutes) * 60_000);
      nextOpenLabel = formatClock(h.open).replace(':00', '').replace(/ (AM|PM)$/, '');
      break;
    }
  }

  return { now, isOpen: s.isOpen, phase, nextOpen, nextOpenLabel, statusLabel: s.label };
}

/** "9h 59m" until `target`; "12m 05s" inside the last hour. */
export function countdown(target: Date, now: Date): string {
  const t = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m ${String(s).padStart(2, '0')}s`;
}

/* ---- Light ------------------------------------------------------------- */

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const toHex = (c: RGB) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;

/**
 * Three keys across the open day, all inside the cream family, plus sleep.
 * Every value here was checked for AA contrast against ink, ink-soft,
 * ink-faint and CCH blue (see ACCEPTANCE line 31).
 */
const KEYS = {
  dawn: { ground: '#f6ebdd', paper: '#fbf4ea', oat: '#efe0cd', wash: [255, 196, 128, 0.16] },
  noon: { ground: '#f4efe7', paper: '#fbf8f3', oat: '#ebe5da', wash: [255, 255, 255, 0] },
  gold: { ground: '#f5e8d2', paper: '#fbf3e4', oat: '#efdcbf', wash: [255, 186, 84, 0.2] },
  sleep: { ground: '#e4ded5', paper: '#ece7df', oat: '#dfd8cc', wash: [24, 34, 48, 0.34] },
} as const;

export interface LightVars {
  ground: string;
  paper: string;
  oat: string;
  wash: string;
  sleeping: boolean;
}

export function lightFor(m: CafeMoment): LightVars {
  if (!m.isOpen || m.phase == null) {
    const k = KEYS.sleep;
    return { ground: k.ground, paper: k.paper, oat: k.oat, wash: `rgba(${k.wash.join(',')})`, sleeping: true };
  }
  const p = m.phase;
  const [a, b, t] = p < 0.45 ? [KEYS.dawn, KEYS.noon, p / 0.45] : [KEYS.noon, KEYS.gold, (p - 0.45) / 0.55];
  const e = t * t * (3 - 2 * t);
  const w = [0, 1, 2, 3].map((i) => (a.wash[i] as number) + ((b.wash[i] as number) - (a.wash[i] as number)) * e);
  return {
    ground: toHex(mix(hex(a.ground), hex(b.ground), e)),
    paper: toHex(mix(hex(a.paper), hex(b.paper), e)),
    oat: toHex(mix(hex(a.oat), hex(b.oat), e)),
    wash: `rgba(${Math.round(w[0])},${Math.round(w[1])},${Math.round(w[2])},${w[3].toFixed(3)})`,
    sleeping: false,
  };
}

export const LIGHT_KEYS = KEYS;
