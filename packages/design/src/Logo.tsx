import { MONOGRAM, WORDMARK } from './logoPaths';

/**
 * The official logo, drawn once per page as an inline sprite and reused by
 * reference, so it costs one copy of the paths however often it appears and
 * always takes the colour of the text around it (blue on off-white, off-white
 * on blue). Two parts, per the brand guidelines: the primary wordmark
 * (CALABASAS / COFFEE / HOUSE) and the CCH monogram.
 */
export function BrandSprite() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <symbol id="cch-wordmark" viewBox={WORDMARK.viewBox}>
          {WORDMARK.paths.map((d, i) => (
            <path key={i} d={d} fill="currentColor" />
          ))}
        </symbol>
        <symbol id="cch-monogram" viewBox={MONOGRAM.viewBox}>
          {MONOGRAM.paths.map((d, i) => (
            <path key={i} d={d} fill="currentColor" />
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

const size = (vb: string) => {
  const [, , w, h] = vb.split(/\s+/).map(Number);
  return { w, h };
};
const WM = size(WORDMARK.viewBox);
const MG = size(MONOGRAM.viewBox);
export const WORDMARK_RATIO = WM.w / WM.h;
export const MONOGRAM_RATIO = MG.w / MG.h;

/** Primary wordmark. Size it by height (or width) with a class. */
export function Wordmark({ className = '', title = 'Calabasas Coffee House' }: { className?: string; title?: string | null }) {
  return (
    <svg
      viewBox={`0 0 ${WM.w} ${WM.h}`}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      style={{ aspectRatio: String(WORDMARK_RATIO) }}
    >
      <use href="#cch-wordmark" width={WM.w} height={WM.h} />
    </svg>
  );
}

/** CCH monogram. */
export function Monogram({ className = '', title = 'CCH' }: { className?: string; title?: string | null }) {
  return (
    <svg
      viewBox={`0 0 ${MG.w} ${MG.h}`}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      style={{ aspectRatio: String(MONOGRAM_RATIO) }}
    >
      <use href="#cch-monogram" width={MG.w} height={MG.h} />
    </svg>
  );
}
