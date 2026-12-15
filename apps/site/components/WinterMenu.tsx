import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@cch/design';
import { OrderButton } from './OrderButton';
import { KineticType } from './KineticType';
import { WINTER_MENU } from '@/lib/menu';
import { PHOTOS } from '@/lib/photos';

/** The current seasonal menu, as the shop announced it on Instagram. */
export function WinterMenu({ orderUrl, withLink = true }: { orderUrl: string; withLink?: boolean }) {
  return (
    <section className="border-y border-line text-cch-blue">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:py-32">
        <Reveal>
          <p className="kicker" data-reveal>
            Winter menu
          </p>
          <ul className="mt-8 border-t border-cch-blue">
            {WINTER_MENU.drinks.map((d) => (
              <li key={d} className="border-b border-line py-4">
                <KineticType
                  as="span"
                  text={d}
                  className="block font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[1] tracking-[-0.02em]"
                />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[1.15rem] text-ink-soft" data-reveal>
            {WINTER_MENU.note}
          </p>
          <div className="btn-row mt-10 flex flex-wrap items-center gap-4" data-reveal>
            <OrderButton href={orderUrl} className="btn-primary" label="Order the winter menu" />
            {withLink && (
              <Link href="/menu" className="nav-link px-2 py-2 text-cch-blue underline decoration-line decoration-1 underline-offset-[6px] hover:decoration-cch-blue">
                The full menu
              </Link>
            )}
          </div>
          <p className="mt-8 text-sm text-ink-soft" data-reveal>
            As announced on{' '}
            <a href={WINTER_MENU.source} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              our Instagram
            </a>
            , {WINTER_MENU.posted}.
          </p>
        </Reveal>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden lg:max-w-none">
          <Image
            src={PHOTOS['iced-matcha']}
            alt="An iced matcha in a CCH cup, with the line You had me at matcha"
            fill
            sizes="(max-width: 1024px) 90vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
