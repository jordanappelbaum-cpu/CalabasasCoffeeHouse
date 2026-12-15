import Link from 'next/link';

export const metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-end lg:py-28">
      <p aria-hidden className="font-display text-[clamp(8rem,26vw,20rem)] leading-[0.8] tracking-[-0.04em] text-cch-tint">
        404
      </p>
      <div className="lg:pb-6">
        <p className="kicker">Empty cup</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,3.8rem)] leading-none tracking-[-0.02em] text-cch-blue">
          Nothing poured at this address
        </h1>
        <p className="mt-4 max-w-md text-[1.1rem] text-ink-soft">The link may be old. The menu and the way to us are right here.</p>
        <div className="btn-row mt-9 flex flex-wrap gap-3">
          <Link href="/menu" className="btn-primary" data-cursor="Open">Menu</Link>
          <Link href="/visit" className="btn-secondary" data-cursor="Open">Visit</Link>
        </div>
      </div>
    </div>
  );
}
