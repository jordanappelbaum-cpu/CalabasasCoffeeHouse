import type { Metadata } from 'next';
import Image from 'next/image';
import { CCH, Magnetic, Reveal } from '@cch/design';
import { PageHead, JsonLd } from '@/components/PageHead';
import { OpenSign } from '@/components/OpenSign';
import { HoursTable } from '@/components/HoursTable';
import { getSettings } from '@/lib/data';
import { breadcrumb } from '@/lib/schema';
import { PHOTOS } from '@/lib/photos';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Visit',
  description:
    'Calabasas Coffee House is at 23500 Park Sorrento, A3, Calabasas, CA 91302. Open 7am to 4pm daily. Call (747) 263-7008.',
  openGraph: { type: 'website', siteName: 'Calabasas Coffee House', locale: 'en_US', images: [{ url: '/og/og-visit.jpg', width: 1200, height: 630, alt: '23500 Park Sorrento, Calabasas' }] },
  twitter: { card: 'summary_large_image', images: ['/og/og-visit.jpg'] },
  alternates: { canonical: '/visit' },
};

export default async function VisitPage() {
  const s = await getSettings();
  return (
    <>
      <JsonLd data={breadcrumb('Visit', '/visit')} />
      <PageHead kicker="Visit" title={<>23500 Park Sorrento, Calabasas</>}>
        <OpenSign hours={s.store_hours} />
      </PageHead>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:pb-32">
        <Reveal className="min-w-0">
          <h2 className="font-display text-[2.2rem] leading-none text-cch-night" data-reveal>Hours</h2>
          <div className="mt-6" data-reveal>
            <HoursTable hours={s.store_hours} />
          </div>

          <h2 className="mt-16 font-display text-[2.2rem] leading-none text-cch-night" data-reveal>Find us</h2>
          <address className="mt-6 text-[1.15rem] leading-relaxed text-ink" data-reveal>
            {CCH.street}
            <br />
            {CCH.city}, {CCH.region} {CCH.zip}
          </address>
          <div className="btn-row mt-6 flex flex-wrap gap-3" data-reveal>
            <Magnetic>
              <a href={CCH.maps} className="btn-primary" data-cursor="Map">
                <span data-magnetic-label>Apple Maps</span>
              </a>
            </Magnetic>
            <a href={CCH.googleMaps} className="btn-secondary" data-cursor="Map">Google Maps</a>
          </div>

          <dl className="mt-16 divide-y divide-line border-y border-line text-[1.08rem]" data-reveal>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-ink-soft">Phone</dt>
              <dd><a href={CCH.tel} className="underline decoration-line underline-offset-4 hover:decoration-cch-night" data-cursor="Call">{s.phone}</a></dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-ink-soft">Email</dt>
              <dd><a href={`mailto:${s.email}`} className="break-all underline decoration-line underline-offset-4 hover:decoration-cch-night" data-cursor="Email">{s.email}</a></dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-ink-soft">Order ahead</dt>
              <dd><a href={s.toast_order_base_url} className="underline decoration-line underline-offset-4 hover:decoration-cch-night" data-cursor="Order">Online ordering</a></dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-ink-soft">Gift cards</dt>
              <dd><a href={s.gift_cards_url} className="underline decoration-line underline-offset-4 hover:decoration-cch-night">Buy a gift card</a></dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-ink-soft">Events &amp; catering</dt>
              <dd>
                <a href={CCH.coffeeCart} className="underline decoration-line underline-offset-4 hover:decoration-cch-night">Coffee cart events</a>
                <span className="block text-ink-soft">
                  {s.catering_email}, {s.catering_phone}
                </span>
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-[10/9] overflow-hidden">
            <Image
              src={PHOTOS['sign-jean-hat']}
              placeholder="blur"
              alt="The CCH jean hat, worn in front of the Calabasas Coffee House sign"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="slot min-h-36">
            <strong>Slot: parking and seating</strong>
            <span>Where to park on Park Sorrento, and whether there is indoor and patio seating. Needs the owners.</span>
          </div>
        </div>
      </section>
    </>
  );
}
