// ============================================================================
// PAYMENT LINK CONFIG — the ONLY place Stripe payment links live on this site.
// (Mirrors the PAY_LINKS block on news.getatlas.ca/pay.)
//
// The owner creates the Stripe Payment Links in the Stripe app. When a real
// link (an https://buy.stripe.com/… URL) is ready, replace the matching
// placeholder value below with it — that single edit makes the matching Pay
// button on /pay live. Until a value starts with "https://buy.stripe.com/",
// its button safely falls back to the contact form instead of a dead link.
// ============================================================================

export const PAY_LINKS = {
  pilot249: 'PAYLINK-PILOT-249',
  standard499: 'PAYLINK-STANDARD-499',
  business999: 'PAYLINK-BUSINESS-999',
  custom: 'PAYLINK-CUSTOM-AMOUNT',
} as const;

export type PayLinkKey = keyof typeof PAY_LINKS;

export function isLivePayLink(value: string) {
  return value.startsWith('https://buy.stripe.com/');
}
