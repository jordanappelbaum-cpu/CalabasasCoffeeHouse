'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@cch/shared';
import type { CatalogProduct } from '@/lib/api';
import { useCart } from '@/lib/cart';
import { Magnetic } from '@cch/design';

export function ProductDetail({ product }: { product: CatalogProduct }) {
  const router = useRouter();
  const { add } = useCart();

  // Default to the first variant that is actually in stock, so someone landing
  // on a hoodie page is not staring at a sold-out size.
  const firstAvailable = product.variants.find((v) => v.inventory_qty > 0);
  const [variantId, setVariantId] = useState(
    firstAvailable?.id ?? product.variants[0]?.id ?? ''
  );
  const [imageIndex, setImageIndex] = useState(0);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId);
  const image = product.images[imageIndex];
  const hasSizes = product.variants.length > 1;
  const outOfStock = !variant || variant.inventory_qty <= 0;
  const lowStock =
    variant && variant.inventory_qty > 0 && variant.inventory_qty <= variant.low_stock_threshold;

  function addToCart(goToCart: boolean) {
    if (!variant || outOfStock) return;
    add({
      productId: product.id,
      variantId: variant.id,
      qty: 1,
      unitPriceCents: variant.price_cents,
      imageUrl: product.images[0]?.image_url ?? '',
      title: product.title,
      variantTitle: variant.title,
      sku: variant.sku,
      slug: product.slug,
    });
    if (goToCart) router.push('/cart');
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-[0.95rem] text-ink-soft">
        <Link href="/" className="hover:text-cch-blue">
          Shop
        </Link>
        <span className="mx-2 text-ink-faint" aria-hidden>
          /
        </span>
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-cch-tint">
            {image ? (
              <Image
                key={image.id}
                src={image.image_url}
                alt={image.alt_text ?? product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="cch-page-in object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-ink-faint">
                No photo yet
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <ul className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <li key={img.id}>
                  <button
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`View image ${i + 1} of ${product.images.length}`}
                    aria-current={i === imageIndex}
                    data-cursor="View"
                    className={`relative h-20 w-16 overflow-hidden bg-cch-tint transition-opacity ${
                      i === imageIndex
                        ? 'outline outline-2 outline-offset-2 outline-cch-blue'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Buy box */}
        <div className="lg:sticky lg:top-24 lg:self-start lg:pt-6">
          <h1 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.02em] text-cch-blue">
            {product.title}
          </h1>

          {variant && (
            <p className="mt-5 flex items-baseline gap-3 text-[1.6rem] tabular-nums text-ink">
              {formatPrice(variant.price_cents)}
              {variant.compare_at_price_cents && (
                <span className="text-base text-ink-faint line-through">
                  {formatPrice(variant.compare_at_price_cents)}
                </span>
              )}
            </p>
          )}

          {product.description && (
            <p className="mt-6 whitespace-pre-line border-t border-line pt-6 text-[1.08rem] leading-relaxed text-ink-soft">
              {product.description}
            </p>
          )}

          {product.coming_soon ? (
            <div className="mt-8 border border-cch-blue/30 bg-paper p-5">
              <p className="font-display text-xl text-cch-blue">Coming soon</p>
              <p className="mt-1 text-ink-soft">
                This one isn&apos;t ready to ship yet. Follow us on{' '}
                <a
                  href="https://www.instagram.com/calabasascoffeehouse/"
                  className="underline hover:text-cch-blue"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>{' '}
                and we&apos;ll announce it there first.
              </p>
            </div>
          ) : (
            <>
              {hasSizes && (
                <fieldset className="mt-8">
                  <legend className="label">Size</legend>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const gone = v.inventory_qty <= 0;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          disabled={gone}
                          onClick={() => setVariantId(v.id)}
                          aria-pressed={v.id === variantId}
                          className={`min-h-11 min-w-[3.5rem] border px-4 py-2.5 text-[0.98rem] font-semibold transition-colors ${
                            v.id === variantId
                              ? 'border-cch-blue bg-cch-blue text-paper'
                              : gone
                                ? 'cursor-not-allowed border-line bg-transparent text-ink-faint line-through'
                                : 'border-line bg-paper text-ink hover:border-cch-blue'
                          }`}
                        >
                          {v.title}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {lowStock && (
                <p className="mt-4 font-semibold text-cch-blue" role="status">
                  Only {variant!.inventory_qty} left
                </p>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => addToCart(false)}
                  disabled={outOfStock}
                  className="btn-secondary flex-1"
                  data-cursor="Add"
                >
                  {outOfStock ? 'Sold out' : added ? 'Added to cart' : 'Add to cart'}
                </button>
                <Magnetic className="flex-1">
                  <button
                    type="button"
                    onClick={() => addToCart(true)}
                    disabled={outOfStock}
                    className="btn-primary w-full"
                    data-cursor="Buy"
                  >
                    <span data-magnetic-label>Buy now</span>
                  </button>
                </Magnetic>
              </div>

              <dl className="mt-8 space-y-2 border-t border-line pt-6 text-[0.98rem] text-ink-soft">
                <div className="flex gap-2">
                  <dt className="font-semibold text-ink">Ships from</dt>
                  <dd>Calabasas, California</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-ink">Shipping</dt>
                  <dd>Calculated at checkout</dd>
                </div>
                {variant && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-ink">SKU</dt>
                    <dd className="tabular-nums">{variant.sku}</dd>
                  </div>
                )}
              </dl>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
