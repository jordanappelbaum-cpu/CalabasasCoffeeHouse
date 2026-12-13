/** Static imports of their photos, so next/image knows each size and can blur them up. */
import bagsLeather from '@/public/photos/bags-leather.jpg';
import blueHoodie from '@/public/photos/blue-hoodie.jpg';
import cchMug from '@/public/photos/cch-mug.png';
import communityPark from '@/public/photos/community-park.jpg';
import friendsMatcha from '@/public/photos/friends-matcha.jpg';
import goodThingsHoodie from '@/public/photos/good-things-hoodie.jpg';
import icedMatcha from '@/public/photos/iced-matcha.jpg';
import matchaShirts from '@/public/photos/matcha-shirts.jpg';
import merchHoodie from '@/public/photos/merch-hoodie.jpg';
import navyHat from '@/public/photos/navy-hat.jpg';
import shopShelf from '@/public/photos/shop-shelf.jpg';
import signJeanHat from '@/public/photos/sign-jean-hat.jpg';
import tote from '@/public/photos/tote.jpg';
import truckerHat from '@/public/photos/trucker-hat.jpg';

export const PHOTOS = {
  'bags-leather': bagsLeather,
  'blue-hoodie': blueHoodie,
  'cch-mug': cchMug,
  'community-park': communityPark,
  'friends-matcha': friendsMatcha,
  'good-things-hoodie': goodThingsHoodie,
  'iced-matcha': icedMatcha,
  'matcha-shirts': matchaShirts,
  'merch-hoodie': merchHoodie,
  'navy-hat': navyHat,
  'shop-shelf': shopShelf,
  'sign-jean-hat': signJeanHat,
  'tote': tote,
  'trucker-hat': truckerHat,
} as const;
