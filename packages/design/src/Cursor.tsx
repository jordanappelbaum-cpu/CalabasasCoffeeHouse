'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Context cursor. A small dot that follows the pointer and grows into a
 * labelled disc over anything carrying `data-cursor="Label"`, so the cursor
 * says what a click will do (Order, Call, Map, View, Add). Hidden over text
 * fields, where the native caret matters. Fine pointers only: touch devices
 * never mount it, and the native cursor stays everywhere.
 */
export function ContextCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // A new page means the element under the pointer is gone: drop the label
  // until the pointer moves again, so a stale "View" never sits over content.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.label = '';
    const span = el.querySelector('span');
    if (span) span.textContent = '';
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let x = -100;
    let y = -100;
    let cx = -100;
    let cy = -100;
    let raf = 0;
    const span = el.querySelector('span')!;

    const loop = () => {
      cx += (x - cx) * (calm ? 1 : 0.22);
      cy += (y - cy) * (calm ? 1 : 0.22);
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.dataset.visible = 'true';
      const t = e.target as HTMLElement | null;
      const field = t?.closest('input, textarea, select, [contenteditable="true"], iframe');
      el.dataset.hidden = field ? 'true' : 'false';
      const host = t?.closest<HTMLElement>('[data-cursor]');
      const label = host?.dataset.cursor ?? '';
      if (el.dataset.label !== label) {
        el.dataset.label = label;
        span.textContent = label;
      }
    };
    const onLeave = () => {
      el.dataset.visible = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="cch-cursor" aria-hidden data-visible="false" data-label="">
      <span />
    </div>
  );
}
