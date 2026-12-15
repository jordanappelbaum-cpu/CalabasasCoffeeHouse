import path from 'node:path';

/** Adobe Fonts kit (Aktiv Grotesk, IvyPresto Display): see packages/design/src/fonts.ts. */
const TYPEKIT = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT ? ' https://use.typekit.net https://p.typekit.net' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the workspace root. Without this Next walks up and finds the stray
  // package-lock.json in the home directory, which breaks Netlify's file tracing.
  outputFileTracingRoot: path.join(import.meta.dirname, '../../'),
  // The shared package is TypeScript source, not a build artifact.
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
              // Stripe.js must load and run for checkout.
              "script-src 'self' 'unsafe-inline' https://js.stripe.com",
              "frame-src https://js.stripe.com https://hooks.stripe.com",
              "img-src 'self' data: https://qthptztogfcufabviyrx.supabase.co",
              `style-src 'self' 'unsafe-inline'${TYPEKIT}`,
              "connect-src 'self' https://qthptztogfcufabviyrx.supabase.co https://api.stripe.com",
              `font-src 'self' data:${TYPEKIT}`,
            ].join('; '),
          },
        ],
      },
    ];
  },
  images: {
    // Netlify's IPX optimiser has a broken sharp/libvips on this build image,
    // so route through Netlify Image CDN via a custom loader instead.
    // A preview built off Netlify (a Vercel preview of a redesign branch)
    // sets NEXT_PUBLIC_IMAGE_LOADER=default and gets the host's own
    // optimiser. Production on Netlify leaves it unset and is unchanged.
    ...(process.env.NEXT_PUBLIC_IMAGE_LOADER === 'default'
      ? {}
      : { loader: 'custom', loaderFile: './lib/imageLoader.ts' }),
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
