import { Reveal } from '@cch/design';
import { TOAST_MENU, TOAST_MENU_SOURCE } from '@/lib/toastMenu';

/** The everyday menu, from the shop's Toast order page. */
export function FullMenu({ orderUrl }: { orderUrl: string }) {
  return (
    <section id="menu" aria-labelledby="menu-title" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-cch-night/80 pb-5">
        <h2 id="menu-title" className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-none tracking-[-0.02em] text-cch-night">
          The menu
        </h2>
        <a
          href={orderUrl || TOAST_MENU_SOURCE}
          className="text-[0.98rem] text-ink-soft underline decoration-line decoration-2 underline-offset-[6px] hover:text-cch-night hover:decoration-cch-night"
          data-cursor="Order"
        >
          Prices and availability on our order page
        </a>
      </div>

      <nav aria-label="Menu sections" className="mt-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.98rem]">
          {TOAST_MENU.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex min-h-11 items-center text-ink-soft hover:text-cch-night">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 gap-x-16 lg:columns-2">
        {TOAST_MENU.map((s) => (
          <Reveal key={s.id} as="section" className="mb-14 break-inside-avoid">
            <h3
              id={s.id}
              data-reveal
              className="scroll-mt-28 border-b border-line pb-3 font-display text-[1.9rem] leading-none text-cch-night"
            >
              {s.name}
            </h3>
            <ul>
              {s.items.map((i) => (
                <li key={i.name} data-reveal className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-line py-3.5">
                  <span className="text-[1.08rem] font-semibold text-ink">{i.name}</span>
                  <span className="text-[1.05rem] tabular-nums text-ink">{i.price ? `$${i.price}` : ''}</span>
                  {i.desc && <span className="col-span-2 mt-0.5 text-[0.98rem] leading-snug text-ink-soft">{i.desc}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
