'use client';

import { Magnetic } from '@cch/design';
import { countdown } from '@/lib/cafeClock';
import { useCafe } from './CafeClock';

/**
 * Every primary Order button. The link never changes: it always opens the
 * Toast ordering URL from site_settings. While the cafe is closed the label
 * changes to when it reopens, with a live countdown.
 */
export function OrderButton({
  href,
  label = 'Order ahead',
  className = 'btn-primary',
  magnetic = true,
  compact = false,
}: {
  href: string;
  label?: string;
  className?: string;
  magnetic?: boolean;
  /** Header-size: drop the countdown, keep "Back at 7". */
  compact?: boolean;
}) {
  const { moment } = useCafe();
  const sleeping = moment && !moment.isOpen && moment.nextOpen;

  const inner = (
    <a href={href} className={className} data-cursor="Order" data-order-cta>
      <span data-magnetic-label className="inline-flex items-baseline gap-2">
        {sleeping ? (
          <>
            <span>Back at {moment.nextOpenLabel}</span>
            {!compact && (
              <span className="text-[0.85em] tabular-nums opacity-70" aria-hidden>
                · {countdown(moment.nextOpen!, moment.now)}
              </span>
            )}
          </>
        ) : (
          label
        )}
      </span>
    </a>
  );
  return magnetic ? <Magnetic>{inner}</Magnetic> : inner;
}
