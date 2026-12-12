import Image from 'next/image';
import { Steam } from './Steam';

/**
 * The CCH diner mug (their product photo, background removed) standing in
 * front of the hero photo band, with a WebGL wisp of steam above it. A tap on
 * touch puffs the steam (the Steam component listens on this wrapper).
 */
export function HeroCup() {
  return (
    <div
      className="absolute -top-[clamp(70px,9vw,150px)] right-[5%] z-10 w-[clamp(92px,12vw,180px)] select-none sm:right-[3%]"
      data-depth="-0.22"
      data-cursor="Blow"
    >
      <Steam className="absolute bottom-[72%] left-[-30%] h-[170%] w-[150%]" />
      <Image
        src="/photos/cch-mug.png"
        alt="The Calabasas Coffee House diner mug"
        width={616}
        height={568}
        sizes="180px"
        className="relative h-auto w-full"
      />
    </div>
  );
}
