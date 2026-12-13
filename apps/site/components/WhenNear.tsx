'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Renders `placeholder` until the browser is first idle after load, then
 * renders `children`. Keeps heavy client sections
 * (their code and GSAP) out of the first paint entirely.
 */
export function WhenNear({ children, placeholder }: { children: ReactNode; placeholder: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Mount on the first idle moment after load, so the section's code is
    // parsed while nothing is moving; its frames still load only when near.
    const arm = () => setOn(true);
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = () => (idle ? idle(arm, { timeout: 2000 }) : window.setTimeout(arm, 1200));
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    return () => {
      window.removeEventListener('load', later);
    };
  }, []);
  return <div ref={ref}>{on ? children : placeholder}</div>;
}
