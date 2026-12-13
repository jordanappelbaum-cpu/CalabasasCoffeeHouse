'use client';

import { useEffect, useRef } from 'react';

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// Three soft wisps of value noise rising out of the cup mouth. uBend leans the
// column sideways (away from the pointer); uPuff widens and brightens it.
const FRAG = `
precision mediump float;
varying vec2 v;
uniform float uTime;
uniform float uBend;
uniform float uPuff;
uniform vec3 uColor;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int k = 0; k < 4; k++){ s += a * n(p); p *= 2.03; a *= 0.5; } return s; }
void main(){
  float y = v.y;
  float t = uTime * 0.32;
  // Bend grows with height, plus a slow natural sway.
  float sway = sin(y * 3.2 + uTime * 0.7) * 0.05 * y;
  float x = v.x - 0.5 - (uBend * y * y * 0.55) - sway;
  float width = mix(0.11, 0.30, y) * (1.0 + uPuff * 0.55);
  float column = smoothstep(width, 0.0, abs(x));
  float wisp = fbm(vec2(x * 5.0, y * 2.6 - t * 2.2));
  float strands = smoothstep(0.42, 0.78, fbm(vec2(x * 9.0 + wisp, y * 4.0 - t * 3.0)));
  float fade = smoothstep(0.0, 0.12, y) * smoothstep(1.0, 0.45, y);
  float a = column * strands * fade * (0.42 + uPuff * 0.12);
  gl_FragColor = vec4(uColor * a, a);
}`;

/**
 * A small WebGL wisp of steam over a cup. A fine pointer nearby pushes it
 * away; on touch, a tap puffs it. It starts after the page is idle so it
 * never competes with the hero image, pauses off screen, and is not mounted
 * at all under prefers-reduced-motion.
 */
export function Steam({ className = '', color = [0.42, 0.46, 0.5] }: { className?: string; color?: [number, number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let raf = 0;
    let visible = true;
    let cleanup = () => {};

    const start = () => {
      if (disposed) return;
      const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) return;
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uTime = gl.getUniformLocation(prog, 'uTime');
      const uBend = gl.getUniformLocation(prog, 'uBend');
      const uPuff = gl.getUniformLocation(prog, 'uPuff');
      gl.uniform3fv(gl.getUniformLocation(prog, 'uColor'), color);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const size = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const r = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.round(r.width * dpr));
        canvas.height = Math.max(1, Math.round(r.height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      size();

      let bend = 0;
      let bendTarget = 0;
      let puff = 0;
      const t0 = performance.now();
      const frame = () => {
        raf = 0;
        if (disposed || !visible || document.hidden) return;
        bend += (bendTarget - bend) * 0.06;
        puff *= 0.965;
        gl.uniform1f(uTime, (performance.now() - t0) / 1000);
        gl.uniform1f(uBend, bend);
        gl.uniform1f(uPuff, puff);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(frame);
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };

      const fine = window.matchMedia('(pointer: fine)').matches;
      const onMove = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.6;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const d = Math.hypot(dx, dy);
        const reach = Math.max(r.width, 160) * 1.4;
        // Push away from the pointer, harder when closer.
        bendTarget = d < reach ? -Math.sign(dx || 1) * (1 - d / reach) * 1.1 : 0;
      };
      const onTap = () => {
        puff = 1;
        bendTarget = (Math.random() - 0.5) * 0.6;
        setTimeout(() => (bendTarget = 0), 700);
      };
      if (fine) window.addEventListener('pointermove', onMove, { passive: true });
      const host = canvas.parentElement;
      host?.addEventListener('pointerdown', onTap);

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) kick();
      });
      io.observe(canvas);
      const onVis = () => kick();
      document.addEventListener('visibilitychange', onVis);
      window.addEventListener('resize', size);
      kick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener('pointermove', onMove);
        host?.removeEventListener('pointerdown', onTap);
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('resize', size);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    };

    // Never during the first load: start on the first interaction, or a few
    // seconds after load, whichever comes first.
    let begun = false;
    const go = () => {
      if (begun) return;
      begun = true;
      events.forEach((ev) => window.removeEventListener(ev, go));
      clearTimeout(timer);
      start();
    };
    const events = ['pointermove', 'pointerdown', 'scroll', 'keydown'] as const;
    events.forEach((ev) => window.addEventListener(ev, go, { passive: true, once: true }));
    const timer = window.setTimeout(go, 4500);

    return () => {
      disposed = true;
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, go));
      cleanup();
    };
  }, [color]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
