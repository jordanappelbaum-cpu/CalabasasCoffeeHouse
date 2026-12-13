/**
 * Their photos, by name. Plain public paths: next/image sizes them through
 * `fill` + `sizes` (or explicit width/height), and every slot reserves its
 * box in CSS, so nothing shifts while they load. A static import with a blur
 * placeholder was tried in round 3 and cost about 300 ms of mobile LCP.
 */
export const PHOTOS = {
  'bags-leather': '/photos/bags-leather.jpg',
  'blue-hoodie': '/photos/blue-hoodie.jpg',
  'cch-mug': '/photos/cch-mug.png',
  'community-park': '/photos/community-park.jpg',
  'friends-matcha': '/photos/friends-matcha.jpg',
  'good-things-hoodie': '/photos/good-things-hoodie.jpg',
  'iced-matcha': '/photos/iced-matcha.jpg',
  'matcha-shirts': '/photos/matcha-shirts.jpg',
  'merch-hoodie': '/photos/merch-hoodie.jpg',
  'navy-hat': '/photos/navy-hat.jpg',
  'shop-shelf': '/photos/shop-shelf.jpg',
  'sign-jean-hat': '/photos/sign-jean-hat.jpg',
  'tote': '/photos/tote.jpg',
  'trucker-hat': '/photos/trucker-hat.jpg',
} as const;
