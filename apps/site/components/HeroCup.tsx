import Image from 'next/image';
import { PHOTOS } from '@/lib/photos';

/**
 * The CCH diner mug (their product photo, background removed) standing on the
 * top edge of a hero photo, inside that photo's parallax layer so the two move
 * as one.
 */
export function HeroCup({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute bottom-full right-[10%] z-10 w-[clamp(84px,11vw,170px)] select-none ${className}`}>
      <Image
        src={PHOTOS['cch-mug']}
              placeholder="blur"
        alt="The Calabasas Coffee House diner mug"
        width={616}
        height={568}
        sizes="170px"
        className="relative block h-auto w-full"
      />
    </div>
  );
}
