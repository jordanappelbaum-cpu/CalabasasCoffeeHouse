'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Renders `placeholder` until the browser is idle after load and the block is
 * within two screens, then renders `children`. Keeps heavy client sections
 * (their code and GSAP) out of the first paint entirely.
 */
export function WhenNear({ children, placeholder }: { children: ReactNode; placeholder: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | null = null;
    const arm = () => {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setOn(true);
            io?.disconnect();
          }
        },
        { rootMargin: '200% 0px' },
      );
      io.observe(el);
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = () => (idle ? idle(arm, { timeout: 2500 }) : window.setTimeout(arm, 1200));
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    return () => {
      io?.disconnect();
      window.removeEventListener('load', later);
    };
  }, []);
  return <div ref={ref}>{on ? children : placeholder}</div>;
}
