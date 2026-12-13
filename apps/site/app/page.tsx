import Image from 'next/image';
import Link from 'next/link';
import { CCH, Parallax, Reveal } from '@cch/design';
import { formatPrice } from '@cch/shared';
import { OpenSign } from '@/components/OpenSign';
import { HoursScrub } from '@/components/HoursScrub';
import { WinterMenu } from '@/components/WinterMenu';
import { OrderButton } from '@/components/OrderButton';
import { HeroCup } from '@/components/HeroCup';
import { GroundToCup } from '@/components/GroundToCup';
import { getBrewing, getSettings, splitTitle } from '@/lib/data';
import { SITE_URL } from '@/lib/schema';
import { PHOTOS } from '@/lib/photos';

export const revalidate = 300;

export const metadata = { alternates: { canonical: SITE_URL } };

export default async function Home() {
  const [settings, brewing] = await Promise.all([getSettings(), getBrewing()]);
  const order = settings.toast_order_base_url;

  return (
    <>
      {/* 1. Hero: the thing, the city, whether it is open, and the two taps
             a phone visitor came for (order, directions). */}
      <Parallax className="relative overflow-hidden">
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <OpenSign hours={settings.store_hours} />
            <a href={CCH.maps} className="text-[1rem] text-ink-soft hover:text-cch-night" data-cursor="Map">
              {CCH.street}, {CCH.city}
            </a>
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.7rem,5.8vw,5.4rem)] leading-[0.95] tracking-[-0.03em] text-cch-night sm:mt-10">
            Specialty coffee &amp; ceremonial <br className="hidden lg:block" />
            matcha in Calabasas
          </h1>

          <div className="btn-row mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <OrderButton href={order} className="btn-primary min-h-13 px-7 text-[1.02rem]" />
            <a href={CCH.maps} className="btn-secondary min-h-13" data-cursor="Map">
              Directions
            </a>
            <a href={CCH.tel} className="ml-1 px-2 py-2 text-[1.02rem] text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-cch-night" data-cursor="Call">
              {settings.phone}
            </a>
          </div>
        </section>

        {/* Photo band at three depths. It runs past the fold on purpose, so the
            first screen visibly continues. */}
        <div className="relative mx-auto mt-10 grid h-[62vh] min-h-[360px] max-w-[1600px] grid-cols-12 gap-3 px-5 sm:mt-14 sm:gap-5 sm:px-8">
          <div className="relative col-span-7 overflow-hidden sm:col-span-5" data-depth="0.06">
            <Image
              src={PHOTOS['friends-matcha']}
              placeholder="blur"
              alt="Two friends holding an iced matcha and an iced latte from CCH"
              fill
              priority
              sizes="(max-width: 640px) 60vw, 42vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="cafe-wash" aria-hidden />
          </div>
          <div className="relative col-span-5 mt-[18%] sm:col-span-3" data-depth="-0.14">
            {/* Phone: the mug stands on this photo's top edge and moves with it. */}
            <HeroCup className="sm:hidden" />
            <div className="absolute inset-0 overflow-hidden">
            <Image
              src={PHOTOS['shop-shelf']}
              placeholder="blur"
              alt="CCH mugs and coffee bags on the shelf inside the shop"
              fill
              sizes="(max-width: 640px) 40vw, 25vw"
              className="object-cover"
            />
            <div className="cafe-wash" aria-hidden />
            </div>
          </div>
          <div className="relative hidden sm:col-span-4 sm:block" data-depth="0.12">
            {/* Desktop: the mug stands on this photo's top edge and moves with it. */}
            <HeroCup className="hidden sm:block" />
            <div className="absolute inset-0 overflow-hidden">
            <Image
              src={PHOTOS['matcha-shirts']}
              placeholder="blur"
              alt="Two friends in You Had Me At Matcha shirts"
              fill
              sizes="33vw"
              className="object-cover object-[50%_35%]"
            />
            <div className="cafe-wash" aria-hidden />
            </div>
          </div>
        </div>
      </Parallax>

      {/* 2. Signature scene: one day at CCH, scrubbed by scroll. */}
      <div className="mt-20 sm:mt-28">
        <HoursScrub hours={settings.store_hours} orderUrl={order} />
      </div>

      {/* 3. Community, in their words. */}
      <Parallax className="relative overflow-hidden">
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-32">
          <Reveal className="order-2 lg:order-1">
            <p className="kicker" data-reveal>Calabasas, est. 2023</p>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.95] tracking-[-0.02em] text-cch-night" data-reveal>
              Built on community, fueled by coffee.
            </h2>
            <blockquote className="mt-10 border-l-0 border-t border-line pt-6" data-reveal>
              <p className="font-display text-[1.7rem] leading-snug text-cch-blue">
                &ldquo;Community will always be the heart of CCH.&rdquo;
              </p>
              <footer className="mt-3 text-ink-soft">Ian &amp; the CCH Family</footer>
            </blockquote>
            <div className="mt-10" data-reveal>
              <Link href="/story" className="btn-secondary" data-cursor="Read">
                Our story
              </Link>
            </div>
          </Reveal>
          <div className="relative order-1 aspect-[4/5] overflow-hidden lg:order-2">
            <div className="absolute inset-[-8%_0]" data-depth="0.1">
              <Image
                src={PHOTOS['community-park']}
              placeholder="blur"
                alt="Friends on the grass with CCH drinks"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </Parallax>

      {/* 4. What is pouring now. */}
      <WinterMenu orderUrl={order} />

      {/* 5. Ground to cup: one pinned 3D scene, seedling to grounds in the
             CCH mug, handing off to the coffee they sell. */}
      <GroundToCup />

      {/* 5. Take it home: live from the shop catalog. */}
      <section className="bg-oat/70 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <p className="kicker">Good Things Brewing</p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em] text-cch-night">
                The cafe, at home
              </h2>
              <p className="mt-6 max-w-md text-[1.12rem] leading-relaxed text-ink-soft">
                Our coffee and matcha, bagged for your kitchen. Roasted and blended to our
                specification by people who do it better than we could.
              </p>
              <div className="relative mt-10 aspect-[3/2] overflow-hidden">
                <Image
                  src={PHOTOS['bags-leather']}
              placeholder="blur"
                  alt="Four CCH coffee bags held up against a leather seat"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              {brewing.length === 0 ? (
                <div className="slot h-full min-h-60">
                  <strong>Coffee list loads from the shop</strong>
                  <span>The shop catalog was not reachable when this page was built.</span>
                </div>
              ) : (
                <Reveal as="ol" className="border-t border-cch-night/80">
                  {brewing.map((p) => {
                    const [name, kind] = splitTitle(p.title);
                    return (
                      <li key={p.slug} data-reveal className="border-b border-line">
                        <a
                          href={`${CCH.shop}/products/${p.slug}`}
                          className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6"
                          data-cursor="Shop"
                        >
                          <span className="font-display text-[clamp(1.8rem,3.4vw,2.7rem)] leading-none text-cch-night group-hover:text-cch-blue">
                            {name}
                          </span>
                          <span className="text-[1.1rem] tabular-nums text-ink">
                            {p.priceCents != null ? formatPrice(p.priceCents) : ''}
                          </span>
                          <span className="text-ink-soft">
                            {[kind, p.notes].filter(Boolean).join('. ')}
                            {!p.inStock && ' (sold out)'}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </Reveal>
              )}
              <a href={`${CCH.shop}/good-things-brewing`} className="btn-primary mt-10" data-cursor="Shop">
                Shop coffee &amp; matcha
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Visit. */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:py-32">
        <div className="relative aspect-[10/9] overflow-hidden">
          <Image
            src={PHOTOS['sign-jean-hat']}
              placeholder="blur"
            alt="The CCH jean hat, worn in front of the Calabasas Coffee House sign"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover"
          />
        </div>
        <Reveal>
          <p className="kicker" data-reveal>Visit</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em] text-cch-night" data-reveal>
            {CCH.street}
          </h2>
          <p className="mt-3 text-[1.2rem] text-ink-soft" data-reveal>
            {CCH.city}, {CCH.region} {CCH.zip}
          </p>
          <div className="mt-8" data-reveal>
            <OpenSign hours={settings.store_hours} />
          </div>
          <div className="btn-row mt-10 flex flex-wrap gap-3" data-reveal>
            <a href={CCH.maps} className="btn-primary" data-cursor="Map">Get directions</a>
            <Link href="/visit" className="btn-secondary" data-cursor="Open">Hours &amp; details</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
