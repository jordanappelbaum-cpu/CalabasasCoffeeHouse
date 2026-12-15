import localFont from 'next/font/local';

/*
 * Brand type, per the CCH Brand Identity Guidelines 1.0 (typography page).
 * Every file is self-hosted from packages/design/fonts; nothing is fetched at
 * build or at runtime.
 *
 *  Teachers           the logo face. Labels, nav, buttons: semibold,
 *                     uppercase, tracking 200 (0.2em). Official files, from
 *                     docs/brand/assets/Teachers.zip (OFL).
 *  Aktiv Grotesk      body copy and headlines, regular and medium. Adobe
 *                     Fonts, not yet licensed for web here: the stack in
 *                     tokens.css names the Adobe kit family first
 *                     ("aktiv-grotesk"); until a kit is added, Schibsted Grotesk
 *                     (OFL) stands in.
 *  IvyPresto Display  secondary serif, light and regular, italics allowed.
 *                     Adobe Fonts, same arrangement ("ivypresto-display");
 *                     Noto Serif Display (OFL) stands in.
 */

export const teachers = localFont({
  src: '../fonts/Teachers-Variable.woff2',
  variable: '--font-teachers',
  weight: '400 800',
  display: 'swap',
});

export const grotesk = localFont({
  src: '../fonts/SchibstedGrotesk-Variable.woff2',
  variable: '--font-grotesk-standin',
  weight: '400 900',
  display: 'swap',
});

export const displaySerif = localFont({
  src: [
    { path: '../fonts/NotoSerifDisplay-Variable.woff2', style: 'normal', weight: '100 900' },
    { path: '../fonts/NotoSerifDisplay-Italic-Variable.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-serif-standin',
  display: 'swap',
});

/** All three, for <html className>. */
export const brandFontVariables = `${teachers.variable} ${grotesk.variable} ${displaySerif.variable}`;

/**
 * Adobe Fonts slot. When the owners' Adobe Fonts web project exists, set
 * NEXT_PUBLIC_ADOBE_FONTS_KIT to its id (the "abc1def" in
 * https://use.typekit.net/abc1def.css). The kit must contain the families
 * "aktiv-grotesk" (400, 500) and "ivypresto-display" (300, 400, italics); the
 * stacks in tokens.css already name them first, so nothing else changes.
 */
export const ADOBE_FONTS_KIT = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT || '';
