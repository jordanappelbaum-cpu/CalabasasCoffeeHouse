import type { Metadata } from 'next';
import Image from 'next/image';
import { CCH, Parallax, Reveal } from '@cch/design';
import { PageHead, JsonLd } from '@/components/PageHead';
import { COFFEE_FACTS, MATCHA_FACTS } from '@/lib/menu';
import { breadcrumb } from '@/lib/schema';
import { PHOTOS } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Story',
  description:
    'Calabasas Coffee House, est. 2023 on Park Sorrento. Built on community, fueled by coffee: specialty coffee and ceremonial matcha.',
  openGraph: { type: 'website', siteName: 'Calabasas Coffee House', locale: 'en_US', images: [{ url: '/og/og-story.jpg', width: 1200, height: 630, alt: 'Built on community, fueled by coffee' }] },
  twitter: { card: 'summary_large_image', images: ['/og/og-story.jpg'] },
  alternates: { canonical: '/story' },
};

export default function StoryPage() {
  return (
    <>
      <JsonLd data={breadcrumb('Story', '/story')} />
      <PageHead kicker="Calabasas, est. 2023" title="Built on community, fueled by coffee." />

      <Parallax className="relative overflow-hidden">
        <div className="relative mx-auto h-[70vh] min-h-[420px] max-w-[1600px] overflow-hidden px-5 sm:px-8">
          <div className="absolute inset-x-5 inset-y-[-10%] sm:inset-x-8" data-depth="0.12">
            <Image
              src={PHOTOS['community-park']}
              placeholder="blur"
              alt="Friends on the grass with CCH drinks"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>
      </Parallax>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:py-32">
        <Reveal>
          <p className="kicker" data-reveal>In Ian&apos;s words</p>
          <blockquote className="mt-6" data-reveal>
            <p className="font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.05] tracking-[-0.01em] text-cch-night">
              &ldquo;Community will always be the heart of CCH.&rdquo;
            </p>
            <footer className="mt-5 text-ink-soft">
              Ian &amp; the CCH Family, on{' '}
              <a href="https://www.instagram.com/p/DgAoBdbFHcI/" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </footer>
          </blockquote>
        </Reveal>
        <div className="slot min-h-64">
          <strong>Slot: the founding story, in Ian and Lauri&apos;s own words</strong>
          <span>
            Why a coffee house on Park Sorrento, and what opened in 2023. Two or three short paragraphs from the
            owners. Nothing here is written for them.
          </span>
        </div>
      </section>

      <section className="bg-cch-night py-24 text-paper lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[3/2] overflow-hidden" data-reveal>
              <Image src={PHOTOS['bags-leather']}
              placeholder="blur" alt="CCH coffee bags: Paseo, Mulholland, Topanga and Hidden Hills" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <h2 className="mt-10 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em]" data-reveal>
              The coffee
            </h2>
            <p className="mt-5 max-w-md text-[1.12rem] leading-relaxed text-paper/80" data-reveal>
              Roasted and blended to our specification by people who do it better than we could.
            </p>
            <ul className="mt-8 border-t border-paper/20 text-paper/80">
              {COFFEE_FACTS.map((f) => (
                <li key={f} className="border-b border-paper/20 py-3" data-reveal>{f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:pt-32">
            <div className="relative aspect-[4/5] overflow-hidden" data-reveal>
              <Image src={PHOTOS['iced-matcha']}
              placeholder="blur" alt="An iced matcha in a CCH cup" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <h2 className="mt-10 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em]" data-reveal>
              The matcha
            </h2>
            <ul className="mt-8 border-t border-paper/20 text-paper/80">
              {MATCHA_FACTS.map((f) => (
                <li key={f} className="border-b border-paper/20 py-3" data-reveal>{f}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-32">
        <div className="relative aspect-square overflow-hidden">
          <Image src={PHOTOS['merch-hoodie']}
              placeholder="blur" alt="A CCH hoodie and beanie with an iced coffee" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <Reveal>
          <p className="kicker" data-reveal>Wear the neighbourhood</p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night" data-reveal>
            Hats, hoodies and everyday things from our corner of Calabasas.
          </h2>
          <a href={`${CCH.shop}/merch`} className="btn-primary mt-10" data-reveal data-cursor="Shop">
            Shop CCH merch
          </a>
        </Reveal>
      </section>
    </>
  );
}
