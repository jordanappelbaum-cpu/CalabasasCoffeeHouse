'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Controlled parallax. Children marked `data-depth="0.12"` drift against the
 * scroll by that fraction of the scene's height, clamped to the scene. Two
 * or three layers per scene, photographs only, never body text. Off under
 * reduced motion.
 */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const layers = root.querySelectorAll<HTMLElement>('[data-depth]');
    const ctx = gsap.context(() => {
      layers.forEach((layer) => {
        const depth = Math.max(-0.25, Math.min(0.25, Number(layer.dataset.depth) || 0));
        gsap.fromTo(
          layer,
          { yPercent: -depth * 50 },
          {
            yPercent: depth * 50,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
