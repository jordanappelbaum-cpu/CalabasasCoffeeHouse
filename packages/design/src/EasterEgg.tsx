'use client';

import { useEffect, useState } from 'react';

/**
 * Easter egg, in the brand's own words. Type "matcha" anywhere outside a text
 * field and the "You had me at matcha" line (their shirt and hat) answers.
 * Also leaves a note in the console for whoever opens dev tools.
 */
export function MatchaEgg({ href }: { href: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(
      '%cCCH%c  Built on community, fueled by coffee. Type "matcha" on the page.',
      'font:600 18px sans-serif;letter-spacing:0.2em;color:#455766',
      'font:14px sans-serif;color:#455766'
    );
    let buffer = '';
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-6);
      if (buffer === 'matcha') setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 7000);
    return () => clearTimeout(t);
  }, [open]);

  if (!open) return null;
  return (
    <div className="cch-toast" role="status">
      <span className="font-display text-[1.15rem]">You had me at matcha.</span>
      <a href={href} className="kicker text-paper underline underline-offset-4" data-cursor="Shop">
        The tins
      </a>
    </div>
  );
}
