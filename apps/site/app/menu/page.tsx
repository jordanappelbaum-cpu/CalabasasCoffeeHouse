import type { Metadata } from 'next';
import Image from 'next/image';
import { CCH, Magnetic, Reveal } from '@cch/design';
import { formatPrice } from '@cch/shared';
import { PageHead, JsonLd } from '@/components/PageHead';
import { WinterMenu } from '@/components/WinterMenu';
import { getBrewing, getSettings, splitTitle } from '@/lib/data';
import { COFFEE_FACTS, MATCHA_FACTS } from '@/lib/menu';
import { breadcrumb } from '@/lib/schema';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Specialty coffee, ceremonial matcha and the winter menu at Calabasas Coffee House. See today’s full menu and prices, and order ahead online.',
  alternates: { canonical: '/menu' },
};

export default async function MenuPage() {
  const [settings, brewing] = await Promise.all([getSettings(), getBrewing()]);
  const order = settings.toast_order_base_url;

  return (
    <>
      <JsonLd data={breadcrumb('Menu', '/menu')} />
      <PageHead kicker="Menu" title="Specialty coffee & ceremonial matcha">
        <p>Today&apos;s full menu and prices live in our online ordering.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <a href={order} className="btn-primary" data-cursor="Order">
              <span data-magnetic-label>See the full menu &amp; order</span>
            </a>
          </Magnetic>
          <a href={CCH.tel} className="btn-secondary" data-cursor="Call">Call {settings.phone}</a>
        </div>
      </PageHead>

      <WinterMenu orderUrl={order} withLink={false} />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <Reveal>
          <p className="kicker" data-reveal>The matcha</p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night" data-reveal>
            Ceremonial, first harvest
          </h2>
          <ul className="mt-8 border-t border-line text-[1.12rem] text-ink-soft">
            {MATCHA_FACTS.map((f) => (
              <li key={f} className="border-b border-line py-3" data-reveal>{f}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <p className="kicker" data-reveal>The coffee</p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night" data-reveal>
            Roasted to our specification
          </h2>
          <ul className="mt-8 border-t border-line text-[1.12rem] text-ink-soft">
            {COFFEE_FACTS.map((f) => (
              <li key={f} className="border-b border-line py-3" data-reveal>{f}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="slot min-h-44">
          <strong>Slot: the everyday cafe menu with prices</strong>
          <span>
            Needs the current menu from Toast (a menu export or a photo of the board). Until then every price
            and item lives behind the Order button, which is the source of truth.
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="kicker">To take home</p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night">
              Good Things Brewing
            </h2>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden">
              <Image src="/photos/shop-shelf.jpg" alt="CCH coffee bags and mugs on the shop shelf" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
          <Reveal as="ol" className="border-t border-cch-night/80">
            {brewing.map((p) => {
              const [name, kind] = splitTitle(p.title);
              return (
                <li key={p.slug} data-reveal className="border-b border-line">
                  <a href={`${CCH.shop}/products/${p.slug}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6" data-cursor="Shop">
                    <span className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-none text-cch-night group-hover:text-cch-blue">{name}</span>
                    <span className="text-[1.1rem] tabular-nums">{p.priceCents != null ? formatPrice(p.priceCents) : ''}</span>
                    <span className="text-ink-soft">{[kind, p.notes].filter(Boolean).join('. ')}</span>
                  </a>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>
    </>
  );
}
