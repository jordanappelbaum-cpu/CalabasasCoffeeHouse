'use client';

import type { ReactNode } from 'react';

/**
 * Page hand-off. Used from each app's app/template.tsx, which Next re-mounts
 * on every navigation: a navy curtain lifts off the new page while the page
 * rises 14px into place, so a route change never hard-cuts. Both are pure CSS
 * (tokens.css) and switch off under reduced motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="cch-curtain" aria-hidden />
      <div className="cch-page-in">{children}</div>
    </>
  );
}
