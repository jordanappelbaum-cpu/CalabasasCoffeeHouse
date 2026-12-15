'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@cch/shared';
import { useCart } from '@/lib/cart';
import { getQuote, ApiError } from '@/lib/api';
import { Magnetic } from '@cch/design';

export default function CartPage() {
  const { items, setQty, remove, subtotalCents, ready } = useCart();

  // Free-shipping progress comes from the server so the threshold lives in one
  // place (shop_settings) rather than being duplicated in the UI.
  const [threshold, setThreshold] = useState<number | null>(null);
  const [issue, setIssue] = useState<string | null>(null);

  useEffect(() => {
    if (!ready || items.length === 0) return;
    let cancelled = false;

    // No address yet, so this returns cart totals and the threshold only;
    // it does not attempt shipping rates.
    getQuote({ items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) })
      .then((q) => {
        if (cancelled) return;
        setThreshold(q.free_shipping_enabled ? q.free_shipping_threshold_cents : null);
        setIssue(null);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        // Surfaces "only 2 left" or "no longer available" before checkout,
        // rather than letting someone hit a wall at the payment step.
        if (e instanceof ApiError) setIssue(e.message);
      });

    return () => {
      cancelled = true;
    };
  }, [items, ready]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8" role="status" aria-label="Loading your cart">
        <div className="skeleton h-14 w-64" />
        <div className="mt-10 space-y-6">
          <div className="flex gap-5"><div className="skeleton h-32 w-26 shrink-0" /><div className="skeleton h-32 flex-1" /></div>
          <div className="flex gap-5"><div className="skeleton h-32 w-26 shrink-0" /><div className="skeleton h-32 flex-1" /></div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tracking-[-0.02em] text-cch-blue">Your cart is empty</h1>
        <p className="mt-4 text-[1.1rem] text-ink-soft">Nothing in here yet.</p>
        <Link href="/" className="btn-primary mt-8">
          Browse the shop
        </Link>
      </div>
    );
  }

  const remaining = threshold !== null ? Math.max(0, threshold - subtotalCents) : null;

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tracking-[-0.02em] text-cch-blue">Your cart</h1>

      {issue && (
        <p role="alert" className="mt-6 border border-cch-blue/40 bg-paper p-4 text-ink">
          {issue}
        </p>
      )}

      {remaining !== null && (
        <div className="mt-8 border border-line bg-paper p-5">
          {remaining > 0 ? (
            <>
              <p className="text-ink">
                You&apos;re {formatPrice(remaining)} away from free shipping.
              </p>
              <div
                className="mt-3 h-1 overflow-hidden bg-cch-tint"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={threshold!}
                aria-valuenow={subtotalCents}
              >
                <div
                  className="h-full bg-cch-blue transition-all"
                  style={{ width: `${Math.min(100, (subtotalCents / threshold!) * 100)}%` }}
                />
              </div>
            </>
          ) : (
            <p className="font-semibold text-cch-blue">You&apos;ve got free shipping</p>
          )}
        </div>
      )}

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.variantId} className="flex gap-5 py-6">
            <Link
              href={`/products/${item.slug}`}
              className="relative h-32 w-26 shrink-0 overflow-hidden bg-cch-tint"
              data-cursor="View"
            >
              {item.imageUrl && (
                <Image src={item.imageUrl} alt="" fill sizes="104px" className="object-cover" />
              )}
            </Link>

            <div className="flex flex-1 flex-col justify-between">
              <div className="flex justify-between gap-4">
                <div>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-[1.3rem] leading-tight text-ink hover:text-cch-blue"
                  >
                    {item.title}
                  </Link>
                  {item.variantTitle !== 'OS' && (
                    <p className="mt-1 text-ink-soft">{item.variantTitle}</p>
                  )}
                </div>
                <p className="text-[1.05rem] tabular-nums text-ink">
                  {formatPrice(item.unitPriceCents * item.qty)}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="inline-flex items-center border border-line bg-paper">
                  <button
                    type="button"
                    onClick={() => setQty(item.variantId, item.qty - 1)}
                    className="min-h-10 px-3.5 text-ink-soft hover:text-cch-blue"
                    aria-label={`Decrease quantity of ${item.title}`}
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center tabular-nums" aria-live="polite">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(item.variantId, item.qty + 1)}
                    className="min-h-10 px-3.5 text-ink-soft hover:text-cch-blue"
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => remove(item.variantId)}
                  className="text-[0.95rem] text-ink-soft underline underline-offset-4 hover:text-cch-blue"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 ml-auto max-w-md">
        <div className="flex items-baseline justify-between font-display text-[1.7rem]">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(subtotalCents)}</span>
        </div>
        <p className="mt-2 text-ink-soft">
          Shipping and tax calculated at checkout.
        </p>

        <Magnetic className="mt-6 w-full">
          <Link href="/checkout" className="btn-primary w-full" data-cursor="Pay">
            <span data-magnetic-label>Checkout</span>
          </Link>
        </Magnetic>
        <Link href="/" className="mt-4 block text-center text-ink-soft hover:text-cch-blue">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
