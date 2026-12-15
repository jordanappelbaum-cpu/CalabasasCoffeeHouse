import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ContextCursor, MatchaEgg, BrandSprite } from '@cch/design';
import { brandFontVariables, ADOBE_FONTS_KIT } from '@cch/design/fonts';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shop.calabasascoffeehouse.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shop | Calabasas Coffee House',
    template: '%s | Calabasas Coffee House',
  },
  description:
    'Hats, hoodies, tees and drinkware from Calabasas Coffee House. Shipped from Calabasas, California.',
  openGraph: {
    type: 'website',
    siteName: 'Calabasas Coffee House',
    locale: 'en_US',
    images: [{ url: '/photos/shop-shelf.jpg', width: 1536, height: 2048 }],
  },
  twitter: { card: 'summary_large_image' },
  // The cafe site is the canonical brand home; this is the shop.
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = { themeColor: '#f7f1ea' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brandFontVariables}>
      {ADOBE_FONTS_KIT && (
        <head>
          {/* Adobe Fonts kit: Aktiv Grotesk + IvyPresto Display (see packages/design/src/fonts.ts). */}
          <link rel="stylesheet" href={`https://use.typekit.net/${ADOBE_FONTS_KIT}.css`} />
        </head>
      )}
      <body className="flex min-h-screen flex-col">
        <BrandSprite />
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-cch-blue focus:px-4 focus:py-2 focus:text-paper"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <ContextCursor />
          <MatchaEgg href="/products/cch-matcha-tins" />
        </CartProvider>
      </body>
    </html>
  );
}
