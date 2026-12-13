'use client';

import { Magnetic } from '@cch/design';
import { countdown } from '@/lib/cafeClock';
import { useCafe } from './CafeClock';

/**
 * Every primary Order button. The link never changes: it always opens the
 * Toast ordering URL from site_settings, and the label always invites an
 * order, because Toast takes scheduled orders while the store is closed
 * ("Only accepting scheduled orders", read off the live order page
 * 2026-12-12). While closed, a quiet line beside the button says when the
 * cafe reopens, with a live countdown.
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
  /** Header-size: no reopening line beside it. */
  compact?: boolean;
}) {
  const { moment } = useCafe();
  const sleeping = moment && !moment.isOpen && moment.nextOpen ? moment : null;
  const onDark = className.includes('btn-light');

  const link = (
    <a href={href} className={className} data-cursor="Order" data-order-cta>
      <span data-magnetic-label>{label}</span>
    </a>
  );
  const button = magnetic ? <Magnetic>{link}</Magnetic> : link;

  if (!sleeping || compact) return button;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
      {button}
      <span className={`text-[0.95rem] tabular-nums ${onDark ? 'text-paper/75' : 'text-ink-soft'}`} data-reopen>
        Back at {sleeping.nextOpenLabel} · {countdown(sleeping.nextOpen!, sleeping.now)}
      </span>
    </span>
  );
}
