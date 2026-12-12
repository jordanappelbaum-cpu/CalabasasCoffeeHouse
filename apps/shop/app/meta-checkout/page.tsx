'use client';

/**
 * Landing page for Instagram and Facebook Shop checkouts.
 *
 * Meta sends the buyer here with the cart in the query string:
 *
 *   /meta-checkout?products=CCH-mug%3A2%2CCCH-tote%3A1
 *
 * Each entry is `<content id>:<qty>`, where the content id is the product's id
 * in the CCH SHOP catalog in Commerce Manager. Those ids are not ours, so they
 * are mapped to product slugs below, then resolved against the live catalog.
 *
 * The cart is replaced rather than appended to, so a refresh or a second tap
 * does not double the order. Prices are never taken from the link: the cart
 * only carries a display price, and checkout recomputes everything server-side
 * as it does for any other order.
 */

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { CartItem } from '@cch/shared';
import { getCatalog, type CatalogProduct } from '@/lib/api';
import { useCart } from '@/lib/cart';

/**
 * Commerce Manager content id → product slug. Add a line here whenever a
 * product is added to the Meta catalog under an id that is not its slug or SKU.
 */
const META_ID_TO_SLUG: Record<string, string> = {
  p2brzdg9qg: 'calabasas-coffee-house-jean-hat',
  tldxhaeip6: 'hidden-hills',
  '13uegnys93': 'mulholland',
  pu386ctrlk: 'paseo-medium-roast',
  '6onf2nnktz': 'topanga',
  'CCH-hat-navy': 'calabasas-coffee-house-navy-hat',
  'CCH-blue-hoodie': 'cch-blue-hoodie',
  'CCH-cch-matcha-tins': 'cch-matcha-tins',
  'CCH-mug': 'cch-mug',
  'CCH-tan-hoodie': 'cch-tan-hoodie',
  'CCH-tote': 'cch-tote',
  'CCH-hat-blue': 'cch-trucker-hat',
  'CCH-gift-box': 'gift-box',
  'CCH-matcha-hat': 'you-had-me-at-matcha-hat',
  'CCH-matcha-shirt': 'you-had-me-at-matcha-shirt',
};

const MAX_QTY = 20;

/** Parses `id:qty,id:qty`. Malformed entries are dropped, not fatal. */
function parseProducts(raw: string | null): Array<{ id: string; qty: number }> {
  if (!raw) return [];
  return raw
    .split(',')
    .map((entry) => {
      const sep = entry.lastIndexOf(':');
      const id = (sep === -1 ? entry : entry.slice(0, sep)).trim();
      const qty = sep === -1 ? 1 : Number.parseInt(entry.slice(sep + 1), 10);
      return { id, qty: Number.isFinite(qty) ? Math.min(Math.max(qty, 1), MAX_QTY) : 1 };
    })
    .filter((e) => e.id.length > 0);
}

/**
 * Finds the product and variant a Meta id points at. Accepts a mapped Meta id,
 * a variant SKU or id, or a product slug or id, so the catalog can later be
 * re-uploaded with SKUs as ids without touching this page.
 */
function resolve(products: CatalogProduct[], id: string) {
  const slug = META_ID_TO_SLUG[id];
  for (const product of products) {
    const exact = product.variants.find((v) => v.sku === id || v.id === id);
    if (exact) return { product, variant: exact };
    if (product.slug === slug || product.slug === id || product.id === id) {
      // Same default as the product page: the first variant actually in stock.
      const variant =
        product.variants.find((v) => v.inventory_qty > 0) ?? product.variants[0];
      return variant ? { product, variant } : null;
    }
  }
  return null;
}

function MetaCheckout() {
  const router = useRouter();
  const params = useSearchParams();
  const { ready, clear, add } = useCart();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    // Wait for the persisted cart to load, or it would overwrite what we add.
    if (!ready || started.current) return;
    started.current = true;

    const wanted = parseProducts(params.get('products'));
    if (wanted.length === 0) {
      router.replace('/cart');
      return;
    }

    getCatalog()
      .then(({ products }) => {
        const lines: CartItem[] = [];
        for (const { id, qty } of wanted) {
          const hit = resolve(products, id);
          if (!hit) continue;
          const { product, variant } = hit;
          lines.push({
            productId: product.id,
            variantId: variant.id,
            qty,
            unitPriceCents: variant.price_cents,
            imageUrl: product.images[0]?.image_url ?? '',
            title: product.title,
            variantTitle: variant.title,
            sku: variant.sku,
            slug: product.slug,
          });
        }
        if (lines.length === 0) {
          setFailed(true);
          return;
        }
        clear();
        lines.forEach(add);
        router.replace('/checkout');
      })
      .catch(() => setFailed(true));
  }, [ready, params, router, clear, add]);

  if (failed) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <p className="kicker">From Instagram</p>
        <h1 className="mt-5 font-display text-[clamp(2.4rem,5.5vw,3.8rem)] leading-none tracking-[-0.02em] text-cch-night">
          We couldn&apos;t load that item
        </h1>
        <p className="mt-4 text-[1.1rem] text-ink-soft">It may have sold out. Everything else is in the shop.</p>
        <Link href="/" className="btn-primary mt-10" data-cursor="Shop">
          Browse the shop
        </Link>
      </div>
    );
  }

  return <HandoffState label="Getting your order ready…" />;
}

/** The wait between Instagram and checkout: one line and a quiet skeleton. */
function HandoffState({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8" role="status">
      <p className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight text-cch-night">{label}</p>
      <div className="mx-auto mt-10 max-w-md space-y-3" aria-hidden>
        <div className="skeleton h-14 w-full" />
        <div className="skeleton h-14 w-full" />
        <div className="skeleton mx-auto h-12 w-2/3" />
      </div>
    </div>
  );
}

export default function MetaCheckoutPage() {
  // useSearchParams needs a Suspense boundary for the page to prerender.
  return (
    <Suspense
      fallback={
        <HandoffState label="Loading…" />
      }
    >
      <MetaCheckout />
    </Suspense>
  );
}
