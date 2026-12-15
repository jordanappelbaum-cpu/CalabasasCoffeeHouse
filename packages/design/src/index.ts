export { Magnetic } from './Magnetic';
export { ContextCursor } from './Cursor';
export { Reveal } from './Reveal';
export { PageTransition } from './Transition';
export { MatchaEgg } from './EasterEgg';
export { Wordmark, Monogram, BrandSprite, WORDMARK_RATIO, MONOGRAM_RATIO } from './Logo';
export { Parallax } from './Parallax';

/** Real links, from site_settings in the shop's Supabase project. */
export const CCH = {
  name: 'Calabasas Coffee House',
  site: 'https://calabasascoffeehouse.com',
  shop: 'https://shop.calabasascoffeehouse.com',
  order: 'https://calabasascoffeehouse.com/order/calabasas-coffee-house-23500-park-sorrento-a3',
  giftCards: 'https://calabasascoffeehouse.com/gift-cards',
  coffeeCart: 'https://calabasascoffeehouse.com/coffee-cart',
  instagram: 'https://www.instagram.com/calabasascoffeehouse/',
  phone: '(747) 263-7008',
  tel: 'tel:+17472637008',
  email: 'info@calabasascoffeehouse.com',
  street: '23500 Park Sorrento, A3',
  city: 'Calabasas',
  region: 'CA',
  zip: '91302',
  maps: 'https://maps.apple.com/?address=23500%20Park%20Sorrento%2C%20Calabasas%2C%20CA%2091302&q=Calabasas%20Coffee%20House',
  googleMaps: 'https://www.google.com/maps/search/?api=1&query=Calabasas+Coffee+House+23500+Park+Sorrento+Calabasas+CA',
} as const;
