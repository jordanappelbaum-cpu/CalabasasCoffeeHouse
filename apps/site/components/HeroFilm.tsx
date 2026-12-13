'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The intro film: the grind-to-cup shot, speed-ramped to six seconds, played
 * once and held on the CCH mug. The poster (its first frame) is plain HTML
 * underneath, so the first paint is already the shot. The video decodes off
 * screen and each frame is painted onto a canvas laid over the identical
 * poster. Reduced motion keeps the poster.
 */
export function HeroFilm() {
  const vRef = useRef<HTMLVideoElement>(null);
  const cRef = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = vRef.current;
    const c = cRef.current;
    if (!v || !c) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const narrow = window.matchMedia('(max-aspect-ratio: 4/5)').matches || window.innerWidth < 640;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    let stop = false;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
    };
    // Same framing as the poster underneath (object-cover, phone biased low).
    const paint = () => {
      if (!v.videoWidth) return;
      const s = Math.max(c.width / v.videoWidth, c.height / v.videoHeight);
      const w = v.videoWidth * s;
      const h = v.videoHeight * s;
      const y = narrow ? (c.height - h) * 0.8 : (c.height - h) / 2;
      ctx.drawImage(v, (c.width - w) / 2, y, w, h);
    };
    let flared = false;
    const loop = () => {
      if (stop) return;
      paint();
      // The beans reach the lens about half a second in: flare the light then.
      if (!flared && v.currentTime > 0.42) {
        flared = true;
        document.getElementById('intro')?.setAttribute('data-flare', '');
      }
      const vf = v as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number };
      if (vf.requestVideoFrameCallback) vf.requestVideoFrameCallback(loop);
      else if (!v.ended) requestAnimationFrame(loop);
    };
    size();
    window.addEventListener('resize', () => { size(); paint(); });
    const playing = () => {
      setOn(true);
      loop();
    };
    v.addEventListener('playing', playing, { once: true });
    const ended = () => {
      paint();
      document.getElementById('intro')?.setAttribute('data-film-end', '');
    };
    v.addEventListener('ended', ended);
    // The film starts once the page has loaded and the name has begun to
    // fall (about half a second in); until then the identical poster holds.
    let timer = 0;
    const start = () => {
      const wait = Math.max(0, 450 - performance.now());
      timer = window.setTimeout(() => {
        v.src = narrow ? '/intro/intro-m.mp4' : '/intro/intro-d.mp4';
        v.play().catch(() => {});
      }, wait);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      stop = true;
      v.removeEventListener('playing', playing);
      window.removeEventListener('load', start);
      clearTimeout(timer);
    };
  }, []);
  return (
    <>
      <video ref={vRef} muted playsInline preload="none" aria-hidden tabIndex={-1} className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0" />
      <canvas
        ref={cRef}
        aria-hidden
        className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  );
}
