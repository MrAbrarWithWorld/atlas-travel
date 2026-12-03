'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { PAY_LINKS, isLivePayLink, type PayLinkKey } from './pay-links';

/**
 * Pay button for /pay. Renders with a safe fallback href (the contact form);
 * on mount, if a real Stripe Payment Link has been pasted into pay-links.ts,
 * the href is swapped to it — the same pattern as news.getatlas.ca/pay.
 */
export default function PayButton({
  linkKey,
  fallback,
  className,
  children,
}: {
  linkKey: PayLinkKey;
  fallback: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const live = isLivePayLink(PAY_LINKS[linkKey]);

  useEffect(() => {
    const url = PAY_LINKS[linkKey];
    if (isLivePayLink(url) && ref.current) {
      ref.current.setAttribute('href', url);
    }
  }, [linkKey]);

  return (
    <a
      ref={ref}
      className={className}
      href={live ? PAY_LINKS[linkKey] : fallback}
      {...(live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
