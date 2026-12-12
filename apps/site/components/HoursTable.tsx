'use client';

import { useEffect, useState } from 'react';
import { formatClock, type StoreHours } from '@cch/shared';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** The week, Monday first, with today marked once the browser knows the day in Calabasas. */
export function HoursTable({ hours }: { hours: StoreHours }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    const wd = new Intl.DateTimeFormat('en-US', { timeZone: hours.timezone || 'America/Los_Angeles', weekday: 'long' }).format(new Date());
    setToday(DAYS.indexOf(wd));
  }, [hours.timezone]);

  return (
    <table className="w-full table-fixed border-t border-cch-night/80 text-[1rem] sm:text-[1.08rem]">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((dow) => {
          const d = hours.weekly.find((x) => x.dow === dow);
          const isToday = dow === today;
          return (
            <tr key={dow} className={`border-b border-line ${isToday ? 'bg-oat/70' : ''}`}>
              <th scope="row" className={`py-3.5 pl-3 text-left font-normal ${isToday ? 'font-semibold text-cch-night' : 'text-ink'}`}>
                {DAYS[dow]}
                {isToday && <span className="ml-2 text-sm text-cch-blue">today</span>}
              </th>
              <td className="py-3.5 pr-3 text-right tabular-nums text-ink-soft">
                {!d || d.closed ? 'Closed' : `${formatClock(d.open)} to ${formatClock(d.close)}`}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
