import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowsClockwise, CalendarCheck, Check, Lightning, Tray } from '@phosphor-icons/react/dist/ssr';
import SiteNav from '../components/SiteNav';
import styles from '../business.module.css';
import { BusinessFooter, FinalCta } from '../components/BusinessBlocks';
import RevealRoot from '../components/fx/RevealRoot';
import ServiceIcon from '../components/fx/ServiceIcon';
import { contactFor } from '../lib/offer';
import { HOW_IT_STARTS, SERVICES, SERVICES_HEADING, SERVICES_LEAD } from '../lib/services';
import { SITE, breadcrumbs, businessNode, jsonLd } from '../lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Services: Lead Capture, Follow-Ups, Automation & Your Own AI Assistant | Atlas AI Technologies' },
  description:
    'Lead capture, follow-ups, client intake portals, reports, process automation and your own AI assistant — built and supported by Atlas AI Technologies, Toronto.',
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    url: `${SITE}/services`,
    siteName: 'Atlas AI Technologies',
    title: 'Nine ways we take work off your plate | Atlas AI Technologies',
    description: 'Every system is built, tested and supported by us, and you approve anything that talks to your customers.',
    images: [{ url: '/og-services.png', width: 1200, height: 630, alt: 'Atlas services: nine ways we take work off your plate' }],
  },
};

const structuredData = [
  businessNode({
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Atlas AI Technologies services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.text,
          url: `${SITE}/services#${service.slug}`,
        },
      })),
    },
  }),
  breadcrumbs('Services', '/services'),
];

const LEAD_FLOW = [
  { icon: Tray, title: 'New lead', caption: 'Form · phone · email' },
  { icon: Lightning, title: 'Instant reply', caption: 'In your words' },
  { icon: ArrowsClockwise, title: 'Follow-up', caption: 'Until they reply' },
  { icon: CalendarCheck, title: 'Booked call', caption: 'You approve first' },
];

export default function ServicesPage() {
  return (
    <div className={`${styles.page} ${styles.fx}`}>
      <RevealRoot />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <SiteNav activePath="/services" ctaLabel="Free audit →" ctaHref={contactFor('free-audit')} />

      <main>
        <section className={`${styles.section} ${styles.pageHead}`} aria-labelledby="services-title">
          <div className={styles.wrap}>
            <div className={styles.headPlate}>
              <div className={styles.headGrid}>
                <div className={styles.headMain}>
                  <span className={styles.eyebrow}>What we build</span>
                  <h1 id="services-title" className={`${styles.h2} ${styles.pageTitle}`}>{SERVICES_HEADING}</h1>
                  <p className={styles.lead}>{SERVICES_LEAD}</p>
                  <nav className={styles.svcJump} aria-label="Services on this page">
                    {SERVICES.map((service) => (
                      <a key={service.slug} href={`#${service.slug}`}>{service.title}</a>
                    ))}
                  </nav>
                </div>
                <aside className={`${styles.demo} ${styles.headDemo}`} data-glow="" aria-label="Example: how one enquiry flows through Atlas">
                  <div className={styles.demoHead}>
                    <span>Example · One enquiry</span>
                    <span className={styles.live}>Running</span>
                  </div>
                  <ol className={styles.events}>
                    <li className={styles.event}>
                      <span className={styles.eventTag}>New</span>
                      <div>
                        <div className={styles.eventTitle}>Enquiry lands</div>
                        <div className={styles.eventBody}>Form, phone or email — picked up the moment it arrives.</div>
                      </div>
                    </li>
                    <li className={styles.event}>
                      <span className={styles.eventTag}>Sent</span>
                      <div>
                        <div className={styles.eventTitle}>Reply sent in seconds</div>
                        <div className={styles.eventBody}>In your words, with your booking link — no waiting until morning.</div>
                      </div>
                    </li>
                    <li className={`${styles.event} ${styles.eventDone}`}>
                      <span className={styles.eventTag}>Booked</span>
                      <div>
                        <div className={styles.eventTitle}>Call booked</div>
                        <div className={styles.eventBody}>Follow-ups ran until they replied — and you approved the message first.</div>
                      </div>
                    </li>
                  </ol>
                  <div className={styles.demoFoot}>An illustration of the flow below — your wording, your rules.</div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-label="How a lead flows through Atlas">
          <div className={styles.wrap}>
            <figure className={styles.leadFlow} data-reveal="">
              <h2 className={styles.leadFlowTitle}>Every lead, answered in seconds</h2>
              <span className={styles.leadFlowRule} aria-hidden="true" />
              <ol className={styles.leadFlowSteps}>
                {LEAD_FLOW.map((step, i) => {
                  const StepIcon = step.icon;
                  return (
                    <li key={step.title} className={styles.leadFlowStep}>
                      <span className={styles.leadFlowNode}>
                        <StepIcon size={38} weight="duotone" aria-hidden="true" />
                        <span className={styles.leadFlowNum}>{String(i + 1).padStart(2, '0')}</span>
                      </span>
                      <span className={styles.leadFlowText}>
                        <span className={styles.leadFlowName}>{step.title}</span>
                        <span className={styles.leadFlowCap}>{step.caption}</span>
                      </span>
                      {i < LEAD_FLOW.length - 1 && <span className={styles.leadFlowArrow} aria-hidden="true" />}
                    </li>
                  );
                })}
              </ol>
              <figcaption className={styles.leadFlowCaption}>One flow for every enquiry — form, phone or email — answered in seconds, followed up until they reply.</figcaption>
            </figure>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionTight}`} aria-label="All services">
          <div className={`${styles.wrap} ${styles.svcList}`}>
            {SERVICES.map((service, i) => (
              <article key={service.slug} id={service.slug} className={styles.svcRow} data-reveal="">
                <div className={styles.svcVisual} aria-hidden="true">
                  <span className={styles.svcNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.svcOrbit} style={{ animationDelay: `${-i * 3}s` } as CSSProperties} />
                  <span className={`${styles.svcOrbit} ${styles.svcOrbit2}`} style={{ animationDelay: `${-i * 2}s` } as CSSProperties} />
                  <span className={styles.svcBigIcon}><ServiceIcon id={service.icon} size={48} /></span>
                </div>
                <div className={styles.svcBody}>
                  <h2>{service.title}</h2>
                  <p>{service.text}</p>
                  {service.fact && <p className={styles.svcFact}>{service.fact}</p>}
                  {service.price && (
                    <div className={styles.svcWorks}>
                      <h3 className={styles.svcLabel}>Fixed rate</h3>
                      <p>{service.price} — a fixed rate, no quote needed.</p>
                    </div>
                  )}
                  <div className={styles.svcGetsWrap}>
                    <h3 className={styles.svcLabel}>What you get</h3>
                    <ul className={styles.svcGets}>
                      {service.gets.map((item) => (
                        <li key={item}>
                          <Check size={16} weight="bold" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {service.worksWith && (
                    <div className={styles.svcWorks}>
                      <h3 className={styles.svcLabel}>Works with</h3>
                      <ul className={styles.svcChips}>
                        {service.worksWith.map((tool) => <li key={tool}>{tool}</li>)}
                      </ul>
                    </div>
                  )}
                  {service.howItStarts && (
                    <div className={styles.svcStart}>
                      <h3 className={styles.svcLabel}>How it starts</h3>
                      <ol className={styles.svcStartSteps}>
                        {HOW_IT_STARTS.map((step) => <li key={step}><span>{step}</span></li>)}
                      </ol>
                    </div>
                  )}
                  {!service.tiers && (
                    <Link className={styles.svcCta} href={contactFor(service.service)}>Ask about this →</Link>
                  )}
                </div>
                {service.tiers && (
                  <div className={styles.svcTiersWrap}>
                    <h3 className={styles.svcLabel}>Three ways to start</h3>
                    <div className={styles.svcTiers}>
                      {service.tiers.map((tier) => (
                        <div key={tier.name} className={tier.highlight ? `${styles.svcTier} ${styles.svcTierHi}` : styles.svcTier}>
                          <div className={styles.svcTierHead}>
                            <span className={styles.svcTierName}>{tier.name}</span>
                            <span className={styles.svcTierPrice}>{tier.price}</span>
                          </div>
                          {tier.note && <div className={styles.svcTierNote}>{tier.note}</div>}
                          <p>{tier.text}</p>
                        </div>
                      ))}
                    </div>
                    <Link className={styles.svcCta} href={contactFor(service.service)}>Ask about this →</Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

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
