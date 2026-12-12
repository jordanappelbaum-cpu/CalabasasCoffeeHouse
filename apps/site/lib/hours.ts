import type { StoreHours } from '@cch/shared';

/** Weekly hours in words: "Every day, 7:00 AM to 4:00 PM", else one line per day. */
export function hoursInWords(hours: StoreHours): string {
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  };
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const w = hours.weekly;
  const first = w[0];
  if (w.length === 7 && w.every((d) => !d.closed && d.open === first.open && d.close === first.close)) {
    return `Every day, ${fmt(first.open)} to ${fmt(first.close)}`;
  }
  return [1, 2, 3, 4, 5, 6, 0]
    .map((dow) => {
      const d = w.find((x) => x.dow === dow);
      return `${days[dow]} ${!d || d.closed ? 'closed' : `${fmt(d.open)} to ${fmt(d.close)}`}`;
    })
    .join(', ');
}

