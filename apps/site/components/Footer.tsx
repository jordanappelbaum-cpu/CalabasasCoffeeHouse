import { KineticType } from './KineticType';
import Link from 'next/link';
import { CCH } from '@cch/design';
import type { StoreHours } from '@cch/shared';
import { hoursInWords } from '@/lib/hours';

export function Footer({
  hours,
  orderUrl,
  giftCardsUrl,
}: {
  hours: StoreHours;
  orderUrl: string;
  giftCardsUrl: string;
}) {
  return (
    <footer className="bg-cch-night text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <KineticType
          as="p"
          text="Calabasas Coffee House"
          className="kt-night font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em]"
        />

        <div className="mt-12 grid gap-10 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <h2 className="kicker text-paper/60">Visit</h2>
            <address className="mt-4 text-[1.02rem] leading-relaxed text-paper/85">
              <a href={CCH.maps} className="inline-flex min-h-11 items-center hover:text-cch-sand" data-cursor="Map">
                {CCH.street}
                <br />
                {CCH.city}, {CCH.region} {CCH.zip}
              </a>
              <br />
              <a href={CCH.tel} className="inline-flex min-h-11 items-center hover:text-cch-sand" data-cursor="Call">
                {CCH.phone}
              </a>
            </address>
            <p className="mt-3 text-paper/70">{hoursInWords(hours)}</p>
          </div>

          <nav aria-label="Cafe">
            <h2 className="kicker text-paper/60">Cafe</h2>
            <ul className="mt-3 text-paper/85">
              <li><a href={orderUrl} className="inline-flex min-h-11 items-center hover:text-cch-sand" data-cursor="Order">Order ahead</a></li>
              <li><Link href="/menu" className="inline-flex min-h-11 items-center hover:text-cch-sand">Menu</Link></li>
              <li><Link href="/story" className="inline-flex min-h-11 items-center hover:text-cch-sand">Story</Link></li>
              <li><Link href="/visit" className="inline-flex min-h-11 items-center hover:text-cch-sand">Visit</Link></li>
              <li><a href={giftCardsUrl} className="inline-flex min-h-11 items-center hover:text-cch-sand">Gift cards</a></li>
              <li><a href={CCH.coffeeCart} className="inline-flex min-h-11 items-center hover:text-cch-sand">Coffee cart events</a></li>
            </ul>
          </nav>

          <nav aria-label="Shop">
            <h2 className="kicker text-paper/60">Shop</h2>
            <ul className="mt-3 text-paper/85">
              <li><a href={`${CCH.shop}/merch`} className="inline-flex min-h-11 items-center hover:text-cch-sand" data-cursor="Shop">CCH Merch</a></li>
              <li><a href={`${CCH.shop}/good-things-brewing`} className="inline-flex min-h-11 items-center hover:text-cch-sand" data-cursor="Shop">Coffee &amp; Matcha</a></li>
              <li><a href={`${CCH.shop}/track`} className="inline-flex min-h-11 items-center hover:text-cch-sand">Track an order</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="kicker text-paper/60">Say hello</h2>
            <ul className="mt-3 text-paper/85">
              <li><a href={`mailto:${CCH.email}`} className="inline-flex min-h-11 items-center break-all hover:text-cch-sand" data-cursor="Email">{CCH.email}</a></li>
              <li><a href={CCH.instagram} className="inline-flex min-h-11 items-center hover:text-cch-sand" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-paper/15 px-5 py-6 text-sm text-paper/60 sm:px-8">
        <span>© {new Date().getFullYear()} Calabasas Coffee House. All rights reserved.</span>
        <span className="flex gap-5">
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-paper">Terms</Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-paper">Privacy</Link>
        </span>
      </div>
    </footer>
  );
}
