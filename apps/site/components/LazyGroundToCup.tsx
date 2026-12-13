'use client';

import dynamic from 'next/dynamic';
import { FilmStills } from './FilmStills';

/**
 * The film is not part of the first render: it loads in the browser, so the
 * hero's first paint carries none of its scroll code. The placeholder is the
 * same box as the film section (and, under reduced motion, the same stills
 * with their alt text in the server HTML), so nothing shifts when it mounts.
 */
const GroundToCup = dynamic(() => import('./GroundToCup').then((m) => m.GroundToCup), {
  ssr: false,
  loading: () => (
    <section
      aria-label="From the grinder to the cup"
      className="relative h-[440vh] bg-cch-night motion-reduce:h-auto motion-reduce:bg-transparent"
    >
      <FilmStills />
    </section>
  ),
});

export function LazyGroundToCup() {
  return <GroundToCup />;
}
