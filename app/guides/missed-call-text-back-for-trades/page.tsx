import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import SiteNav from '../../components/SiteNav';
import RevealRoot from '../../components/fx/RevealRoot';
import styles from '../../business.module.css';
import { AuditBand, BusinessFooter, FaqSection, FinalCta, faqJsonLd, type Faq } from '../../components/BusinessBlocks';
import { contactFor, PAID_PLANS } from '../../lib/offer';
import { SITE, breadcrumbs, jsonLd } from '../../lib/schema';

const PATH = '/guides/missed-call-text-back-for-trades';
const TITLE = 'Missed-Call Text-Back for GTA Trades: How It Works and What to Check';
const DESCRIPTION =
  'On the tools all day? Missed-call text-back replies to every caller in seconds. How it works, what a good message says, Canadian texting rules and what it should cost.';
const PUBLISHED = '2026-11-29';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Atlas AI Technologies` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    url: `${SITE}${PATH}`,
    siteName: 'Atlas AI Technologies',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-guide-missed-call.png', width: 1200, height: 630, alt: 'Guide: missed-call text-back for GTA trades' }],
  },
};

const AFTER: { title: string; points: string[] }[] = [
  {
    title: 'The caller hangs up — and keeps searching',
    points: [
      'A homeowner with a burst pipe or a dead furnace rarely waits. The next tap is the next company on Google.',
      'Many callers never leave a voicemail at all, so you may not even know the call happened.',
      'By the time you check your phone at lunch or after the job, the work is often already booked elsewhere.',
    ],
  },
  {
    title: 'A text changes the next five minutes',
    points: [
      'A text arriving seconds after the missed call tells the caller a real business noticed them.',
      'The caller can reply with the problem, or tap a booking link, instead of calling a competitor.',
      'You get the lead saved in one list, with a reminder to call back — not buried in your call log.',
    ],
  },
];

const STEPS = [
  'A call comes in while you are on a job, driving, or after hours — and nobody can pick up.',
  'Seconds later, the caller automatically gets a short text in your business name.',
  'They reply with what they need, or book a callback or visit through your link.',
  'The lead lands in one simple list and you get a reminder, so nothing is left to memory.',
];

const GOOD_TEXT = [
  'Names your business in the first few words, so the caller knows it is not spam.',
  'Says why you are texting: they just called and you could not pick up.',
  'Offers one clear next step — reply with the problem, or tap the booking link.',
  'Keeps it short and human, in wording you approved before it went live.',
  'Includes an easy way out (reply STOP) and stops there — it is a reply to their call, not a marketing blast.',
];

const FAQS: Faq[] = [
  {
    q: 'Do I need a new phone number?',
    a: 'Usually not. In most setups your existing number forwards missed calls to the text-back service, or a tracking number is added if your provider cannot forward. We check this in the free audit before you pay anything.',
  },
  {
    q: 'Is texting a caller allowed in Canada?',
    a: 'A text that replies to someone who just called your business about your services is very different from cold marketing texts, but Canadian anti-spam rules (CASL) still matter: identify your business, keep messages tied to the enquiry, and honour opt-outs like STOP right away. This guide is general information, not legal advice — we set the wording up with you so it stays on the right side of the rules.',
  },
  {
    q: 'What does missed-call text-back cost?',
    a: `Our Lead Rescue plan, which includes missed-call text-back, is ${PAID_PLANS[0].price}, ${PAID_PLANS[0].priceNote.toLowerCase()}. Standalone texting tools exist too, but you still have to connect them to your number, your booking link and your lead list yourself. Full pricing is on our pricing page.`,
  },
  {
    q: 'What happens after hours or on weekends?',
    a: 'The text-back runs whenever a call is missed, including evenings and weekends — which is exactly when emergency plumbing, heating and electrical calls come in across the GTA. You see the lead in the morning list, and urgent callers can still reach your emergency option if you have one.',
  },
  {
    q: 'Will it annoy my customers?',
    a: 'It is one short text, only to people who just called you, in wording you approved. Callers can opt out with STOP, and the system does not keep texting them. Most owners find callers reply with the job details instead.',
  },
];

export default function MissedCallTextBackPage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { '@type': 'Organization', name: 'Atlas AI Technologies', url: `${SITE}/` },
    publisher: { '@type': 'Organization', name: 'Atlas AI Technologies', url: `${SITE}/` },
    mainEntityOfPage: `${SITE}${PATH}`,
  };

  return (
    <div className={`${styles.page} ${styles.fx}`}>
      <RevealRoot />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([articleJsonLd, breadcrumbs('Guide: Missed-call text-back', PATH), faqJsonLd(FAQS)])}
      />
      <SiteNav activePath={PATH} ctaLabel="Free audit →" ctaHref={contactFor('free-audit')} />
      <main>
        <section className={`${styles.hero} ${styles.subHero}`}>
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Guide · November 2026</span>
            <h1 className={styles.h1}>Missed-call text-back for GTA trades: how it works, and what to check before you buy it.</h1>
            <p className={styles.heroText}>
              If you run an HVAC, plumbing, roofing, electrical, renovation or cleaning business in Toronto or the GTA,
              your phone rings most when you can least answer it — on a ladder, under a sink, or driving between jobs.
              This guide explains the simple system that texts those callers back in seconds: how it works, what a good
              message says, what the Canadian rules require, and what it should cost.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contactFor('free-audit')}>
                Get my free missed-lead audit <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="after-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Why it matters</span>
            <h2 id="after-title" className={styles.h2}>What happens in the minutes after a missed call.</h2>
            <div className={styles.proofGrid} data-reveal="">
              {AFTER.map((c) => (
                <div key={c.title} className={styles.card}>
                  <h3>{c.title}</h3>
                  <ul className={styles.features}>
                    {c.points.map((pt) => <li key={pt}><span>{pt}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="how-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>How it works</span>
            <h2 id="how-title" className={styles.h2}>Four steps, none of them yours.</h2>
            <ol className={styles.steps} data-reveal="">
              {STEPS.map((s, i) => (
                <li key={s} className={styles.step}>
                  <h3>{i + 1}</h3>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
            <figure className={styles.guideFigure} data-reveal="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/illustrations/missed-call.svg" alt="Diagram: missed call, automatic text-back seconds later, caller replies, job saved in one lead list" loading="lazy" />
              <figcaption>The whole system in one picture: the call you miss still becomes a conversation.</figcaption>
            </figure>
            <p className={styles.lead}>
              Text-back is one part of a wider setup. See{' '}
              <Link href="/services">what we build</Link> for the full picture — instant web-enquiry replies, quote
              follow-ups and review requests — or the page written for{' '}
              <Link href="/for/trades">trades &amp; home services businesses</Link>.
            </p>
          </div>
        </section>

        <AuditBand />

        <section className={styles.section} aria-labelledby="message-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>The message itself</span>
            <h2 id="message-title" className={styles.h2}>What a good text-back says.</h2>
            <div className={styles.card}>
              <h3>An example</h3>
              <p>
                &ldquo;Hi, this is [Your Company] — sorry we missed your call, we&apos;re on a job right now. Reply here
                with what you need, or book a time that suits you: [booking link]. Reply STOP to opt out.&rdquo;
              </p>
            </div>
            <ul className={styles.features}>
              {GOOD_TEXT.map((pt) => <li key={pt}><span>{pt}</span></li>)}
            </ul>
            <p className={styles.lead}>
              Winter makes this matter more in the GTA: the first cold snap and the first big thaw are when furnaces quit
              and pipes burst, and every contractor&apos;s phone rings at once. The businesses that reply first — even by
              automatic text — are the ones still in the conversation when the homeowner chooses.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="next-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Keep reading</span>
            <h2 id="next-title" className={styles.h2}>Related pages.</h2>
            <p className={styles.lead}>
              Not sure whether to set this up yourself? Read{' '}
              <Link href="/guides/diy-automation-vs-hiring-help">DIY automation vs hiring help</Link> for a fair
              comparison, and our{' '}
              <Link href="/guides/how-to-choose-an-automation-partner">checklist for choosing an automation partner</Link>{' '}
              before you sign anything. Realtors in the family? The free{' '}
              <Link href="/playbook">realtor playbook: 25 AI prompts</Link> covers the same fast-reply idea for property
              leads. And you can see the kind of work this becomes on{' '}
              <Link href="/#work">Our Work</Link>.
            </p>
          </div>
        </section>

        <FaqSection items={FAQS} />
        <FinalCta
          title="Find out how many calls you are missing."
          text="The free missed-lead audit tests how fast your phone, form and email answer an enquiry today, and sends a one-page fix plan. Use it yourself or with us."
        />
      </main>
      <BusinessFooter />
    </div>
  );
}
