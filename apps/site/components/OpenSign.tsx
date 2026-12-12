'use client';

import { useEffect, useState } from 'react';
import { getStoreStatus, type StoreHours } from '@cch/shared';
import { hoursInWords } from '@/lib/hours';

/**
 * Live open/closed line, computed in the store's own timezone from the hours
 * the owners set in the admin dashboard (the same row the CCH app reads).
 * Until the browser has the time, it shows the weekly summary instead, so
 * server and client markup always agree.
 */
export function OpenSign({ hours, tone = 'light' }: { hours: StoreHours; tone?: 'light' | 'dark' }) {
  const [status, setStatus] = useState<ReturnType<typeof getStoreStatus> | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getStoreStatus(hours));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [hours]);

  const text = tone === 'dark' ? 'text-paper' : 'text-ink';
  const dot = status
    ? status.isOpen
      ? 'bg-matcha'
      : 'bg-ink-faint'
    : 'bg-line';

  return (
    <p className={`inline-flex items-center gap-3 text-[1.02rem] ${text}`} aria-live="polite">
      <span className="relative inline-flex h-2.5 w-2.5">
        {status?.isOpen && (
          <span className="absolute inset-0 animate-ping rounded-full bg-matcha opacity-50 motion-reduce:hidden" />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
      </span>
      <span>
        {status ? (
          <>
            <span className="font-semibold">{status.isOpen ? 'Open now' : 'Closed now'}</span>
            <span className="opacity-75">
              {' '}
              {status.label.replace(/^(Open|Closed) · /, '').replace(/^closes/, 'until').replace(/^opens/, 'opens')}
            </span>
          </>
        ) : (
          <span>{hoursInWords(hours)}</span>
        )}
      </span>
    </p>
  );
}
