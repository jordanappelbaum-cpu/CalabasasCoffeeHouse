'use client';

import { hoursInWords } from '@/lib/hours';
import type { StoreHours } from '@cch/shared';
import { useCafe } from './CafeClock';

/**
 * Live open/closed line, from the shared cafe clock (site_settings hours, in
 * the store's own timezone, or the ?t= QA override). Until the browser has the
 * time it shows the weekly hours, so server and client markup agree.
 */
export function OpenSign({ hours, tone = 'light' }: { hours: StoreHours; tone?: 'light' | 'dark' }) {
  const { moment } = useCafe();
  const text = tone === 'dark' ? 'text-paper' : 'text-ink';
  const on = tone === 'dark' ? 'bg-cch-sand' : 'bg-cch-blue';
  const dot = moment ? (moment.isOpen ? on : tone === 'dark' ? 'bg-paper/50' : 'bg-ink-faint') : 'bg-line';

  return (
    <p className={`inline-flex items-center gap-3 text-[1.02rem] ${text}`} aria-live="polite">
      <span className="relative inline-flex h-2.5 w-2.5">
        {moment?.isOpen && (
          <span className={`absolute inset-0 animate-ping rounded-full ${on} opacity-40 motion-reduce:hidden`} />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
      </span>
      <span>
        {moment ? (
          <>
            <span className="font-semibold">{moment.isOpen ? 'Open now' : 'Closed now'}</span>
            <span className="opacity-75">
              {' '}
              {moment.statusLabel.replace(/^(Open|Closed) · /, '').replace(/^closes/, 'until')}
            </span>
          </>
        ) : (
          <span>{hoursInWords(hours)}</span>
        )}
      </span>
    </p>
  );
}
