'use client';

import { useEffect } from 'react';

/**
 * Marks each falling-letter headline in view once, so its letters drop in.
 * Also picks up headlines that mount later (client-only sections).
 */
export function KineticObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              for (const e of entries) {
                if (e.isIntersecting) {
                  e.target.classList.add('kt-on');
                  io!.unobserve(e.target);
                }
              }
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
          )
        : null;
    const scan = () => {
      document.querySelectorAll<HTMLElement>('.kt:not(.kt-hero):not(.kt-on)').forEach((e) => {
        if (seen.has(e)) return;
        seen.add(e);
        if (io) io.observe(e);
        else e.classList.add('kt-on');
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, []);
  return null;
}
