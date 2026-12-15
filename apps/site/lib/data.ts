/**
 * Read-only data for the cafe site, from the same Supabase project the shop
 * and the CCH app use. Two reads:
 *
 *   site_settings  hours, phone, email, the Toast ordering URL, gift cards.
 *                  The admin dashboard's hours editor writes this row, so the
 *                  site, the shop and the app always agree on opening hours.
 *   shop catalog   the Good Things Brewing coffees and matcha, live prices.
 *
 * Neither read is allowed to break the page: on any failure the site falls
 * back to the values below, which are the same facts as of 2026-12-12.
 */

import { CCH } from '@cch/design';
import { DEFAULT_STORE_HOURS, type StoreHours } from '@cch/shared';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export interface SiteSettings {
  phone: string;
  email: string;
  store_hours: StoreHours;
  gift_cards_url: string;
  catering_email: string;
  catering_phone: string;
  toast_order_base_url: string;
}

export const FALLBACK_SETTINGS: SiteSettings = {
  phone: CCH.phone,
  email: CCH.email,
  store_hours: DEFAULT_STORE_HOURS,
  gift_cards_url: CCH.giftCards,
  catering_email: CCH.email,
  catering_phone: CCH.phone,
  toast_order_base_url: CCH.order,
};

export async function getSettings(): Promise<SiteSettings> {
  if (!URL_ || !KEY) return FALLBACK_SETTINGS;
  try {
    const res = await fetch(
      `${URL_}/rest/v1/site_settings?select=phone,email,store_hours,gift_cards_url,catering_email,catering_phone,toast_order_base_url&limit=1`,
      { headers: { apikey: KEY }, next: { revalidate: 300 } }
    );
    if (!res.ok) return FALLBACK_SETTINGS;
    const rows = (await res.json()) as Partial<SiteSettings>[];
    const row = rows[0] ?? {};
    return {
      phone: row.phone || FALLBACK_SETTINGS.phone,
      email: row.email || FALLBACK_SETTINGS.email,
      store_hours:
        row.store_hours && Array.isArray(row.store_hours.weekly) && row.store_hours.weekly.length
          ? row.store_hours
          : FALLBACK_SETTINGS.store_hours,
      gift_cards_url: row.gift_cards_url || FALLBACK_SETTINGS.gift_cards_url,
      catering_email: row.catering_email || FALLBACK_SETTINGS.catering_email,
      catering_phone: row.catering_phone || FALLBACK_SETTINGS.catering_phone,
      toast_order_base_url: row.toast_order_base_url || FALLBACK_SETTINGS.toast_order_base_url,
    };
  } catch {
    return FALLBACK_SETTINGS;
  }
}

export interface BrewProduct {
  slug: string;
  title: string;
  priceCents: number | null;
  notes: string | null;
  inStock: boolean;
  image: string | null;
}

/** "Tasting notes: Blueberry, Honey, Cardamon" from the product description. */
function tastingNotes(description: string | null): string | null {
  if (!description) return null;
  const m = description.match(/Tasting notes:\s*(.+)/i);
  // Display fix for a typo in the catalog ("Cardamon"), same fix as the menu.
  return m ? m[1].trim().replace(/\bCardamon\b/g, 'Cardamom') : null;
}

/**
 * The Good Things Brewing line as the live shop lists it, read from the public
 * pages of shop.calabasascoffeehouse.com on 2026-12-14 (titles, prices, and
 * the "Tasting notes" line of each product page). Used only when the live
 * catalog cannot be read, so the page never shows an empty list.
 */
export const FALLBACK_BREWING: BrewProduct[] = [
  { slug: 'hidden-hills', title: 'Hidden Hills - Light Medium Roast', priceCents: 2400, notes: 'Blueberry, Honey, Cardamom', inStock: true, image: null },
  { slug: 'mulholland', title: 'Mulholland - Espresso Roast', priceCents: 2400, notes: 'Brown sugar, Cocoa, Cherry', inStock: true, image: null },
  { slug: 'topanga', title: 'Topanga - Mountain Water Decaf', priceCents: 2400, notes: 'Cinnamon, Graham Cracker, Orange Peel', inStock: true, image: null },
  { slug: 'paseo-medium-roast', title: 'Paseo - Medium Roast', priceCents: 2400, notes: 'Dark Chocolate, Toffee, Vanilla', inStock: true, image: null },
  { slug: 'cch-matcha-tins', title: 'CCH Matcha Tins', priceCents: 4200, notes: null, inStock: true, image: null },
];

export async function getBrewing(): Promise<BrewProduct[]> {
  if (!URL_ || !KEY) return FALLBACK_BREWING;
  try {
    const res = await fetch(`${URL_}/functions/v1/shop_get_products`, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ line: 'good_things_brewing' }),
      next: { revalidate: 300 },
    });
    if (!res.ok) return FALLBACK_BREWING;
    const data = (await res.json()) as {
      products: Array<{
        slug: string;
        title: string;
        description: string | null;
        from_price_cents: number | null;
        in_stock: boolean;
        sort_order: number;
        images: Array<{ image_url: string }>;
      }>;
    };
    return [...data.products]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        priceCents: p.from_price_cents,
        notes: tastingNotes(p.description),
        inStock: p.in_stock,
        image: p.images[0]?.image_url ?? null,
      }));
  } catch {
    return FALLBACK_BREWING;
  }
}

/** "Hidden Hills - Light Medium Roast" -> ["Hidden Hills", "Light Medium Roast"]. */
export function splitTitle(title: string): [string, string | null] {
  const i = title.indexOf(' - ');
  return i === -1 ? [title, null] : [title.slice(0, i), title.slice(i + 3)];
}
