import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Check, ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import SiteNav from '../components/SiteNav';
import styles from '../business.module.css';
import { BusinessFooter } from '../components/BusinessBlocks';
import RevealRoot from '../components/fx/RevealRoot';
import { contactFor } from '../lib/offer';
import { SITE, breadcrumbs, businessNode, jsonLd } from '../lib/schema';
import PayButton from './PayButton';
import type { PayLinkKey } from './pay-links';

export const metadata: Metadata = {
  title: { absolute: 'Pay Atlas | Secure payment for Atlas AI Technologies services' },
  description:
    'Pay Atlas AI Technologies securely by card: Founding Pilot from CAD 249, Standard from CAD 499, Business from CAD 999. Processed by Stripe; cards accepted worldwide.',
  alternates: { canonical: '/pay' },
  openGraph: {
    type: 'website',
    url: `${SITE}/pay`,
    siteName: 'Atlas AI Technologies',
    title: 'Pay Atlas | Atlas AI Technologies',
    description: 'Secure card payment for Atlas AI Technologies services, processed by Stripe.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const structuredData = [businessNode(), breadcrumbs('Pay', '/pay')];

type PayCard = {
  key: PayLinkKey;
  service: string;
  name: string;
  badge?: string;
  highlight?: boolean;
  price: string;
  priceNote: string;
  features?: string[];
  text?: string;
  cta: string;
};

const CARDS: PayCard[] = [
  {
    key: 'pilot249',
    service: 'ai-assistant',
    name: 'Founding Pilot',
    badge: 'Founding rate',
    highlight: true,
    price: 'From CAD 249',
    priceNote: 'One-time · fixed written quote first',
    features: [
      'Install and setup of your own AI assistant',
      '1 channel + email & calendar connected',
      '1 workflow set up for you',
      'Training, a written guide and 14 days of setup support',
      'AI usage on your own account, or prepaid credit with a limit you control',
    ],
    cta: 'Pay — Founding Pilot',
  },
  {
    key: 'standard499',
    service: 'ai-assistant',
    name: 'Standard',
    price: 'From CAD 499',
    priceNote: 'One-time · fixed written quote first',
    features: [
      'Everything in the Founding Pilot',
      'Additional channels and workflows',
      'Training and setup support included',
      'Scope and fixed price confirmed in your written quote',
    ],
    cta: 'Pay — Standard',
  },
  {
    key: 'business999',
    service: 'ai-assistant',
    name: 'Business',
    price: 'From CAD 999',
    priceNote: 'One-time · fixed written quote first',
    features: [
      'Everything in Standard',
      'Built for teams: multiple workflows and integrations',
      'Scope and fixed price confirmed in your written quote',
    ],
    cta: 'Pay — Business',
  },
  {
    key: 'custom',
    service: 'not-sure',
    name: 'Custom amount',
    price: 'You choose the amount',
    priceNote: 'For agreed amounts & invoice balances',
    text: 'Paying an agreed amount or an invoice balance? Use the custom-amount button and enter the amount on your invoice.',
    cta: 'Pay a custom amount',
  },
];

function PayCardView({ card, index }: { card: PayCard; index: number }) {
  const cls = [styles.plan, card.highlight ? styles.planHighlight : ''].join(' ');
  return (
    <article className={cls} data-reveal="" style={{ '--d': `${index * 90}ms` } as CSSProperties}>
      {card.badge && <span className={styles.badge}>{card.badge}</span>}
      <h3 className={styles.planName}>{card.name}</h3>
      <div className={styles.price}>{card.price}</div>
      <div className={styles.priceNote}>{card.priceNote}</div>
      {card.features && (
        <ul className={styles.features}>
          {card.features.map((feature) => (
            <li key={feature}>
              <Check size={16} weight="bold" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {card.text && <p className={styles.planTag} style={{ flex: 1 }}>{card.text}</p>}
      <PayButton linkKey={card.key} fallback={contactFor(card.service)} className={styles.planCta}>
        {card.cta}
      </PayButton>
    </article>
  );
}

export default function PayPage() {
  return (
    <div className={`${styles.page} ${styles.fx}`}>
      <RevealRoot />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <SiteNav activePath="/pay" ctaLabel="Free audit →" ctaHref={contactFor('free-audit')} />
      <main>
        <section className={`${styles.section} ${styles.pageHead}`} aria-labelledby="pay-title">
          <div className={styles.wrap}>
            <div className={styles.headPlate}>
              <span className={styles.eyebrow}>Secure payment</span>
              <h1 id="pay-title" className={`${styles.h2} ${styles.pageTitle}`}>Pay Atlas</h1>
              <p className={styles.lead}>
                Secure payment for Atlas AI Technologies services, processed by <strong>Stripe</strong>.
                Major cards are accepted worldwide, and your payment goes to{' '}
                <strong>Atlas AI Technologies</strong>. Atlas never sees or stores your card details.
              </p>
              <div className={styles.trustRow}>
                <span>
                  <ShieldCheck size={18} weight="fill" aria-hidden="true" />
                  Processed securely by Stripe
                </span>
                <span>
                  <ShieldCheck size={18} weight="fill" aria-hidden="true" />
                  Cards accepted worldwide
                </span>
                <span>
                  <ShieldCheck size={18} weight="fill" aria-hidden="true" />
                  Atlas never sees or stores your card details
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pay-cards-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Your own AI assistant</span>
            <h2 id="pay-cards-title" className={styles.h2}>Pay for the build you agreed with us.</h2>
            <div className={styles.freeGrid} style={{ marginTop: 40 }}>
              {CARDS.map((card, i) => (
                <PayCardView key={card.key} card={card} index={i} />
              ))}
            </div>
            <p className={styles.termsPolicy}>
              Final quote confirmed in writing before you pay — pay only against your agreed quote/invoice.
            </p>
            <p className={styles.termsPolicy}>
              Not sure which one is yours? <Link href="/pricing">See pricing</Link> or email{' '}
              <a href="mailto:support@getatlas.ca">support@getatlas.ca</a> and we will send you the right link.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pay-trust-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>How payment works</span>
            <h2 id="pay-trust-title" className={styles.h2}>Your card stays with Stripe — never with us.</h2>
            <p className={styles.lead}>
              Payments are processed securely by <strong>Stripe</strong>. Atlas AI Technologies never sees
              or stores your card details. Prices are in CAD, plus applicable tax.
            </p>
            <p className={styles.termsPolicy}>
              Atlas AI Technologies is operated by <strong>ATLAS AI TECHNOLOGIES</strong>, Toronto, Ontario,
              Canada. See our <Link href="/legal/services/privacy">Privacy Policy</Link> and{' '}
              <Link href="/legal/services/terms">Terms</Link>.
            </p>
          </div>
        </section>
      </main>
      <BusinessFooter />
    </div>
  );
}
