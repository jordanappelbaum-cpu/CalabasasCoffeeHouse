import { KineticType } from './KineticType';
import type { ReactNode } from 'react';

/** Inner-page opener: a kicker, a large statement h1, one supporting line. */
export function PageHead({ kicker, title, children }: { kicker: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pt-20">
      <p className="kicker">{kicker}</p>
      {typeof title === 'string' ? (
        <KineticType
          as="h1"
          hero
          text={title}
          className="kt-ink mt-5 max-w-[16ch] font-display text-[clamp(2.8rem,7.6vw,6.8rem)] leading-[0.93] tracking-[-0.03em]"
        />
      ) : (
        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.8rem,7.6vw,6.8rem)] leading-[0.93] tracking-[-0.03em] text-cch-night">
          {title}
        </h1>
      )}
      {children && <div className="mt-8 max-w-xl text-[1.15rem] leading-relaxed text-ink-soft">{children}</div>}
    </section>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
