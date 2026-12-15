import Link from 'next/link';
import { formatPrice } from '@cch/shared';
import type { ProductLine, ProductLineId } from '@cch/shared';
import type { CatalogProduct } from '@/lib/api';
import { Reveal } from '@cch/design';
import { ProductCard } from './ProductCard';

/** URL path for each line. Kept here so routes and links can never disagree. */
export const LINE_PATH: Record<ProductLineId, string> = {
  merch: '/merch',
  good_things_brewing: '/good-things-brewing',
};

/**
 * Which photo leads each card in a line. Every coffee's first photo is the
 * same group shot of all four bags, so in a grid the coffees lead with their
 * own bag (photo 2) and the group shot shows on hover. Display only; the
 * catalog order is untouched and the product page still opens on photo 1.
 */
const LINE_LEAD_IMAGE: Record<ProductLineId, number> = {
  merch: 0,
  good_things_brewing: 1,
};

export function LineHeader({
  line,
  freeShippingCents,
}: {
  line: ProductLine;
  /** Omitted entirely when free shipping is switched off. */
  freeShippingCents?: number;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-4 pt-12 sm:px-8 sm:pt-20">
      <div className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          {line.tagline && <p className="kicker">{line.tagline}</p>}
          <h1
            className={`mt-4 leading-[0.95] text-cch-blue ${
              line.id === 'good_things_brewing'
                ? 'accent text-[clamp(3.2rem,8vw,6.8rem)]'
                : 'font-display text-[clamp(2.8rem,7vw,6rem)]'
            }`}
          >
            {line.name}
          </h1>
        </div>
        <div>
          {line.description && (
            <p className="max-w-md text-[1.12rem] leading-relaxed text-ink-soft">
              {line.description}
            </p>
          )}
          {freeShippingCents != null && (
            <p className="mt-5 inline-flex border border-cch-blue/30 bg-paper px-4 py-2 text-[0.95rem] text-cch-blue">
              Free shipping on orders over {formatPrice(freeShippingCents)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProductGrid({ products }: { products: CatalogProduct[] }) {
  const leadFor = (p: CatalogProduct) => LINE_LEAD_IMAGE[(p.product_line ?? 'merch') as ProductLineId] ?? 0;
  // Coming-soon items sort last so purchasable stock leads.
  const sorted = [...products].sort((a, b) => {
    if (a.coming_soon !== b.coming_soon) return a.coming_soon ? 1 : -1;
    return a.sort_order - b.sort_order;
  });

  if (sorted.length === 0) {
    return (
      <p className="py-20 text-center text-ink-soft">
        Nothing here just yet. Check back soon.
      </p>
    );
  }

  return (
    <Reveal as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {sorted.map((product) => (
        <li key={product.id} data-reveal>
          <ProductCard product={product} lead={leadFor(product)} />
        </li>
      ))}
    </Reveal>
  );
}

/** Skeleton for a product grid while a line loads. */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <div className="skeleton aspect-[4/5]" />
          <div className="skeleton mt-4 h-4 w-3/4" />
          <div className="skeleton mt-2 h-4 w-1/4" />
        </li>
      ))}
    </ul>
  );
}

/**
 * A line teaser on the landing page: heading, a few products, and a link
 * through to the full line. The second line sits on a tint band so the two
 * read as two places, not one long list.
 */
export function LineTeaser({
  line,
  products,
  index = 0,
}: {
  line: ProductLine;
  products: CatalogProduct[];
  index?: number;
}) {
  const preview = [...products]
    .sort((a, b) => {
      if (a.coming_soon !== b.coming_soon) return a.coming_soon ? 1 : -1;
      return a.sort_order - b.sort_order;
    })
    .slice(0, 4);

  return (
    <section className={index % 2 === 1 ? 'bg-cch-tint/70 py-16 sm:py-20' : 'py-16 sm:py-20'}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            {line.tagline && <p className="kicker">{line.tagline}</p>}
            <h2
              className={`mt-3 leading-none text-cch-blue ${
                line.id === 'good_things_brewing'
                  ? 'accent text-[clamp(2.6rem,5.4vw,4.4rem)]'
                  : 'font-display text-[clamp(2.2rem,4.6vw,3.8rem)]'
              }`}
            >
              {line.name}
            </h2>
          </div>
          <Link
            href={LINE_PATH[line.id]}
            className="nav-link text-cch-blue underline decoration-line decoration-1 underline-offset-[6px] hover:decoration-cch-blue"
            data-cursor="Open"
          >
            {products.length > preview.length
              ? `See all ${products.length}`
              : `Shop ${line.name}`}
          </Link>
        </div>

        <div className="mt-10">
          {preview.length === 0 ? (
            <div className="border border-dashed border-line bg-paper/60 px-6 py-12 text-center">
              <p className="font-display text-2xl text-cch-blue">Coming soon</p>
              <p className="mt-2 text-ink-soft">
                {line.description ?? 'This line is on its way.'}
              </p>
            </div>
          ) : (
            <ProductGrid products={preview} />
          )}
        </div>
      </div>
    </section>
  );
}
