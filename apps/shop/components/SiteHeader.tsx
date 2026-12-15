'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { CCH, Monogram, Wordmark } from '@cch/design';

/**
 * The store lives on shop.calabasascoffeehouse.com while the cafe site stays
 * at the apex domain, so the nav links back out to it. Those are absolute
 * URLs on purpose: they leave this app. Ordering goes straight to the Toast
 * URL stored in site_settings (CCH.order).
 */
export function SiteHeader() {
  const { itemCount, ready } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cch-offwhite">
      <div className="mx-auto flex h-[4.3rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-4 text-cch-blue" data-cursor="Shop" aria-label="Calabasas Coffee House shop, home">
          <Monogram title={null} className="h-[1.2rem] w-auto sm:hidden" />
          <Wordmark title={null} className="hidden h-[2.55rem] w-auto sm:block" />
          <span className="kicker hidden border-l border-line pl-4 text-cch-blue sm:inline">Shop</span>
        </Link>

        <nav className="flex items-center gap-0.5 sm:gap-2">
          {/* The two product lines lead the nav: they are what people came for. */}
          <Link href="/merch" className="nav-link inline-flex min-h-11 items-center px-2 text-cch-blue underline-offset-[6px] hover:underline sm:px-3">
            Merch
          </Link>
          <Link
            href="/good-things-brewing"
            className="nav-link inline-flex min-h-11 items-center px-2 text-cch-blue underline-offset-[6px] hover:underline sm:px-3"
          >
            <span className="sm:hidden">Coffee</span>
            <span className="hidden sm:inline">Coffee &amp; Matcha</span>
          </Link>
          <a
            href={CCH.order}
            className="nav-link hidden min-h-11 items-center px-3 text-cch-blue underline-offset-[6px] hover:underline lg:inline-flex"
            data-cursor="Order"
          >
            Order coffee
          </a>
          <Link
            href="/track"
            className="nav-link hidden min-h-11 items-center px-3 text-cch-blue underline-offset-[6px] hover:underline md:inline-flex"
          >
            Track order
          </Link>
          <Link
            href="/cart"
            className="nav-link ml-1 inline-flex min-h-11 items-center gap-2 bg-cch-blue py-2 pl-[calc(1rem+0.2em)] pr-4 text-paper hover:bg-cch-blue-deep"
            aria-label={`Cart${ready && itemCount ? `, ${itemCount} item${itemCount === 1 ? '' : 's'}` : ', empty'}`}
            data-cursor="Bag"
          >
            Cart
            {/* Rendered only after localStorage is read, so SSR and client agree. */}
            {ready && itemCount > 0 && (
              <span className="min-w-5 border-l border-paper/30 pl-2 tabular-nums">
                {itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
