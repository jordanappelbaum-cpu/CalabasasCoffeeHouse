'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Magnetic wrapper for a primary CTA. Within `radius` px of the element the
 * shell drifts toward the pointer (max `strength` px) and the label inside
 * drifts about half as far, then both spring back. Fine pointers only, and
 * off entirely under prefers-reduced-motion.
 */
export function Magnetic({
  children,
  radius = 80,
  strength = 8,
  className,
}: {
  children: ReactNode;
  radius?: number;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    const inner = el.firstElementChild as HTMLElement | null;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (inner) {
        const label = inner.querySelector<HTMLElement>('[data-magnetic-label]');
        if (label) label.style.transform = `translate3d(${(x * 0.5).toFixed(2)}px, ${(y * 0.5).toFixed(2)}px, 0)`;
      }
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const reach = radius + Math.max(r.width, r.height) / 2;
      const d = Math.hypot(dx, dy);
      if (d < reach) {
        const pull = 1 - d / reach;
        tx = (dx / reach) * strength * 2 * pull;
        ty = (dy / reach) * strength * 2 * pull;
        tx = Math.max(-strength, Math.min(strength, tx));
        ty = Math.max(-strength, Math.min(strength, ty));
      } else {
        tx = 0;
        ty = 0;
      }
      kick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [radius, strength]);

  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex', willChange: 'transform' }}>
      {children}
    </span>
  );
}
