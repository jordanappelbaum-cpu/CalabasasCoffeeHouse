import { CCH } from '@cch/design';
import type { StoreHours } from '@cch/shared';

export const SITE_URL = process.env.NEXT_PUBLIC_CAFE_URL ?? 'https://calabasascoffeehouse.com';
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * One JSON-LD @graph for the cafe, built only from facts the business itself
 * publishes: name, address and phone from the shop footer and site_settings,
 * hours from site_settings, Instagram from their own links.
 */
export function cafeGraph(hours: StoreHours, orderUrl: string) {
  const org = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CafeOrCoffeeShop',
        '@id': org,
        name: CCH.name,
        alternateName: 'CCH',
        url: SITE_URL,
        image: `${SITE_URL}/photos/friends-matcha.jpg`,
        telephone: '+1-747-263-7008',
        email: CCH.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CCH.street,
          addressLocality: CCH.city,
          addressRegion: CCH.region,
          postalCode: CCH.zip,
          addressCountry: 'US',
        },
        servesCuisine: ['Coffee', 'Matcha'],
        openingHoursSpecification: hours.weekly
          .filter((d) => !d.closed)
          .map((d) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: `https://schema.org/${DAYS[d.dow]}`,
            opens: d.open,
            closes: d.close,
          })),
        potentialAction: { '@type': 'OrderAction', target: orderUrl },
        sameAs: [CCH.instagram, CCH.shop],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: CCH.name,
        publisher: { '@id': org },
      },
    ],
  };
}

export function breadcrumb(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
