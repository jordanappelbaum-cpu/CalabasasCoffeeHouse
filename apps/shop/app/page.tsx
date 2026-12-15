import Image from 'next/image';
import Link from 'next/link';
import { getCatalog } from '@/lib/api';
import { LineTeaser, LINE_PATH } from '@/components/LineSection';
import { formatPrice } from '@cch/shared';
import type { ProductLine, ProductLineId } from '@cch/shared';
import { Magnetic, Parallax } from '@cch/design';

export const revalidate = 60;

/**
 * Landing page for the shop.
 *
 * Presents the two lines, CCH Merch and Good Things Brewing, as distinct
 * destinations while keeping a single cart underneath, so a customer can buy a
 * hoodie and a bag of beans in one order and pay one shipping charge.
 */
export default async function ShopHome() {
  const { products, lines, settings } = await getCatalog();
  const safeLines = lines ?? [];

  // Fall back to a single implicit line if migration 024 has not run yet, so
  // the storefront degrades to its previous behaviour rather than breaking.
  const effectiveLines: ProductLine[] =
    safeLines.length > 0
      ? safeLines
      : [
          {
            id: 'merch',
            name: 'The CCH Shop',
            tagline: null,
            description: null,
            sort_order: 0,
            active: true,
          },
        ];

  return (
    <>
      {settings?.announcement_banner && (
        <div className="bg-cch-blue px-4 py-2.5 text-center text-[0.95rem] text-paper">
          {settings.announcement_banner}
        </div>
      )}

      <Parallax className="relative overflow-hidden">
        <section className="mx-auto grid max-w-7xl items-end gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
          <div className="relative z-10 lg:pb-10">
            <p className="kicker">The CCH shop</p>
            <h1 className="mt-5 font-display text-[clamp(2.7rem,5.6vw,5.4rem)] leading-[0.98] text-cch-blue">
              CCH Merch
              <span className="accent block lg:whitespace-nowrap">&amp; Good things brewing</span>
            </h1>
            <p className="mt-6 max-w-md text-[1.15rem] leading-relaxed text-ink-soft">
              Hats, hoodies, tees and drinkware, plus our coffee and matcha, shipped from
              Calabasas, California.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {effectiveLines.map((line, i) =>
                i === 0 ? (
                  <Magnetic key={line.id}>
                    <Link
                      href={LINE_PATH[line.id as ProductLineId] ?? '/merch'}
                      className="btn-primary"
                      data-cursor="Shop"
                    >
                      <span data-magnetic-label>{line.name}</span>
                    </Link>
                  </Magnetic>
                ) : (
                  <Link
                    key={line.id}
                    href={LINE_PATH[line.id as ProductLineId] ?? '/merch'}
                    className="btn-secondary"
                    data-cursor="Shop"
                  >
                    {line.name}
                  </Link>
                )
              )}
            </div>

            {settings?.free_shipping_enabled && (
              <p className="mt-7 inline-flex items-center gap-2 border border-cch-blue/30 bg-paper px-4 py-2 text-[0.95rem] text-cch-blue">
                Free shipping on orders over{' '}
                {formatPrice(settings.free_shipping_threshold_cents)}, mix and match
                across both
              </p>
            )}
          </div>

          {/* Two real photographs at two depths: the shop shelf behind, the
              merch in front, drifting at different rates as the page scrolls. */}
          <div className="relative h-[min(68vh,620px)] min-h-[380px]">
            <div className="absolute inset-y-0 right-0 w-[78%] overflow-hidden" data-depth="0.08">
              <Image
                src="/photos/shop-shelf.jpg"
                alt="Inside Calabasas Coffee House: CCH mugs and coffee bags on the shop shelf"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute bottom-[-6%] left-0 w-[46%] overflow-hidden border-[6px] border-cch-offwhite"
              style={{ aspectRatio: '1 / 1' }}
              data-depth="-0.18"
            >
              <Image
                src="/photos/merch-hoodie.jpg"
                alt="CCH hoodie and beanie, worn with an iced coffee"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </Parallax>

      {effectiveLines.map((line, i) => (
        <LineTeaser
          key={line.id}
          line={line}
          index={i}
          products={products.filter(
            (p) => (p.product_line ?? 'merch') === line.id
          )}
        />
      ))}

      {!settings?.store_accepting_orders && (
        <div
          role="status"
          className="mx-auto mb-16 max-w-7xl px-5 text-center text-ink-soft sm:px-8"
        >
          The shop is temporarily closed for new orders. Everything above is
          still here when we reopen.
        </div>
      )}
    </>
  );
}
