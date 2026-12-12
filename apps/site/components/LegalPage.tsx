import type { ReactNode } from 'react';

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="kicker">Last updated {updated}</p>
      <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none tracking-[-0.02em] text-cch-night">{title}</h1>
      <p className="slot mt-10">
        <strong>Draft for the owners to review.</strong>
        <span>It describes only what this website does. Have it checked before it goes live.</span>
      </p>
      <div className="mt-12 space-y-8 text-[1.1rem] leading-relaxed text-ink-soft [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:leading-tight [&_h2]:text-cch-night [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </article>
  );
}
