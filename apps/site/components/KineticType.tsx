import type { ElementType } from 'react';

/**
 * Headline reveal. The whole line rises out of its own baseline once, the way
 * a label is pulled up out of a sleeve: one move per headline, never letter by
 * letter. Set in the page's own colour (blue on off-white, off-white on blue).
 *
 * `hero` plays on first paint with no JavaScript. Everything else waits for
 * KineticObserver to mark it in view. Reduced motion: the text simply sits.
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
  /** Extra start delay in ms, so two headlines can rise in sequence. */
  delay?: number;
}) {
  return (
    <Tag
      id={id}
      className={`kt ${hero ? 'kt-hero' : ''} ${className}`}
      style={delay != null ? ({ '--kt-d': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      <span className="kt-in">{text}</span>
    </Tag>
  );
}
