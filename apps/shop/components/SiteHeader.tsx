'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { CCH, Wordmark } from '@cch/design';

/**
 * The store lives on shop.calabasascoffeehouse.com while the cafe site stays
 * at the apex domain, so the nav links back out to it. Those are absolute
 * URLs on purpose: they leave this app. Ordering goes straight to the Toast
 * URL stored in site_settings (CCH.order).
 */
export function SiteHeader() {
  const { itemCount, ready } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cch-cream/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link href="/" className="text-cch-night" data-cursor="Shop">
          <span className="sm:hidden font-display text-[1.6rem] leading-none">CCH</span>
          <span className="hidden sm:inline">
            <Wordmark sub="Shop" />
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-[0.98rem] sm:gap-2">
          {/* The two product lines lead the nav: they are what people came for. */}
          <Link href="/merch" className="inline-flex min-h-11 items-center px-2.5 text-ink hover:text-cch-blue sm:px-3">
            Merch
          </Link>
          <Link
            href="/good-things-brewing"
            className="inline-flex min-h-11 items-center px-2.5 text-ink hover:text-cch-blue sm:px-3"
          >
            <span className="sm:hidden">Coffee</span>
            <span className="hidden sm:inline">Coffee &amp; Matcha</span>
          </Link>
          <a
            href={CCH.order}
            className="hidden min-h-11 items-center px-3 text-ink-soft hover:text-cch-blue lg:inline-flex"
            data-cursor="Order"
          >
            Order coffee
          </a>
          <Link
            href="/track"
            className="hidden min-h-11 items-center px-3 text-ink-soft hover:text-cch-blue md:inline-flex"
          >
            Track order
          </Link>
          <Link
            href="/cart"
            className="ml-1 inline-flex min-h-11 items-center gap-2 bg-cch-night px-4 py-2 font-semibold text-paper hover:bg-cch-blue"
            aria-label={`Cart${ready && itemCount ? `, ${itemCount} item${itemCount === 1 ? '' : 's'}` : ', empty'}`}
            data-cursor="Bag"
          >
            Cart
            {/* Rendered only after localStorage is read, so SSR and client agree. */}
            {ready && itemCount > 0 && (
              <span className="min-w-5 border-l border-paper/30 pl-2 text-sm tabular-nums">
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
