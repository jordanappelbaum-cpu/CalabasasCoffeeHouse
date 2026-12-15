import path from 'node:path';

/**
 * The cafe site: calabasascoffeehouse.com (today on Toast Sites).
 *
 * Ordering stays on Toast. This app is the brand front door: menu, story,
 * visit, and every Order button hands off to the Toast ordering URL stored in
 * site_settings. It reads the same Supabase project as the shop and the app,
 * read-only, with the public anon key.
 */
const SUPABASE = 'https://qthptztogfcufabviyrx.supabase.co';

/** Adobe Fonts kit (Aktiv Grotesk, IvyPresto Display): see packages/design/src/fonts.ts. */
const TYPEKIT = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT ? ' https://use.typekit.net https://p.typekit.net' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(import.meta.dirname, '../../'),
  transpilePackages: ['@cch/shared', '@cch/design'],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              `img-src 'self' data: ${SUPABASE}`,
              `style-src 'self' 'unsafe-inline'${TYPEKIT}`,
              `connect-src 'self' ${SUPABASE}`,
              `font-src 'self' data:${TYPEKIT}`,
            ].join('; '),
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/markdown; charset=utf-8' }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qthptztogfcufabviyrx.supabase.co',
        pathname: '/storage/v1/object/public/merch/**',
      },
    ],
  },
};
export default nextConfig;
