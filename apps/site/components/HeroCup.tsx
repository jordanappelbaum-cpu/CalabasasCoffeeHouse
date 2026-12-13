import Image from 'next/image';
import { Steam } from './Steam';

/**
 * The CCH diner mug (their product photo, background removed) standing on the
 * top edge of a hero photo, inside that photo's parallax layer so the two move
 * as one. A WebGL wisp of steam rises from it; a tap on touch puffs it (the
 * Steam component listens on this wrapper).
 */
export function HeroCup({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute bottom-full right-[10%] z-10 w-[clamp(84px,11vw,170px)] select-none ${className}`}
      data-cursor="Blow"
    >
      <Steam className="absolute bottom-[72%] left-[-30%] h-[170%] w-[150%]" />
      <Image
        src="/photos/cch-mug.png"
        alt="The Calabasas Coffee House diner mug"
        width={616}
        height={568}
        sizes="170px"
        className="relative block h-auto w-full"
      />
    </div>
  );
}
