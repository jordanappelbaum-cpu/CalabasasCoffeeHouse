import { CCH } from '@cch/design';

const CAFE = 'https://calabasascoffeehouse.com';

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-cch-night text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <p className="font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-paper">
          Calabasas Coffee House
        </p>

        <div className="mt-12 grid gap-10 border-t border-paper/15 pt-10 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <address className="text-[1.02rem] leading-relaxed text-paper/80">
              23500 Park Sorrento, A3
              <br />
              Calabasas, CA 91302
              <br />
              <a href="tel:+17472637008" className="inline-flex min-h-11 items-center text-paper hover:text-matcha-soft" data-cursor="Call">
                (747) 263-7008
              </a>
            </address>
          </div>

          <nav aria-label="Shop">
            <h2 className="kicker text-paper/60">Shop</h2>
            <ul className="mt-3 text-paper/85">
              <li><a href="/merch" className="inline-flex min-h-11 items-center hover:text-matcha-soft">CCH Merch</a></li>
              <li><a href="/good-things-brewing" className="inline-flex min-h-11 items-center hover:text-matcha-soft">Good Things Brewing</a></li>
              <li><a href="/track" className="inline-flex min-h-11 items-center hover:text-matcha-soft">Track your order</a></li>
              <li><a href="/shipping-returns" className="inline-flex min-h-11 items-center hover:text-matcha-soft">Shipping &amp; returns</a></li>
              <li>
                <a href="mailto:info@calabasascoffeehouse.com" className="inline-flex min-h-11 items-center hover:text-matcha-soft" data-cursor="Email">
                  info@calabasascoffeehouse.com
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Cafe">
            <h2 className="kicker text-paper/60">Cafe</h2>
            <ul className="mt-3 text-paper/85">
              <li><a href={CAFE} className="inline-flex min-h-11 items-center hover:text-matcha-soft">Home</a></li>
              <li><a href={CCH.order} className="inline-flex min-h-11 items-center hover:text-matcha-soft" data-cursor="Order">Order online</a></li>
              <li><a href={`${CAFE}/coffee-cart`} className="inline-flex min-h-11 items-center hover:text-matcha-soft">Coffee cart events</a></li>
              <li>
                <a
                  href="https://www.instagram.com/calabasascoffeehouse/"
                  className="inline-flex min-h-11 items-center hover:text-matcha-soft"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-paper/15 px-5 py-6 text-sm text-paper/60 sm:px-8">
        © {new Date().getFullYear()} Calabasas Coffee House. All rights reserved.
      </div>
    </footer>
  );
}
