import type { Metadata } from 'next';
import { getCatalog } from '@/lib/api';
import { formatPrice } from '@cch/shared';

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: 'How Calabasas Coffee House ships orders and handles returns.',
};

// Keeps the shipping promise in step with the actual setting, so this page
// cannot go on advertising a rule that has been switched off.
export const revalidate = 60;

export default async function ShippingReturnsPage() {
  const { settings } = await getCatalog();
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <h1 className="font-display text-[clamp(2.4rem,5.5vw,3.8rem)] leading-none tracking-[-0.02em] text-cch-night">Shipping &amp; returns</h1>

      <div className="mt-8 space-y-8 text-[1.08rem] leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-[1.35rem] leading-none text-ink">Shipping</h2>
          <p className="mt-2">
            Everything ships from our shop at 23500 Park Sorrento in Calabasas, California.
            {settings?.free_shipping_enabled
              ? ` Orders over ${formatPrice(settings.free_shipping_threshold_cents)} ship free. Below that, you'll see`
              : " You'll see"}{' '}
            live carrier rates at checkout and can pick the speed you want &mdash;
            Economy, Standard or Expedited.
          </p>
          <p className="mt-2">
            We pack orders by hand, usually within one to two business days. You&apos;ll get
            an email with tracking the moment your label is created.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[1.35rem] leading-none text-ink">Returns</h2>
          <p className="mt-2">
            If something isn&apos;t right, email{' '}
            <a href="mailto:info@calabasascoffeehouse.com" className="underline hover:text-cch-blue">
              info@calabasascoffeehouse.com
            </a>{' '}
            within 30 days and we&apos;ll make it right. Unworn items in original condition
            can be returned for a refund.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[1.35rem] leading-none text-ink">Where we ship</h2>
          <p className="mt-2">United States only for now.</p>
        </section>
      </div>
    </div>
  );
}
