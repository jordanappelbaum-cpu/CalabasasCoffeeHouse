/**
 * Text wordmark. The real CCH logo file was not available to this build, so
 * the name is set in the display face rather than redrawn by hand. Swap in
 * the brand's vector mark when the owners supply it.
 */
export function Wordmark({ className = '', sub }: { className?: string; sub?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em]">
        Calabasas Coffee House
      </span>
      {sub && <span className="kicker hidden text-[0.68rem] sm:inline">{sub}</span>}
    </span>
  );
}
