import type { Metadata } from 'next';
import { CCH } from '@cch/design';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms of use for calabasascoffeehouse.com, the website of Calabasas Coffee House.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="December 12, 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          This website belongs to Calabasas Coffee House, {CCH.street}, {CCH.city}, {CCH.region} {CCH.zip}. You can reach us at{' '}
          <a href={`mailto:${CCH.email}`}>{CCH.email}</a> or {CCH.phone}.
        </p>
      </section>
      <section>
        <h2>What this site does</h2>
        <p>
          It tells you about the cafe: the menu we have announced, our hours and how to find us. It does not take orders or payments
          itself.
        </p>
      </section>
      <section>
        <h2>Ordering</h2>
        <p>
          The Order buttons open our online ordering, which is run by Toast. Orders placed there are covered by the terms shown on
          those pages. Today&apos;s menu and prices are the ones shown there.
        </p>
      </section>
      <section>
        <h2>The shop</h2>
        <p>
          Merch, coffee and matcha are sold at <a href={CCH.shop}>shop.calabasascoffeehouse.com</a>. Shipping and returns are
          described on its <a href={`${CCH.shop}/shipping-returns`}>shipping and returns page</a>.
        </p>
      </section>
      <section>
        <h2>Photos and words</h2>
        <p>The photographs, names and words on this site belong to Calabasas Coffee House. Please ask before reusing them.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>Hours and menu items can change. When they do, this site updates; the date above shows when these terms last changed.</p>
      </section>
    </LegalPage>
  );
}
