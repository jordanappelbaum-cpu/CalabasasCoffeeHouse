import type { Metadata } from 'next';
import Image from 'next/image';
import { CCH, Reveal } from '@cch/design';
import { OrderButton } from '@/components/OrderButton';
import { formatPrice } from '@cch/shared';
import { PageHead, JsonLd } from '@/components/PageHead';
import { WinterMenu } from '@/components/WinterMenu';
import { FullMenu } from '@/components/FullMenu';
import { getBrewing, getSettings, splitTitle } from '@/lib/data';
import { COFFEE_FACTS, MATCHA_FACTS } from '@/lib/menu';
import { breadcrumb } from '@/lib/schema';
import { PHOTOS } from '@/lib/photos';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'The full Calabasas Coffee House menu: coffee drinks, ceremonial matcha, on tap, bites, seasonal drinks and catering, with prices. Order ahead online.',
  openGraph: { type: 'website', siteName: 'Calabasas Coffee House', locale: 'en_US', images: [{ url: '/og/og-menu.jpg', width: 1200, height: 630, alt: 'The Calabasas Coffee House menu' }] },
  twitter: { card: 'summary_large_image', images: ['/og/og-menu.jpg'] },
  alternates: { canonical: '/menu' },
};

export default async function MenuPage() {
  const [settings, brewing] = await Promise.all([getSettings(), getBrewing()]);
  const order = settings.toast_order_base_url;

  return (
    <>
      <JsonLd data={breadcrumb('Menu', '/menu')} />
      <PageHead kicker="Menu" title="Specialty coffee & ceremonial matcha">
        <div className="btn-row mt-8 flex flex-wrap gap-3">
          <OrderButton href={order} />
          <a href={CCH.tel} className="btn-secondary" data-cursor="Call">Call {settings.phone}</a>
        </div>
      </PageHead>

      <FullMenu orderUrl={order} />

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


      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="kicker">To take home</p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night">
              Good Things Brewing
            </h2>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden">
              <Image src={PHOTOS['shop-shelf']}
              placeholder="blur" alt="CCH coffee bags and mugs on the shop shelf" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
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
