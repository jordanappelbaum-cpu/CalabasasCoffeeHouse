import Link from 'next/link';
import { CCH, Monogram, Wordmark } from '@cch/design';
import { OrderButton } from './OrderButton';

const LINKS = [
  { href: '/menu', label: 'Menu' },
  { href: '/story', label: 'Story' },
  { href: '/visit', label: 'Visit' },
];

/**
 * The official logo top left, as it sits on the pastry bag: the stacked
 * wordmark on wide screens, the CCH monogram on phones. Nav in the logo
 * voice (Teachers caps, tracking 200).
 */
export function Header({ orderUrl }: { orderUrl: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cch-offwhite">
      <div className="mx-auto flex h-[4.3rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center text-cch-blue" aria-label="Calabasas Coffee House, home">
          <Monogram title={null} className="h-[1.3rem] w-auto sm:hidden" />
          <Wordmark title={null} className="hidden h-[2.55rem] w-auto sm:block" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link inline-flex min-h-11 items-center px-3 text-cch-blue underline-offset-[6px] hover:underline">
              {l.label}
            </Link>
          ))}
          <a href={CCH.shop} className="nav-link inline-flex min-h-11 items-center px-3 text-cch-blue underline-offset-[6px] hover:underline" data-cursor="Shop">
            Shop
          </a>
          <span className="ml-3">
            <OrderButton href={orderUrl} className="btn-primary min-h-11 py-2.5" compact />
          </span>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <OrderButton href={orderUrl} label="Order" className="btn-primary min-h-11 px-4 py-2" magnetic={false} compact />
          <details className="group relative">
            <summary className="nav-link flex min-h-11 cursor-pointer list-none items-center border border-cch-blue px-4 text-cch-blue [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(86vw,20rem)] border border-line bg-cch-offwhite p-2"
            >
              {LINKS.concat([{ href: CCH.shop, label: 'Shop merch & coffee' }]).map((l) => (
                <a key={l.href} href={l.href} className="block px-4 py-3 font-display text-[1.5rem] leading-tight text-cch-blue">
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
