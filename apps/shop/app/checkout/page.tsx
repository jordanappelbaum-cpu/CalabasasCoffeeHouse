'use client';

/**
 * Guest checkout, two steps:
 *
 *   1. Details: address, shipping method, discount code. Totals are quoted by
 *      the server on every meaningful change.
 *   2. Payment: Stripe Payment Element against a PaymentIntent whose amount
 *      was computed server-side from the database, not from anything here.
 *
 * Nothing on this page determines what the customer is charged. The amount is
 * recomputed inside shop_create_payment_intent immediately before the intent
 * is created.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { formatPrice } from '@cch/shared';
import type { Quote, ShippingAddress, ShippingTier } from '@cch/shared';
import { useCart } from '@/lib/cart';
import { getQuote, createPaymentIntent, ApiError } from '@/lib/api';
import { PaymentStep } from '@/components/PaymentStep';
import { AddressForm, EMPTY_ADDRESS, isAddressComplete } from '@/components/AddressForm';
import { Magnetic } from '@cch/design';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const { items, subtotalCents, ready } = useCart();

  const [address, setAddress] = useState<ShippingAddress>(EMPTY_ADDRESS);
  const [discountInput, setDiscountInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<string | null>(null);
  // Tracked as a tier, not a rate id. Shippo issues new rate ids on every
  // quote, so an id-based selection silently reverts to the cheapest option
  // the moment anything triggers a refresh.
  const [tier, setTier] = useState<ShippingTier | null>(null);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [intent, setIntent] = useState<{
    clientSecret: string;
    orderNumber: number;
    guestToken: string;
    /** The server's figure, not the quote's; see startPayment. */
    totalCents: number;
  } | null>(null);
  const [starting, setStarting] = useState(false);

  const cartLines = items.map((i) => ({ variantId: i.variantId, qty: i.qty }));
  const addressReady = isAddressComplete(address);

  // Guards against an older, slower quote landing after a newer one.
  const requestSeq = useRef(0);

  const refreshQuote = useCallback(async () => {
    if (items.length === 0) return;
    const seq = ++requestSeq.current;
    setQuoting(true);
    setError(null);
    try {
      const q = await getQuote({
        items: cartLines,
        address: addressReady ? address : null,
        discount_code: appliedDiscount,
        tier,
      });
      if (seq !== requestSeq.current) return;
      setQuote(q);
      // Adopt the server's pick when we had no preference, or when the tier we
      // wanted is not offered to this address.
      if (q.selected_rate && q.selected_rate.tier !== tier) setTier(q.selected_rate.tier);
    } catch (e) {
      if (seq !== requestSeq.current) return;
      setError(e instanceof ApiError ? e.message : 'Could not calculate your total');
      setQuote(null);
    } finally {
      if (seq === requestSeq.current) setQuoting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(cartLines), addressReady, address, appliedDiscount, tier]);

  useEffect(() => {
    if (!ready) return;
    // Debounced so typing a ZIP does not fire a Shippo call per keystroke.
    const t = setTimeout(refreshQuote, 400);
    return () => clearTimeout(t);
  }, [ready, refreshQuote]);

  async function startPayment() {
    const chosen = quote?.selected_rate;
    if (!quote || !chosen || !addressReady) return;
    setStarting(true);
    setError(null);
    try {
      const res = await createPaymentIntent({
        items: cartLines,
        shipping_address: address,
        // The customer's latest choice wins. `quote` may still describe the
        // previous tier if they hit Continue during the refresh that follows
        // changing it; the server re-prices from this tier regardless.
        tier: tier ?? chosen.tier,
        discount_code: appliedDiscount,
      });
      setIntent({
        clientSecret: res.client_secret,
        orderNumber: res.order_number,
        guestToken: res.guest_token,
        // Show what the PaymentIntent was actually created for, so the Pay
        // button can never display a figure the customer is not charged.
        totalCents: res.total_cents,
      });
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Could not start payment');
    } finally {
      setStarting(false);
    }
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8" role="status" aria-label="Loading checkout">
        <div className="skeleton h-14 w-56" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_24rem]">
          <div className="space-y-4">
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-2/3" />
          </div>
          <div className="skeleton h-72 w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0 && !intent) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tracking-[-0.02em] text-cch-blue">Your cart is empty</h1>
        <Link href="/" className="btn-primary mt-8">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tracking-[-0.02em] text-cch-blue">Checkout</h1>
      <p className="mt-4 text-[1.05rem] text-ink-soft">
        No account needed. We&apos;ll email your receipt and tracking.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_24rem]">
        <div>
          {intent ? (
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret: intent.clientSecret,
                appearance: {
                  theme: 'flat',
                  variables: {
                    colorPrimary: '#455766',
                    colorText: '#455766',
                    colorBackground: '#f7f1ea',
                    borderRadius: '0px',
                    fontFamily: '"Helvetica Neue", Arial, sans-serif',
                  },
                },
              }}
            >
              <PaymentStep
                orderNumber={intent.orderNumber}
                guestToken={intent.guestToken}
                totalCents={intent.totalCents}
                email={address.email}
                onBack={() => setIntent(null)}
              />
            </Elements>
          ) : (
            <>
              <AddressForm value={address} onChange={setAddress} />

              {/* Shipping method */}
              <section className="mt-12">
                <h2 className="font-display text-[1.8rem] leading-none text-cch-blue">Shipping</h2>

                {!addressReady ? (
                  <p className="mt-4 text-ink-soft">
                    Enter your address above to see shipping options.
                  </p>
                ) : quoting && !quote?.rates.length ? (
                  <div className="mt-4 space-y-2" role="status" aria-label="Finding shipping rates">
                    <div className="skeleton h-16 w-full" />
                    <div className="skeleton h-16 w-full" />
                  </div>
                ) : quote?.rates.length ? (
                  <ul className="mt-4 space-y-2">
                    {quote.rates.map((rate) => (
                      <li key={rate.tier}>
                        <label
                          className={`flex cursor-pointer items-center gap-3 border bg-paper p-4 transition-colors ${
                            tier === rate.tier
                              ? 'border-cch-blue outline outline-1 outline-cch-blue'
                              : 'border-line hover:border-cch-blue/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="rate"
                            value={rate.tier}
                            checked={tier === rate.tier}
                            onChange={() => setTier(rate.tier)}
                            className="accent-cch-blue"
                          />
                          <span className="flex-1">
                            <span className="font-semibold text-ink">{rate.label}</span>
                            <span className="block text-[0.95rem] text-ink-soft">
                              {rate.eta}
                              <span className="text-ink-faint"> · {rate.provider}</span>
                            </span>
                          </span>
                          <span className="tabular-nums text-ink">
                            {quote.free_shipping_applied ? (
                              <span className="font-semibold text-cch-blue">Free</span>
                            ) : (
                              formatPrice(rate.amount_cents)
                            )}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-ink-soft">
                    {error ?? 'No shipping options for that address yet.'}
                  </p>
                )}
              </section>

              {error && (
                <p role="alert" className="mt-6 border border-red-700/50 bg-paper p-4 text-ink">
                  {error}
                </p>
              )}

              <Magnetic className="mt-10 w-full">
                <button
                  type="button"
                  onClick={startPayment}
                  disabled={!quote?.selected_rate || !addressReady || starting}
                  className="btn-primary w-full"
                  data-cursor="Pay"
                >
                  <span data-magnetic-label>{starting ? 'Starting…' : 'Continue to payment'}</span>
                </button>
              </Magnetic>
            </>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-paper p-6">
            <h2 className="font-display text-[1.5rem] leading-none text-cch-blue">Order summary</h2>

            <ul className="mt-5 space-y-3 text-[0.98rem]">
              {items.map((i) => (
                <li key={i.variantId} className="flex justify-between gap-3">
                  <span className="text-ink-soft">
                    {i.title}
                    {i.variantTitle !== 'OS' && ` · ${i.variantTitle}`}
                    <span className="text-ink-faint"> × {i.qty}</span>
                  </span>
                  <span className="tabular-nums text-ink">
                    {formatPrice(i.unitPriceCents * i.qty)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Discount */}
            {!intent && (
              <div className="mt-5 border-t border-line pt-4">
                <label htmlFor="discount" className="label">
                  Discount code
                </label>
                <div className="flex gap-2">
                  <input
                    id="discount"
                    value={discountInput}
                    onChange={(e) => setDiscountInput(e.target.value)}
                    className="field"
                    placeholder="Enter code"
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    onClick={() => setAppliedDiscount(discountInput.trim() || null)}
                    className="btn-secondary min-h-0 shrink-0 px-4 py-2.5"
                  >
                    Apply
                  </button>
                </div>
                {quote?.discount_error && (
                  <p className="mt-2 text-[0.95rem] text-red-700">{quote.discount_error}</p>
                )}
                {quote?.discount_code && (
                  <p className="mt-2 text-[0.95rem] text-cch-blue">
                    {quote.discount_code} applied
                  </p>
                )}
              </div>
            )}

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[0.98rem]">
              <div className="flex justify-between">
                <dt className="text-ink-soft">Subtotal</dt>
                <dd className="tabular-nums">
                  {formatPrice(quote?.subtotal_cents ?? subtotalCents)}
                </dd>
              </div>
              {!!quote?.discount_cents && (
                <div className="flex justify-between text-cch-blue">
                  <dt>Discount</dt>
                  <dd className="tabular-nums">−{formatPrice(quote.discount_cents)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-soft">Shipping</dt>
                <dd className="tabular-nums">
                  {!addressReady
                    ? 'Add address'
                    : quote?.free_shipping_applied
                      ? 'Free'
                      : formatPrice(quote?.shipping_cents ?? 0)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Tax</dt>
                <dd className="tabular-nums">
                  {addressReady ? formatPrice(quote?.tax_cents ?? 0) : 'Add address'}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-3 font-display text-[1.45rem]">
                <dt>Total</dt>
                <dd className="tabular-nums">
                  {formatPrice(quote?.total_cents ?? subtotalCents)}
                </dd>
              </div>
            </dl>

            {quoting && <p className="mt-3 text-sm text-ink-faint" role="status">Updating…</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
