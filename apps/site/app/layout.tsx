import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ContextCursor, MatchaEgg, CCH, BrandSprite } from '@cch/design';
import { brandFontVariables, ADOBE_FONTS_KIT } from '@cch/design/fonts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getSettings } from '@/lib/data';
import { cafeGraph, SITE_URL } from '@/lib/schema';
import { CafeClock } from '@/components/CafeClock';
import { KineticObserver } from '@/components/KineticObserver';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Calabasas Coffee House | Specialty coffee & ceremonial matcha in Calabasas',
    template: '%s | Calabasas Coffee House',
  },
  description:
    'Specialty coffee and ceremonial matcha on Park Sorrento in Calabasas, CA. Open 7am to 4pm daily. Order ahead online.',
  openGraph: {
    type: 'website',
    siteName: 'Calabasas Coffee House',
    locale: 'en_US',
    images: [{ url: '/og/og-home.jpg', width: 1200, height: 630, alt: 'Specialty coffee and ceremonial matcha in Calabasas' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og/og-home.jpg'] },
};

export const viewport: Viewport = { themeColor: '#f7f1ea' };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en" className={brandFontVariables}>
      {ADOBE_FONTS_KIT && (
        <head>
          {/* Adobe Fonts kit: Aktiv Grotesk + IvyPresto Display (see packages/design/src/fonts.ts). */}
          <link rel="stylesheet" href={`https://use.typekit.net/${ADOBE_FONTS_KIT}.css`} />
        </head>
      )}
      <body className="flex min-h-screen flex-col">
        {/* Before first paint: lets below-fold headlines start lowered, ready to rise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('kt-js')" }} />
        <BrandSprite />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-cch-blue focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <CafeClock hours={settings.store_hours}>
          <Header orderUrl={settings.toast_order_base_url} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer
            hours={settings.store_hours}
            orderUrl={settings.toast_order_base_url}
            giftCardsUrl={settings.gift_cards_url}
          />
        </CafeClock>
        <KineticObserver />
        <ContextCursor />
        <MatchaEgg href={`${CCH.shop}/products/cch-matcha-tins`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cafeGraph(settings.store_hours, settings.toast_order_base_url)),
          }}
        />
      </body>
    </html>
  );
}
