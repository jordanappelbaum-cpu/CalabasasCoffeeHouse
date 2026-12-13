import type { ElementType } from 'react';

/**
 * Falling letters (round 4, technique borrowed from tikibeen1.com, look is
 * CCH's own): every letter drops into place with a small overshoot, set in
 * paper white with a hard stacked extrusion in CCH night and a sand edge.
 * Only ever used on a dark CCH ground (blue or night) so the white type
 * carries AA contrast on its own; the extrusion is decoration.
 *
 * `hero` plays on first paint with no JavaScript. Everything else waits for
 * KineticObserver to mark it in view. Reduced motion: letters simply sit.
 */
export function KineticType({
  text,
  as: Tag = 'h2',
  className = '',
  hero = false,
  id,
  delay,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  hero?: boolean;
  id?: string;
  /** Extra start delay in ms, so two headlines can fall in sequence. */
  delay?: number;
}) {
  let i = 0;
  const words = text.split(' ');
  return (
    <Tag
      id={id}
      aria-label={text}
      className={`kt ${hero ? 'kt-hero' : ''} ${className}`}
      style={delay != null ? ({ '--kt-d': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {words.map((w, wi) => [
        wi > 0 ? ' ' : null,
        <span key={wi} aria-hidden className="kt-w">
          {[...w].map((c) => {
            const n = i++;
            // Deterministic tilt per letter so server and client agree.
            const r = ((n * 37) % 13) - 6;
            return (
              <span key={n} className="kt-c" style={{ '--i': n, '--r': `${r}deg` } as React.CSSProperties}>
                {c}
              </span>
            );
          })}
        </span>,
      ])}
    </Tag>
  );
}
