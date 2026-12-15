import Link from 'next/link';

export const metadata = { title: 'Not found' };

/**
 * Themed 404. The shop's own merch line answers: a page that is not here is
 * "sold out", and the way back is the shop.
 */
export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:py-28">
      <p
        aria-hidden
        className="font-display text-[clamp(8rem,26vw,20rem)] leading-[0.8] tracking-[-0.04em] text-cch-tint"
      >
        404
      </p>
      <div className="lg:pb-6">
        <p className="kicker">Sold out</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,3.8rem)] leading-none tracking-[-0.02em] text-cch-blue">
          This page isn&apos;t on the shelf
        </h1>
        <p className="mt-4 max-w-md text-[1.1rem] text-ink-soft">
          The link may be old, or the item has moved. Everything we sell is a tap away.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/merch" className="btn-primary" data-cursor="Shop">CCH Merch</Link>
          <Link href="/good-things-brewing" className="btn-secondary" data-cursor="Shop">Coffee &amp; Matcha</Link>
        </div>
      </div>
    </div>
  );
}
