'use client';

import dynamic from 'next/dynamic';
import { WhenNear } from './WhenNear';

const Placeholder = () => <section aria-label="Inside CCH" className="relative h-[620vh] bg-cch-night motion-reduce:h-auto" />;

/** Client-only, behind a same-size placeholder, so it costs the first paint nothing. */
const InsideCCH = dynamic(() => import('./InsideCCH').then((m) => m.InsideCCH), {
  ssr: false,
  loading: Placeholder,
});

export function LazyInsideCCH({ orderUrl }: { orderUrl: string }) {
  return (
    <WhenNear placeholder={<Placeholder />}>
      <InsideCCH orderUrl={orderUrl} />
    </WhenNear>
  );
}
