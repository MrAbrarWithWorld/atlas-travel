import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import {
  ArrowRight,
  Briefcase,
  Buildings,
  Calculator,
  CheckCircle,
  ClockCountdown,
  HouseLine,
  PhoneX,
  ChatsCircle,
  Storefront,
  Wrench,
  Scissors,
} from '@phosphor-icons/react/dist/ssr';
import SiteNav from './components/SiteNav';
import styles from './business.module.css';
import {
  BusinessFooter,
  FaqSection,
  AuditBand,
  WhyUsSection,
  FinalCta,
  FlowSteps,
  PricingSection,
  faqJsonLd,
} from './components/BusinessBlocks';
import RevealRoot from './components/fx/RevealRoot';
import HeroConstellation from './components/fx/HeroConstellation';
import ServiceIcon from './components/fx/ServiceIcon';
import { PAID_PLANS, PRICE_RANGE, contactFor } from './lib/offer';
import { SERVICES, SERVICES_HEADING, SERVICES_LEAD } from './lib/services';
import { FAQS } from './lib/faqs';

// Travel planner moved to /travel (and travel.getatlas.ca); see next.config.ts.

export const metadata: Metadata = {
  title: { absolute: 'AI & Automation for Small and Growing Businesses in Toronto | Atlas AI Technologies' },
  description:
    'Toronto studio building practical AI and automation for small businesses: lead follow-up, client portals, reports, AI assistants and websites. Free audit.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://getatlas.ca/',
    siteName: 'Atlas AI Technologies',
    title: 'AI and automation that take the busywork off your business | Atlas AI Technologies',
    description:
      'Lead follow-up, client portals, reports, AI assistants and websites, built and supported from Toronto. Free audit. Plans from $29/month.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const PROBLEMS = [
  {
    Icon: PhoneX,
    title: 'Missed calls on the job',
    text: 'You are on a roof, with a client, or driving. The customer does not leave a voicemail. They call the next company.',
  },
  {
    Icon: ClockCountdown,
    title: 'Slow replies to web enquiries',
    text: 'Customers often contact more than one business. The first clear reply usually wins the work.',
  },
  {
    Icon: ChatsCircle,
    title: 'Follow-ups that never happen',
    text: 'Quotes go out and nobody checks back. Warm leads go cold because everyone is busy.',
  },
];

const NICHES = [
  { Icon: Wrench, title: 'Trades & home services', text: 'HVAC, plumbing, roofing, renovation and cleaning.', href: '/for/trades' },
  { Icon: HouseLine, title: 'Real estate agents & brokerages', text: 'Answer portal and website leads before they go cold.', href: '/for/realtors' },
  { Icon: Buildings, title: 'Property managers & landlords', text: 'Tenant enquiries, showings and maintenance requests in one place.', href: '/for/property-managers' },
  { Icon: Calculator, title: 'Bookkeepers & tax preparers', text: 'Client intake, document checklists and reminders.', href: '/for/bookkeepers' },
  { Icon: Scissors, title: 'Salons, spas & studios', text: 'Booking reminders, fewer no-shows, more reviews.', href: '/for/salons' },
  { Icon: Storefront, title: 'Restaurants & local shops', text: 'Catering enquiries answered and review requests sent.', href: '/for/restaurants' },
  { Icon: Briefcase, title: 'Agencies & freelancers', text: 'Automations you can offer to your own clients.', href: '/for/agencies' },
];


const WORK = [
  {
    kind: 'Our product',
    title: 'Atlas News',
    text: 'A global news and magazine platform publishing across 16 categories and 15 languages, with AI-assisted summaries and reader accounts.',
    href: 'https://news.getatlas.ca',
    cta: 'Visit Atlas News',
  },
  {
    kind: 'Client work · Bangladesh',
    title: 'Glowmiie Bop',
    text: 'A full online store for a beauty brand in Bangladesh: product catalogue, online ordering, order tracking and an admin panel the owner runs herself.',
    href: 'https://glowmiiebop.com',
    cta: 'Visit the store',
  },
  {
    kind: 'Client work · Bangladesh',
    title: 'Rustic Green Agro',
    text: 'A website for an agro company in Rajshahi, Bangladesh, presenting its fresh produce, livestock and dairy lines in a product catalogue.',
    href: 'https://demo.getatlas.ca',
    cta: 'Visit the site',
  },
  {
    kind: 'Client work · Bangladesh',
    title: 'Bunon Katha',
    text: 'A website for a handmade products brand in Bangladesh, with a product showcase built around the maker\'s own photos and prices.',
    href: 'https://demo.bunonkathabd.getatlas.ca',
    cta: 'Visit the site',
  },
];

const leadRescue = PAID_PLANS.find((plan) => plan.id === 'lead-rescue')!;

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://getatlas.ca/#business',
  name: 'Atlas AI Technologies',
  legalName: 'ATLAS AI TECHNOLOGIES',
  url: 'https://getatlas.ca/',
  description:
    'Lead follow-up and workflow automation for small and growing businesses: missed-call text-back, instant web-form replies, CRM setup and approved follow-ups.',
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'City', name: 'Mississauga' },
    { '@type': 'City', name: 'Brampton' },
    { '@type': 'City', name: 'Vaughan' },
    { '@type': 'City', name: 'Markham' },
    { '@type': 'City', name: 'Richmond Hill' },
    { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' },
    { '@type': 'Country', name: 'Canada' },
  ],
  email: 'support@getatlas.ca',
  priceRange: PRICE_RANGE,
  makesOffer: [
    { '@type': 'Offer', name: 'Free Missed-Lead Audit', price: '0', priceCurrency: 'CAD' },
    { '@type': 'Offer', name: 'Lead Rescue', price: '99', priceCurrency: 'CAD', description: '$99 setup + $29/month, first month free' },
    { '@type': 'Offer', name: 'Follow-Up System', price: '299', priceCurrency: 'CAD', description: '$299 setup + $59/month' },
  ],
};

export default function HomePage() {
  return (
    <div className={`${styles.page} ${styles.fx}`}>
      {/* Sign-in links for the Travel Planner can fall back to getatlas.ca/ (the business homepage).
          Send those visitors on to /travel with their sign-in details so they end up signed in. */}
      <script
        dangerouslySetInnerHTML={{
          __html: "(function(){var h=location.hash,s=location.search;if(/(access_token|refresh_token|type=recovery|error_description)=/.test(h)||/[?&](code|error|error_description)=/.test(s)){location.replace('/travel'+s+h);}})();",
        }}
      />
      <RevealRoot />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([businessJsonLd, faqJsonLd(FAQS)]) }}
      />
      <SiteNav activePath="/" ctaLabel="Free audit →" ctaHref={contactFor('free-audit')} />

      <main>
        <section className={`${styles.hero} ${styles.fxHero}`}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <HeroConstellation targetId="lead-demo" />
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div className={styles.heroIn}>
              <span className={styles.eyebrow}>Atlas AI Technologies · Toronto &amp; GTA</span>
              <h1 className={styles.h1}>
                AI and automation that take the busywork off <em>your business.</em>
              </h1>
              <p className={styles.heroText}>
                For small and growing businesses in Toronto &amp; the GTA that lose work to missed calls and slow
                replies: we build the system that answers every lead in seconds, follows up for you and keeps every
                enquiry in one place — with the tools you already use. Start free: we test how fast you answer today
                and send a fix plan within 2–3 business days. Founding plans from $29/month.
              </p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={contactFor('free-audit')}>
                  Get my free audit <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>
                <Link className={styles.secondary} href="/services">See what we build</Link>
              </div>
              <p className={styles.heroSteps}>
                <span><strong>Step 1:</strong> Free audit — report in 2–3 business days</span>
                <span><strong>Step 2:</strong> Optional 15-minute call, fixed price in writing</span>
                <span><strong>Step 3:</strong> We build it, test it with you, keep it running</span>
              </p>
              <div className={styles.trustRow}>
                <span><CheckCircle size={18} weight="fill" aria-hidden="true" /> Free audit, no card</span>
                <span><CheckCircle size={18} weight="fill" aria-hidden="true" /> You approve what customers see</span>
                <span><CheckCircle size={18} weight="fill" aria-hidden="true" /> Cancel anytime</span>
                <span><CheckCircle size={18} weight="fill" aria-hidden="true" /> 30-day money-back</span>
              </div>
            </div>

            <div className={styles.demoStage}>
            <div id="lead-demo" className={styles.demo} data-glow="" aria-label="Example: how Lead Rescue handles a missed call">
              <div className={styles.demoHead}>
                <span>Example · Lead Rescue</span>
                <span className={styles.live}>Running</span>
              </div>
              <ol className={styles.events}>
                <li className={styles.event}>
                  <span className={styles.time}>7:42 pm</span>
                  <div>
                    <div className={styles.eventTitle}>Missed call</div>
                    <div className={styles.eventBody}>New number. No voicemail left.</div>
                  </div>
                </li>
                <li className={styles.event}>
                  <span className={styles.time}>7:42 pm</span>
                  <div>
                    <div className={styles.eventTitle}>Text sent automatically</div>
                    <div className={styles.eventBody}>&ldquo;Sorry we missed you! How can we help? You can also book here: …&rdquo;</div>
                  </div>
                </li>
                <li className={styles.event}>
                  <span className={styles.time}>7:44 pm</span>
                  <div>
                    <div className={styles.eventTitle}>Customer replied</div>
                    <div className={styles.eventBody}>&ldquo;AC stopped working, need a quote this week.&rdquo;</div>
                  </div>
                </li>
                <li className={`${styles.event} ${styles.eventDone}`}>
                  <span className={styles.time}>7:44 pm</span>
                  <div>
                    <div className={styles.eventTitle}>Saved to CRM + owner alerted</div>
                    <div className={styles.eventBody}>Follow-up drafted and waiting for your OK.</div>
                  </div>
                </li>
              </ol>
              <div className={styles.demoFoot}>
                {leadRescue.name}: {leadRescue.price} · {leadRescue.priceNote.toLowerCase()}
              </div>
            </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="problem-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>The problem</span>
            <h2 id="problem-title" className={styles.h2}>Most small businesses don&rsquo;t lack leads. They lose them.</h2>
            <p className={styles.lead}>
              Not because the work is bad. Because nobody had time to answer. Our systems answer for you,
              keep every lead in one place and remind you who to call back.
            </p>
            <div className={styles.problems}>
              {PROBLEMS.map(({ Icon, title, text }, i) => (
                <div key={title} className={styles.card} data-reveal="" style={{ '--d': `${i * 90}ms` } as CSSProperties}>
                  <span className={styles.icon}><Icon size={22} weight="duotone" aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className={styles.section} aria-labelledby="services-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>What we build</span>
            <h2 id="services-title" className={styles.h2}>{SERVICES_HEADING}</h2>
            <p className={styles.lead}>{SERVICES_LEAD}</p>
            {/* Cards open the service's detail block on /services; Contact is the CTA inside it. */}
            <div className={`${styles.nicheGrid} ${styles.svcGrid}`}>
              {SERVICES.map(({ icon, title, text, slug }, i) => (
                <Link
                  key={slug}
                  href={`/services#${slug}`}
                  className={styles.niche}
                  data-reveal=""
                  data-glow=""
                  style={{ '--d': `${(i % 4) * 80}ms` } as CSSProperties}
                >
                  <span className={styles.iconTile}><ServiceIcon id={icon} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className={styles.more}>See details →</span>
                </Link>
              ))}
            </div>
            <div className={styles.moreRow}>
              <Link className={styles.moreLink} href="/services">See all services →</Link>
            </div>
          </div>
        </section>


        <section id="work" className={styles.section} aria-labelledby="work-title">
          <div className={styles.wrapWide}>
            <span className={styles.eyebrow}>Our work</span>
            <h2 id="work-title" className={styles.h2}>Websites and systems we have built and run.</h2>
            <p className={styles.lead}>
              Our own products, and websites built for clients in Canada and abroad. They are live —
              have a look at what we could build for you.
            </p>
            <div className={styles.workGrid}>
              {WORK.map(({ kind, title, text, href, cta }, i) => {
                const inner = (
                  <>
                    <span className={styles.workKind}>{kind}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {href && cta && <span className={styles.more}>{cta} →</span>}
                  </>
                );
                const fxProps = { 'data-reveal': '', style: { '--d': `${(i % 3) * 90}ms` } as CSSProperties };
                return href ? (
                  <a key={title} href={href} target="_blank" rel="noreferrer" className={styles.niche} data-glow="" {...fxProps}>{inner}</a>
                ) : (
                  <div key={title} className={styles.niche} {...fxProps}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>

        <PricingSection fx compact more={{ href: '/pricing', label: 'All prices, including website and AI assistant projects →' }} />

        <section className={styles.section} aria-labelledby="who-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Who it&rsquo;s for</span>
            <h2 id="who-title" className={styles.h2}>Built for busy owners who can&rsquo;t sit by the phone.</h2>
            <div className={styles.nicheGrid}>
              {NICHES.map(({ Icon, title, text, href }, i) => {
                const inner = (
                  <>
                    <span className={styles.icon}><Icon size={22} weight="duotone" aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {href && <span className={styles.more}>See how it works →</span>}
                  </>
                );
                const fxProps = { 'data-reveal': '', style: { '--d': `${(i % 3) * 90}ms` } as CSSProperties };
                return href ? (
                  <Link key={title} href={href} className={styles.niche} data-glow="" {...fxProps}>{inner}</Link>
                ) : (
                  <div key={title} className={styles.niche} {...fxProps}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>

        <AuditBand />

        <FlowSteps />

        <WhyUsSection />

        <FaqSection items={FAQS} more={{ href: '/faq', label: 'More questions →' }} />

        <FinalCta
          title="Find out how many leads you are missing. Free."
          text="Tell us about your business. We test your response time and send a short report with a fix plan within 2–3 business days."
          pricingHref="/pricing"
          textured
        />
      </main>

      <BusinessFooter />
    </div>
  );
}
