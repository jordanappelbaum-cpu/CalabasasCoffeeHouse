import Image from 'next/image';
import Link from 'next/link';
import ReactDOM from 'react-dom';
import { CCH, Parallax, Reveal } from '@cch/design';
import { formatPrice } from '@cch/shared';
import { OpenSign } from '@/components/OpenSign';
import { HoursScrub } from '@/components/HoursScrub';
import { WinterMenu } from '@/components/WinterMenu';
import { OrderButton } from '@/components/OrderButton';
import { LazyGroundToCup } from '@/components/LazyGroundToCup';
import { KineticType } from '@/components/KineticType';
import { HeroFilm } from '@/components/HeroFilm';
import { HeroDepth } from '@/components/HeroDepth';
import { LazyInsideCCH } from '@/components/LazyInsideCCH';
import { getBrewing, getSettings, splitTitle } from '@/lib/data';
import { SITE_URL } from '@/lib/schema';
import { PHOTOS } from '@/lib/photos';

export const revalidate = 300;

export const metadata = { alternates: { canonical: SITE_URL } };

export default async function Home() {
  const [settings, brewing] = await Promise.all([getSettings(), getBrewing()]);
  const order = settings.toast_order_base_url;
  // The intro poster is the LCP: fetch it before any script.
  ReactDOM.preload('/intro/poster-m.webp', { as: 'image', fetchPriority: 'high', media: '(max-width: 639px)' });
  ReactDOM.preload('/intro/poster-d.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 640px)' });

  return (
    <>
      {/* 1. Hero: the thing, the city, whether it is open, and the two taps
             a phone visitor came for (order, directions). */}
      <Parallax className="relative overflow-hidden">
        <section id="intro" className="relative h-[calc(100svh-4.3rem)] min-h-[600px] overflow-hidden bg-cch-night text-paper [perspective:1400px]">
          <HeroDepth target="#intro" />
          {/* First paint is already the shot: the film's first frame. */}
          <div className="depth-film absolute inset-x-0 top-0 bottom-[12.5rem] sm:inset-[-2.5%]">
          <div className="hero-dolly absolute inset-0">
          <picture>
            <source media="(max-width: 639px)" srcSet="/intro/poster-m.webp" />
            <img
              src="/intro/poster-d.webp"
              alt="Roasted coffee beans in the grinder hopper at Calabasas Coffee House"
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover object-[50%_80%] sm:object-center"
            />
          </picture>
          <HeroFilm />
          {/* Phone: the film fades into the night band that carries the buttons. */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cch-night to-transparent sm:hidden" />
          </div>
          </div>
          {/* Morning light sweeps across the counter once the name lands. */}
          <div aria-hidden className="hero-sweep pointer-events-none absolute inset-0" />
          {/* Real bean cut-outs flying past the lens. */}
          <div aria-hidden className="depth-fg pointer-events-none absolute inset-0">
            {[
              ['bean-motionblur-a', '-46vw', '-34vh', 3.4, '-20deg', '40deg', '0.15s'],
              ['bean-three-quarter', '44vw', '-30vh', 2.6, '10deg', '120deg', '0.3s'],
              ['bean-profile', '-40vw', '38vh', 3.0, '30deg', '-60deg', '0.45s'],
              ['bean-motionblur-b', '48vw', '30vh', 3.8, '150deg', '200deg', '0.6s'],
              ['bean-airborne', '-8vw', '-52vh', 2.2, '0deg', '90deg', '0.8s'],
              // Through the carry and the pour: far beans drift, near ones rush the lens.
              ['bean-crease-flat', '-38vw', '-44vh', 1.6, '-30deg', '20deg', '1.6s', '2.6s'],
              ['bean-motionblur-a', '50vw', '-10vh', 4.2, '10deg', '30deg', '2.3s', '1.2s'],
              ['grounds-spray-a', '-50vw', '20vh', 3.0, '0deg', '12deg', '2.9s', '1.6s'],
              ['bean-back', '30vw', '-48vh', 1.5, '60deg', '140deg', '3.4s', '2.8s'],
              ['bean-motionblur-b', '-52vw', '40vh', 4.4, '170deg', '210deg', '4.1s', '1.2s'],
              ['grounds-spray-b', '46vw', '36vh', 2.8, '0deg', '-10deg', '4.7s', '1.6s'],
              ['bean-three-quarter', '-30vw', '-46vh', 1.7, '0deg', '-80deg', '5.3s', '2.6s'],
            ].map(([src, dx, dy, s1, r0, r1, t, dur]) => (
              <img
                key={`${src}-${t}`}
                src={`/intro/fg/${src}.webp`}
                alt=""
                width={300}
                height={300}
                fetchPriority="low"
                decoding="async"
                className="intro-bean"
                style={{ ['--dx' as string]: dx, ['--dy' as string]: dy, ['--s1' as string]: s1, ['--r0' as string]: r0, ['--r1' as string]: r1, ['--t' as string]: t, ['--dur' as string]: dur ?? '1.5s' }}
              />
            ))}
          </div>
          {/* Scrim so the white type always carries its own contrast. */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(31,41,51,0.86)_0%,rgba(31,41,51,0.5)_36%,rgba(31,41,51,0)_52%)] sm:bg-[linear-gradient(to_right,rgba(31,41,51,0.82)_0%,rgba(31,41,51,0.4)_45%,rgba(31,41,51,0)_70%)]" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-6 pt-5 sm:px-8 sm:pb-14 sm:pt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <OpenSign hours={settings.store_hours} tone="dark" />
              <a href={CCH.maps} className="text-[1rem] text-paper/85 hover:text-paper" data-cursor="Map">
                {CCH.street}, {CCH.city}
              </a>
            </div>
            <div aria-hidden className="hidden sm:block sm:flex-1" />
            <div className="depth-type hero-rise origin-left">
            <KineticType
                as="p"
                hero
                delay={250}
                text="Calabasas Coffee House"
                className="mt-6 max-w-[9ch] font-display text-[clamp(3.3rem,8.6vw,8rem)] leading-[0.9] tracking-[-0.02em] sm:mt-0"
              />
            </div>
            <div aria-hidden className="flex-1 sm:hidden" />
            <div>
              <KineticType
                as="h1"
                hero
                delay={900}
                text="Specialty coffee & ceremonial matcha in Calabasas"
                className="mt-5 max-w-[20ch] font-display text-[clamp(1.5rem,2.6vw,2.3rem)] leading-[1.08]"
              />
              <div className="intro-up btn-row mt-7 flex flex-wrap items-center gap-3" style={{ ['--t' as string]: '1.5s' }}>
                <OrderButton href={order} className="btn-light min-h-13 px-7 text-[1.02rem]" />
                <a href={CCH.maps} className="btn-outline-light min-h-13" data-cursor="Map">
                  Directions
                </a>
                <a href={CCH.tel} className="ml-1 px-2 py-2 text-[1.02rem] text-paper underline decoration-paper/40 decoration-2 underline-offset-[6px] hover:decoration-paper" data-cursor="Call">
                  {settings.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Photo band at three depths. It runs past the fold on purpose, so the
            first screen visibly continues. */}
        <div className="relative mx-auto mt-10 grid h-[62vh] min-h-[360px] max-w-[1600px] grid-cols-12 gap-3 px-5 sm:mt-14 sm:gap-5 sm:px-8">
          <div className="relative col-span-7 overflow-hidden sm:col-span-5" data-depth="0.06">
            <Image
              src={PHOTOS['friends-matcha']}
              alt="Two friends holding an iced matcha and an iced latte from CCH"
              fill
              sizes="(max-width: 640px) 60vw, 42vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="cafe-wash" aria-hidden />
          </div>
          <div className="relative col-span-5 mt-[18%] sm:col-span-3" data-depth="-0.14">
            {/* Phone: the mug stands on this photo's top edge and moves with it. */}
            <div className="absolute inset-0 overflow-hidden">
            <Image
              src={PHOTOS['shop-shelf']}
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
            <div className="absolute inset-0 overflow-hidden">
            <Image
              src={PHOTOS['matcha-shirts']}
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
            <KineticType
              text="Built on community, fueled by coffee."
              className="kt-ink mt-5 font-display text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.95] tracking-[-0.02em]"
            />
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
      <LazyGroundToCup />

      {/* 6. Inside CCH: walk the real room, then how ordering works. */}
      <LazyInsideCCH orderUrl={order} />

      {/* 5. Take it home: live from the shop catalog. */}
      <section className="bg-oat/70 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <p className="kicker">Good Things Brewing</p>
              <KineticType
                text="The cafe, at home"
                className="kt-ink mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em]"
              />
              <p className="mt-6 max-w-md text-[1.12rem] leading-relaxed text-ink-soft">
                Our coffee and matcha, bagged for your kitchen. Roasted and blended to our
                specification by people who do it better than we could.
              </p>
              <div className="relative mt-10 aspect-[3/2] overflow-hidden">
                <Image
                  src={PHOTOS['bags-leather']}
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
            alt="The CCH jean hat, worn in front of the Calabasas Coffee House sign"
            fill
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover"
          />
        </div>
        <Reveal>
          <p className="kicker" data-reveal>Visit</p>
          <KineticType
            text={CCH.street}
            className="kt-ink mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.02em]"
          />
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
