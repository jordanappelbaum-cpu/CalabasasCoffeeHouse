'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  getStoreStatus,
  summarizeWeek,
  formatClock,
  DEFAULT_STORE_HOURS,
} from '@cch/shared';
import type { StoreHours, DayHours, HoursOverride } from '@cch/shared';
import { supabase } from '@/lib/supabase';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// Monday first — matches how people think about a week.
const ORDER = [1, 2, 3, 4, 5, 6, 0];

/**
 * Store hours editor.
 *
 * Writes site_settings.store_hours, which the app reads to decide whether to
 * say Open or Closed. The live preview at the top uses the exact same code the
 * app runs, so what you see here is what customers see.
 */
export default function HoursPage() {
  const [rowId, setRowId] = useState<string | null>(null);
  const [hours, setHours] = useState<StoreHours>(DEFAULT_STORE_HOURS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Re-render the preview each minute so "Open" flips at the right moment.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    supabase()
      .from('site_settings')
      .select('id, store_hours')
      .limit(1)
      .single()
      .then(({ data, error: e }) => {
        if (e || !data) {
          setError('Could not load store hours');
        } else {
          setRowId(data.id);
          const raw = data.store_hours as StoreHours;
          setHours({
            timezone: raw?.timezone || 'America/Los_Angeles',
            weekly: [0, 1, 2, 3, 4, 5, 6].map(
              (dow) => raw?.weekly?.find((d) => d.dow === dow) ?? { dow, open: '07:00', close: '16:00' }
            ),
            overrides: raw?.overrides ?? [],
          });
        }
        setLoading(false);
      });
    const t = setInterval(() => setTick((n) => n + 1), 60_000);
    return () => clearInterval(t);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const status = useMemo(() => getStoreStatus(hours), [hours, tick]);

  function setDay(dow: number, patch: Partial<DayHours>) {
    setHours((h) => ({
      ...h,
      weekly: h.weekly.map((d) => (d.dow === dow ? { ...d, ...patch } : d)),
    }));
  }

  function applyToAll(source: DayHours) {
    setHours((h) => ({
      ...h,
      weekly: h.weekly.map((d) => ({ ...d, open: source.open, close: source.close, closed: source.closed })),
    }));
  }

  function addOverride() {
    const today = new Date().toISOString().slice(0, 10);
    setHours((h) => ({
      ...h,
      overrides: [...(h.overrides ?? []), { date: today, closed: true, label: '' }],
    }));
  }

  function setOverride(i: number, patch: Partial<HoursOverride>) {
    setHours((h) => ({
      ...h,
      overrides: (h.overrides ?? []).map((o, idx) => (idx === i ? { ...o, ...patch } : o)),
    }));
  }

  function removeOverride(i: number) {
    setHours((h) => ({ ...h, overrides: (h.overrides ?? []).filter((_, idx) => idx !== i) }));
  }

  /** One-tap: close for the rest of today, without touching the weekly schedule. */
  function closeToday() {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: hours.timezone });
    const existing = (hours.overrides ?? []).findIndex((o) => o.date === today);
    const patch: HoursOverride = { date: today, closed: true, label: 'Closed today' };
    setHours((h) => ({
      ...h,
      overrides:
        existing >= 0
          ? (h.overrides ?? []).map((o, i) => (i === existing ? patch : o))
          : [...(h.overrides ?? []), patch],
    }));
  }

  async function save() {
    if (!rowId) return;
    for (const d of hours.weekly) {
      if (!d.closed && d.open >= d.close) {
        setError(`${DAYS[d.dow]}: closing time must be after opening time`);
        return;
      }
    }
    setSaving(true);
    setError(null);
    try {
      // Drop overrides that have already passed so the list does not grow forever.
      const today = new Date().toLocaleDateString('en-CA', { timeZone: hours.timezone });
      const cleaned: StoreHours = {
        ...hours,
        overrides: (hours.overrides ?? []).filter((o) => o.date >= today && o.date),
      };
      const { error: e } = await supabase()
        .from('site_settings')
        .update({ store_hours: cleaned, updated_at: new Date().toISOString() })
        .eq('id', rowId);
      if (e) throw e;
      setHours(cleaned);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-slate-500">Loading…</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Store hours</h1>
        <p className="mt-1 text-sm text-slate-500">
          Controls the Open / Closed badge in the app. Times are in{' '}
          <span className="font-medium">{hours.timezone.replace('_', ' ')}</span>, regardless of
          where the customer is.
        </p>
      </div>

      {/* Live preview — same code path as the app */}
      <div className={`rounded-xl border p-4 ${status.isOpen ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              What the app shows right now
            </p>
            <p className={`mt-1 text-lg font-semibold ${status.isOpen ? 'text-emerald-800' : 'text-slate-800'}`}>
              {status.label}
            </p>
            <p className="text-sm text-slate-500">
              {status.note ? `${status.note} · ` : ''}Today: {status.todayHours}
            </p>
          </div>
          <button onClick={closeToday} className="btn-danger">
            Close for the rest of today
          </button>
        </div>
      </div>

      {/* Weekly schedule */}
      <section className="card">
        <div className="border-b border-slate-200 px-5 py-3">
          <h2 className="font-medium">Weekly schedule</h2>
          <p className="mt-0.5 text-xs text-slate-500">{summarizeWeek(hours)}</p>
        </div>
        <table className="w-full">
          <tbody className="divide-y divide-slate-100">
            {ORDER.map((dow) => {
              const d = hours.weekly.find((x) => x.dow === dow)!;
              return (
                <tr key={dow} className={d.closed ? 'bg-slate-50' : ''}>
                  <td className="td w-32 font-medium">{DAYS[dow]}</td>
                  <td className="td w-28">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!d.closed}
                        onChange={(e) => setDay(dow, { closed: !e.target.checked })}
                        className="h-4 w-4 accent-cch-blue"
                      />
                      {d.closed ? 'Closed' : 'Open'}
                    </label>
                  </td>
                  <td className="td">
                    {d.closed ? (
                      <span className="text-sm text-slate-400">Closed all day</span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <input
                          type="time"
                          value={d.open}
                          onChange={(e) => setDay(dow, { open: e.target.value })}
                          className="field w-32"
                          aria-label={`${DAYS[dow]} opening time`}
                        />
                        <span className="text-slate-400">to</span>
                        <input
                          type="time"
                          value={d.close}
                          onChange={(e) => setDay(dow, { close: e.target.value })}
                          className="field w-32"
                          aria-label={`${DAYS[dow]} closing time`}
                        />
                        <span className="text-slate-500">
                          {formatClock(d.open)} – {formatClock(d.close)}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="td text-right">
                    <button
                      onClick={() => applyToAll(d)}
                      className="text-xs text-cch-blue underline"
                      title="Copy this day's hours to every day"
                    >
                      Apply to all
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Dated overrides */}
      <section className="card">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <div>
            <h2 className="font-medium">Holidays &amp; special days</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              A date here overrides the weekly schedule for that day only. Past dates are
              removed automatically when you save.
            </p>
          </div>
          <button onClick={addOverride} className="btn-secondary">
            Add date
          </button>
        </div>

        {(hours.overrides ?? []).length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-500">No special days set.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {(hours.overrides ?? []).map((o, i) => (
              <li key={i} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <input
                  type="date"
                  value={o.date}
                  onChange={(e) => setOverride(i, { date: e.target.value })}
                  className="field w-40"
                  aria-label="Date"
                />
                <input
                  value={o.label ?? ''}
                  onChange={(e) => setOverride(i, { label: e.target.value })}
                  placeholder="Label, e.g. Thanksgiving"
                  className="field w-48"
                  aria-label="Label"
                />
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={o.closed !== false && !o.open}
                    onChange={(e) =>
                      setOverride(
                        i,
                        e.target.checked
                          ? { closed: true, open: undefined, close: undefined }
                          : { closed: false, open: '07:00', close: '12:00' }
                      )
                    }
                    className="h-4 w-4 accent-cch-blue"
                  />
                  Closed all day
                </label>
                {!(o.closed !== false && !o.open) && (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={o.open ?? '07:00'}
                      onChange={(e) => setOverride(i, { open: e.target.value, closed: false })}
                      className="field w-32"
                      aria-label="Special opening time"
                    />
                    <span className="text-slate-400">to</span>
                    <input
                      type="time"
                      value={o.close ?? '12:00'}
                      onChange={(e) => setOverride(i, { close: e.target.value, closed: false })}
                      className="field w-32"
                      aria-label="Special closing time"
                    />
                  </div>
                )}
                <button
                  onClick={() => removeOverride(i)}
                  className="ml-auto text-red-600 underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-3">
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? 'Saving…' : 'Save hours'}
        </button>
        {saved && <span className="text-sm text-emerald-600">Saved — live in the app now</span>}
      </div>
    </div>
  );
}
