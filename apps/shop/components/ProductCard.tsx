import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@cch/shared';
import type { CatalogProduct } from '@/lib/api';

export function ProductCard({ product, lead = 0 }: { product: CatalogProduct; lead?: number }) {
  // `lead` picks which of the product's own photos fronts the card. The other
  // one shows on hover or focus, revealing more of the real thing rather than
  // moving a card.
  const leadIndex = product.images[lead] ? lead : 0;
  const image = product.images[leadIndex];
  const alt = product.images[leadIndex === 0 ? 1 : 0];
  const soldOut = !product.coming_soon && !product.in_stock;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block focus:outline-none"
      data-cursor="View"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cch-tint group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-cch-blue">
        {image ? (
          <>
            <Image
              src={image.image_url}
              alt={image.alt_text ?? product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
            {alt && (
              <Image
                src={alt.image_url}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-ink-faint">
            No photo yet
          </div>
        )}

        {product.coming_soon && (
          <span className="absolute left-0 top-0 kicker bg-cch-blue px-3 py-1.5 text-[0.62rem] text-paper">
            Coming soon
          </span>
        )}
        {soldOut && (
          <span className="absolute left-0 top-0 kicker bg-cch-blue px-3 py-1.5 text-[0.62rem] text-paper">
            Sold out
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-1 border-t border-line pt-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <h3 className="text-[1.02rem] leading-snug text-ink decoration-1 underline-offset-4 group-hover:underline">
          {product.title}
        </h3>
        <p className="shrink-0 text-[0.98rem] text-ink-soft tabular-nums">
          {product.coming_soon
            ? 'Coming soon'
            : product.from_price_cents !== null
              ? // "From" only when variants differ in price.
                product.variants.length > 1 &&
                new Set(product.variants.map((v) => v.price_cents)).size > 1
                ? `From ${formatPrice(product.from_price_cents)}`
                : formatPrice(product.from_price_cents)
              : ''}
        </p>
      </div>
    </Link>
  );
}
