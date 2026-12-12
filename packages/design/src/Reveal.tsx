'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Staggered scroll reveal. Every direct child marked `data-reveal` enters one
 * after another (60ms apart) when the group reaches 85% of the viewport. The
 * shared timing (0.9s, expo out, 60ms stagger) is the same across both sites
 * so the whole system moves with one rhythm. Reduced motion: no movement,
 * content simply present.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  y = 28,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.set(items, { autoAlpha: 0, y });
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.06,
            overwrite: true,
          }),
      });
    }, root);
    return () => ctx.revert();
  }, [y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
