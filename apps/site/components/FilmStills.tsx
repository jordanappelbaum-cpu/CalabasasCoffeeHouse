import Image from 'next/image';

/** Catalog lines over the film (FACTS.md). Shared with the stills fallback. */
const STILL_LINES = [
  'USDA Certified Organic',
  'Third party tested for mold, pesticides and heavy metals',
  'Locally roasted in small batches',
  'Roasted and blended to our specification by people who do it better than we could.',
];
const STILLS = [
  { src: '/film/still-1.webp', alt: 'A coffee seedling pushing up through dark wet soil' },
  { src: '/film/still-2.webp', alt: 'A coffee branch with cherries ripening from green to red' },
  { src: '/film/still-3.webp', alt: 'A ripe coffee cherry split open, showing its two beans' },
  { src: '/film/still-4.webp', alt: 'Coffee beans turning brown in a drum roaster' },
  { src: '/film/still-5.webp', alt: 'Roasted coffee falling into the Calabasas Coffee House mug' },
];

/**
 * The five film keyframes as stills, shown only under reduced motion. It is
 * server-rendered markup (alts in the HTML) and identical in the placeholder
 * and the live film, so nothing reflows when the film mounts.
 */
export function FilmStills() {
  return (
    <div className="mx-auto hidden max-w-7xl px-5 py-24 sm:px-8 motion-reduce:block">
      <p className="kicker">The coffee</p>
      <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
        {STILLS.map((p, i) => (
          <li key={p.src} className={`relative aspect-[4/5] overflow-hidden bg-oat ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover" />
          </li>
        ))}
      </ol>
      <ul className="mt-8 grid gap-2 text-[1.08rem] text-ink-soft sm:grid-cols-2">
        {STILL_LINES.map((l) => (
          <li key={l} className="border-t border-line pt-3">{l}</li>
        ))}
      </ul>
    </div>
  );
}
