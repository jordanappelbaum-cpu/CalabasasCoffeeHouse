import { CCH } from '@cch/design';
import { summarizeWeek } from '@cch/shared';
import { getSettings } from '@/lib/data';
import { WINTER_MENU, WHAT_WE_POUR, COFFEE_FACTS, MATCHA_FACTS } from '@/lib/menu';
import { SITE_URL } from '@/lib/schema';

export const revalidate = 300;

/** llms.txt, built from the same facts the pages use. */
export async function GET() {
  const s = await getSettings();
  const body = `# ${CCH.name}

> ${WHAT_WE_POUR} in ${CCH.city}, California. Built on community, fueled by coffee. Est. 2023.

- Address: ${CCH.street}, ${CCH.city}, ${CCH.region} ${CCH.zip}
- Phone: ${s.phone}
- Email: ${s.email}
- Hours: ${summarizeWeek(s.store_hours)}
- Order ahead: ${s.toast_order_base_url}
- Instagram: ${CCH.instagram}
- Shop (merch, coffee, matcha): ${CCH.shop}

## Pages
- [Menu](${SITE_URL}/menu): winter menu and what we pour; full menu and prices in online ordering
- [Story](${SITE_URL}/story)
- [Visit](${SITE_URL}/visit): hours, address, phone, gift cards, coffee cart events

## Winter menu (announced ${WINTER_MENU.posted})
${WINTER_MENU.drinks.map((d) => `- ${d}`).join('\n')}
- ${WINTER_MENU.note}

## Coffee
${COFFEE_FACTS.map((d) => `- ${d}`).join('\n')}

## Matcha
${MATCHA_FACTS.map((d) => `- ${d}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
