import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import SiteNav from '../../components/SiteNav';
import RevealRoot from '../../components/fx/RevealRoot';
import styles from '../../business.module.css';
import { AuditBand, BusinessFooter, FaqSection, FinalCta, faqJsonLd, type Faq } from '../../components/BusinessBlocks';
import { contactFor, PAID_PLANS } from '../../lib/offer';
import { SITE, breadcrumbs, jsonLd } from '../../lib/schema';

const PATH = '/guides/realtor-lead-follow-up-first-7-days';
const TITLE = 'Realtor Lead Follow-Up: What the First 7 Days Should Look Like';
const DESCRIPTION =
  'A new property lead goes quiet fast. A simple first-week follow-up plan for GTA realtors: instant first reply, useful touches on days 1–7, and what to automate vs keep personal.';
const PUBLISHED = '2026-12-01';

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
    images: [{ url: '/og-guide-realtor.png', width: 1200, height: 630, alt: 'Guide: realtor lead follow-up, the first 7 days' }],
  },
};

const WHY: { title: string; points: string[] }[] = [
  {
    title: 'The lead is comparing you, live',
    points: [
      'A buyer or seller who fills in a form usually sends the same enquiry to two or three agents.',
      'Whoever answers first — with something useful, not just "got it" — usually gets the conversation.',
      'Portal leads arrive during showings, drives and family time: exactly when a manual reply is hardest.',
    ],
  },
  {
    title: 'Silence reads as disinterest',
    points: [
      'Most leads do not go cold because they chose someone better; they go cold because nobody followed up a second or third time.',
      'A lead who is not ready this month is often a client next season — if they still remember your name.',
      'One list, with every touch logged, beats memory, sticky notes and a CRM nobody updates.',
    ],
  },
];

const DAYS = [
  'Minute one: an instant, personal first reply in your name — thanks them, names the property or goal they asked about, and asks one easy question back.',
  'Day 1: a short human check-in from you — a call if they shared a number, or a message with one useful detail (a comparable sale, a viewing window, a mortgage note).',
  'Day 3: something of value, not "just checking in" — a new matching listing, a price change, or a one-line market note for their area.',
  'Day 5: a low-pressure question that is easy to answer: "Still looking in this area, or has the plan changed?" Easy questions get replies.',
  'Day 7: a clear, friendly close to the first week — offer a short call or viewing, and tell them what happens next if they are not ready yet.',
];

const SPLIT: { title: string; points: string[] }[] = [
  {
    title: 'Automate the reliable parts',
    points: [
      'The instant first reply, at any hour, in wording you approved.',
      'The day 3 / 5 / 7 touches going out on schedule — drafted for you, sent after your one-tap approval if you prefer.',
      'Tagging each lead (buyer, seller, rental, mortgage) and logging every touch in one list.',
      'Reminders to you, so a hot reply never sits unseen for a day.',
    ],
  },
  {
    title: 'Keep the human parts human',
    points: [
      'The day-1 call or personal message — your voice is the product.',
      'Pricing opinions, negotiation, and anything about a specific deal.',
      'The decision to slow down or stop: a lead who says "not now" gets a respectful long-term check-in rhythm, not weekly nudges.',
    ],
  },
];

const FAQS: Faq[] = [
  {
    q: 'How many follow-ups is too many?',
    a: 'For a brand-new enquiry, four to five touches across the first week is a reasonable rhythm — each one useful or easy to answer. After that, move the lead to a slower check-in cycle (monthly or seasonal) instead of repeating the same message. The moment someone asks you to stop, stop — and log it.',
  },
  {
    q: 'Will automated messages sound like a robot?',
    a: 'Not if they are written with you, in your voice, before anything goes live. In our setups the follow-ups are drafted by AI but can wait for your one-tap approval before sending, and the personal touches — the day-1 call, the pricing opinion — stay yours.',
  },
  {
    q: 'Does this work with my brokerage or portal leads?',
    a: 'In most cases yes. If your lead source can send an email or a webhook, it can usually be connected — that includes most portal, brokerage and website form leads. We confirm your exact sources in the free audit before you pay anything.',
  },
  {
    q: 'What does a follow-up system cost?',
    a: `Our Follow-Up System — instant first reply, a follow-up sequence drafted for your approval, lead tagging and reminders — is ${PAID_PLANS[1].price} (founding price, and it includes everything in Lead Rescue). You can also start smaller with Lead Rescue at ${PAID_PLANS[0].price}. Full pricing is on our pricing page.`,
  },
  {
    q: 'What about past clients — is this only for new leads?',
    a: 'The first-week plan is for new leads, but the same system handles the long game: move-in anniversaries, yearly check-ins and market updates for past clients. Referrals usually come from people you stayed in touch with, not people you sold to once and never contacted again.',
  },
];

export default function RealtorFollowUpPage() {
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
        dangerouslySetInnerHTML={jsonLd([articleJsonLd, breadcrumbs('Guide: Realtor lead follow-up', PATH), faqJsonLd(FAQS)])}
      />
      <SiteNav activePath={PATH} ctaLabel="Free audit →" ctaHref={contactFor('free-audit')} />
      <main>
        <section className={`${styles.hero} ${styles.subHero}`}>
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Guide · December 2026</span>
            <h1 className={styles.h1}>Realtor lead follow-up: what the first 7 days should actually look like.</h1>
            <p className={styles.heroText}>
              A new enquiry from your website, a portal or your brokerage is warmest in the first minutes — and most
              agents lose it quietly over the following week, one unanswered day at a time. This guide lays out a
              simple first-week follow-up rhythm for Toronto and GTA realtors: what to send, when to send it, and
              which parts a system should handle so no lead depends on your memory.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={contactFor('free-audit')}>
                Get my free missed-lead audit <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="why-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Why the first week decides it</span>
            <h2 id="why-title" className={styles.h2}>Leads rarely say no. They just stop hearing from you.</h2>
            <div className={styles.proofGrid} data-reveal="">
              {WHY.map((c) => (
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

        <section className={styles.section} aria-labelledby="days-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>The plan</span>
            <h2 id="days-title" className={styles.h2}>Five touches across the first 7 days.</h2>
            <ol className={styles.steps} data-reveal="">
              {DAYS.map((s, i) => (
                <li key={s} className={styles.step}>
                  <h3>{i + 1}</h3>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
            <p className={styles.lead}>
              Notice what is <em>not</em> in the plan: daily pestering, fake urgency, or the same &ldquo;just checking
              in&rdquo; message five times. Every touch either helps, asks something easy, or makes the next step
              clear. That is what keeps a lead warm without burning your name.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-label="The first week at a glance">
          <div className={styles.wrap}>
            <figure className={styles.guideFigure} data-reveal="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/illustrations/follow-up-week.svg" alt="Diagram: five follow-up touches across the first seven days, from instant reply to a clear next step" loading="lazy" />
              <figcaption>Five touches, one week — the rhythm this guide walks through, step by step.</figcaption>
            </figure>
          </div>
        </section>

        <AuditBand />

        <section className={styles.section} aria-labelledby="split-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>System vs you</span>
            <h2 id="split-title" className={styles.h2}>Automate the schedule. Keep the relationship.</h2>
            <div className={styles.proofGrid} data-reveal="">
              {SPLIT.map((c) => (
                <div key={c.title} className={styles.card}>
                  <h3>{c.title}</h3>
                  <ul className={styles.features}>
                    {c.points.map((pt) => <li key={pt}><span>{pt}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className={styles.lead}>
              This is exactly the setup described on our page for{' '}
              <Link href="/for/realtors">real estate agents</Link>, and the reply-writing side of it is in the free{' '}
              <Link href="/playbook">realtor playbook: 25 AI prompts</Link> — copy-paste prompts for faster replies
              and follow-ups that land. The full list of what we build is on{' '}
              <Link href="/services">services</Link>, with honest pricing on the{' '}
              <Link href="/pricing">pricing page</Link>.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="next-title">
          <div className={styles.wrap}>
            <span className={styles.eyebrow}>Keep reading</span>
            <h2 id="next-title" className={styles.h2}>Related pages.</h2>
            <p className={styles.lead}>
              In a trades business instead? Our guide to{' '}
              <Link href="/guides/missed-call-text-back-for-trades">missed-call text-back for GTA trades</Link> covers
              the same first-reply idea for phone leads. Deciding how to set any of this up? Read{' '}
              <Link href="/guides/diy-automation-vs-hiring-help">DIY automation vs hiring help</Link> and the{' '}
              <Link href="/guides/how-to-choose-an-automation-partner">checklist for choosing an automation partner</Link>.
              And see the kind of work this becomes on <Link href="/#work">Our Work</Link>.
            </p>
          </div>
        </section>

        <FaqSection items={FAQS} />
        <FinalCta
          title="Find out how fast your leads get answered today."
          text="The free missed-lead audit tests how fast your form, phone and email answer an enquiry today, and sends a one-page fix plan. Use it yourself or with us."
        />
      </main>
      <BusinessFooter />
    </div>
  );
}
