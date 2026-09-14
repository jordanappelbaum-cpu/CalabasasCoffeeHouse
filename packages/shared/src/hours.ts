/**
 * Store open/closed status, driven by site_settings.store_hours.
 *
 * IDENTICAL to CCHMobileClean/src/utils/storeStatus.ts — the app cannot import
 * this package, so the file is duplicated. Keep the two in sync: the dashboard
 * preview must show exactly what a customer sees in the app.
 *
 * Status is computed in the store's own timezone, from the hours the admin
 * sets, with per-day closures and dated overrides for holidays.
 */

export interface DayHours {
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  /** "07:00" */
  open: string;
  /** "16:00" */
  close: string;
  /** Closed all day. Takes precedence over open/close. */
  closed?: boolean;
}

export interface HoursOverride {
  /** "2026-12-25" */
  date: string;
  closed?: boolean;
  open?: string;
  close?: string;
  /** Shown to customers, e.g. "Christmas Day". */
  label?: string;
}

export interface StoreHours {
  timezone: string;
  weekly: DayHours[];
  overrides?: HoursOverride[];
}

export interface StoreStatus {
  isOpen: boolean;
  /** Short line for the home screen: "Open · closes 4:00 PM". */
  label: string;
  /** Today's hours as text: "7:00 AM – 4:00 PM" or "Closed today". */
  todayHours: string;
  /** Present when a dated override applies, e.g. "Christmas Day". */
  note?: string;
}

/** What ships when the database has not been reached yet. Mirrors the seed. */
export const DEFAULT_STORE_HOURS: StoreHours = {
  timezone: 'America/Los_Angeles',
  weekly: [0, 1, 2, 3, 4, 5, 6].map((dow) => ({ dow, open: '07:00', close: '16:00' })),
  overrides: [],
};

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** "16:00" -> "4:00 PM" */
export function formatClock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  if (!Number.isFinite(h)) return hhmm;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m ?? 0).padStart(2, '0')} ${suffix}`;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/**
 * The current wall-clock in the store's timezone. Uses Intl so no library is
 * needed; falls back to device time if the runtime lacks timezone data.
 */
function nowInZone(now: Date, timezone: string): { dow: number; minutes: number; ymd: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
    const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const hour = Number(get('hour')) % 24; // some engines emit "24" at midnight
    return {
      dow: dow >= 0 ? dow : now.getDay(),
      minutes: hour * 60 + Number(get('minute')),
      ymd: `${get('year')}-${get('month')}-${get('day')}`,
    };
  } catch {
    const p = (n: number) => String(n).padStart(2, '0');
    return {
      dow: now.getDay(),
      minutes: now.getHours() * 60 + now.getMinutes(),
      ymd: `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`,
    };
  }
}

/** Resolve the effective hours for a given day, applying any dated override. */
function hoursFor(
  hours: StoreHours,
  dow: number,
  ymd: string
): { closed: boolean; open: string; close: string; note?: string } {
  const override = hours.overrides?.find((o) => o.date === ymd);
  const base = hours.weekly.find((d) => d.dow === dow);

  if (override) {
    return {
      closed: override.closed === true || (!override.open && !override.close && !base),
      open: override.open ?? base?.open ?? '07:00',
      close: override.close ?? base?.close ?? '16:00',
      note: override.label,
    };
  }
  if (!base) return { closed: true, open: '07:00', close: '16:00' };
  return { closed: base.closed === true, open: base.open, close: base.close };
}

/** Date string for `now` shifted by N days, in the store's zone. */
function ymdPlus(now: Date, timezone: string, days: number): string {
  return nowInZone(new Date(now.getTime() + days * 86_400_000), timezone).ymd;
}

export function getStoreStatus(
  hours: StoreHours | null | undefined = DEFAULT_STORE_HOURS,
  now: Date = new Date()
): StoreStatus {
  const h = hours && Array.isArray(hours.weekly) && hours.weekly.length ? hours : DEFAULT_STORE_HOURS;
  const tz = h.timezone || 'America/Los_Angeles';
  const { dow, minutes, ymd } = nowInZone(now, tz);
  const today = hoursFor(h, dow, ymd);

  const todayHours = today.closed
    ? 'Closed today'
    : `${formatClock(today.open)} – ${formatClock(today.close)}`;

  // Open right now?
  if (!today.closed && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return {
      isOpen: true,
      label: `Open · closes ${formatClock(today.close)}`,
      todayHours,
      note: today.note,
    };
  }

  // Not yet open today?
  if (!today.closed && minutes < toMinutes(today.open)) {
    return {
      isOpen: false,
      label: `Closed · opens ${formatClock(today.open)}`,
      todayHours,
      note: today.note,
    };
  }

  // Closed for the rest of today — find the next day that opens.
  for (let offset = 1; offset <= 7; offset++) {
    const nextDow = (dow + offset) % 7;
    const nextYmd = ymdPlus(now, tz, offset);
    const next = hoursFor(h, nextDow, nextYmd);
    if (!next.closed) {
      const when = offset === 1 ? 'tomorrow' : DAY_NAMES[nextDow];
      return {
        isOpen: false,
        label: `Closed · opens ${when} ${formatClock(next.open)}`,
        todayHours,
        note: today.note,
      };
    }
  }

  return { isOpen: false, label: 'Closed', todayHours, note: today.note };
}

/**
 * Compact weekly summary for a hours list, grouping identical consecutive
 * days: "Mon–Fri 7:00 AM – 4:00 PM · Sat–Sun 8:00 AM – 2:00 PM".
 */
export function summarizeWeek(hours: StoreHours | null | undefined): string {
  const h = hours && Array.isArray(hours.weekly) && hours.weekly.length ? hours : DEFAULT_STORE_HOURS;
  const short = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const text = (d: DayHours | undefined) =>
    !d || d.closed ? 'Closed' : `${formatClock(d.open)} – ${formatClock(d.close)}`;

  // Start the week on Monday so "Mon–Fri" reads naturally.
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups: Array<{ from: number; to: number; text: string }> = [];
  for (const dow of order) {
    const t = text(h.weekly.find((d) => d.dow === dow));
    const last = groups[groups.length - 1];
    if (last && last.text === t) last.to = dow;
    else groups.push({ from: dow, to: dow, text: t });
  }
  return groups
    .map((g) => `${g.from === g.to ? short[g.from] : `${short[g.from]}–${short[g.to]}`} ${g.text}`)
    .join(' · ');
}
