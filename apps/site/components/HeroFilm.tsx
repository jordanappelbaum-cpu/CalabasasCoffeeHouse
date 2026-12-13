'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The intro film: the grind-to-cup shot, speed-ramped to six seconds, played
 * once and held on the CCH mug. The poster (its first frame) is plain HTML
 * underneath, so the first paint is already the shot; the video fades in on
 * top of the identical frame. Reduced motion keeps the poster.
 */
export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const narrow = window.matchMedia('(max-aspect-ratio: 4/5)').matches || window.innerWidth < 640;
    v.src = narrow ? '/intro/intro-m.mp4' : '/intro/intro-d.mp4';
    const play = () => setOn(true);
    v.addEventListener('playing', play, { once: true });
    v.play().catch(() => {});
    return () => v.removeEventListener('playing', play);
  }, []);
  return (
    <video
      ref={ref}
      muted
      playsInline
      preload="auto"
      aria-hidden
      className={`absolute inset-0 h-full w-full object-cover object-[50%_80%] sm:object-center transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
