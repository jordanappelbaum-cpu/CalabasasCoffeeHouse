'use client';

import dynamic from 'next/dynamic';

/**
 * The film is not part of the first render: it loads in the browser, so the
 * hero's first paint carries none of its markup or scroll code. The
 * placeholder holds exactly the same box, so nothing shifts when it arrives.
 */
const GroundToCup = dynamic(() => import('./GroundToCup').then((m) => m.GroundToCup), {
  ssr: false,
  loading: () => (
    <section
      aria-label="From the ground to the cup"
      className="relative h-[420vh] bg-cch-night motion-reduce:h-[60vh] motion-reduce:bg-transparent"
    />
  ),
});

export function LazyGroundToCup() {
  return <GroundToCup />;
}
