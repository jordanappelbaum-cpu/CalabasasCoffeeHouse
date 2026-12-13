'use client';

import dynamic from 'next/dynamic';

/** Client-only, behind a same-size placeholder, so it costs the first paint nothing. */
const InsideCCH = dynamic(() => import('./InsideCCH').then((m) => m.InsideCCH), {
  ssr: false,
  loading: () => <section aria-label="Inside CCH" className="relative h-[620vh] bg-cch-night motion-reduce:h-auto" />,
});

export function LazyInsideCCH({ orderUrl }: { orderUrl: string }) {
  return <InsideCCH orderUrl={orderUrl} />;
}
