import type { Metadata } from 'next';
import { CCH } from '@cch/design';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How calabasascoffeehouse.com handles your information.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="December 12, 2026">
      <section>
        <h2>What this site collects</h2>
        <p>
          This site has no accounts, no forms, no advertising trackers and no analytics scripts, and it sets no cookies. Like any
          website, the company that hosts it keeps standard server logs (such as IP address and browser type) to keep it running
          and secure.
        </p>
      </section>
      <section>
        <h2>When you leave this site</h2>
        <p>
          Ordering opens Toast, and the merch shop runs at <a href={CCH.shop}>shop.calabasascoffeehouse.com</a> with payments by
          Stripe. Each of those handles what you give it under its own privacy terms.
        </p>
      </section>
      <section>
        <h2>Email and phone</h2>
        <p>If you email or call us, we use what you send only to answer you.</p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>
          Write to <a href={`mailto:${CCH.email}`}>{CCH.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
