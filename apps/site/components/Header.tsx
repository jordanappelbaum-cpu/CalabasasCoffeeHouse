import Link from 'next/link';
import { CCH, Magnetic, Wordmark } from '@cch/design';

const LINKS = [
  { href: '/menu', label: 'Menu' },
  { href: '/story', label: 'Story' },
  { href: '/visit', label: 'Visit' },
];

export function Header({ orderUrl }: { orderUrl: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cch-cream/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="text-cch-night" aria-label="Calabasas Coffee House, home">
          <span className="font-display text-[1.6rem] leading-none sm:hidden">CCH</span>
          <span className="hidden sm:inline">
            <Wordmark />
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 text-[1rem] md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center px-3 text-ink hover:text-cch-blue">
              {l.label}
            </Link>
          ))}
          <a href={CCH.shop} className="inline-flex min-h-11 items-center px-3 text-ink hover:text-cch-blue" data-cursor="Shop">
            Shop
          </a>
          <Magnetic className="ml-2">
            <a href={orderUrl} className="btn-primary min-h-11 py-2.5" data-cursor="Order">
              <span data-magnetic-label>Order ahead</span>
            </a>
          </Magnetic>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a href={orderUrl} className="btn-primary min-h-11 px-4 py-2" data-cursor="Order">
            Order
          </a>
          <details className="group relative">
            <summary className="flex min-h-11 cursor-pointer list-none items-center border border-ink px-4 text-[0.98rem] font-semibold [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(86vw,20rem)] border border-line bg-paper p-2"
            >
              {LINKS.concat([{ href: CCH.shop, label: 'Shop merch & coffee' }]).map((l) => (
                <a key={l.href} href={l.href} className="block px-4 py-3 font-display text-[1.6rem] leading-tight text-cch-night">
                  {l.label}
                </a>
              ))}
              <a href={CCH.tel} className="block border-t border-line px-4 py-3 text-ink-soft">
                Call {CCH.phone}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
