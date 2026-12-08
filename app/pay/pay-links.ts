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
  pilot249: 'https://buy.stripe.com/00w28q79F41wdhoaCogEg05',
  standard499: 'https://buy.stripe.com/cNifZgdy3gOi4KSeSEgEg06',
  business999: 'https://buy.stripe.com/14A8wO9hN41w1yG4e0gEg07',
  custom: 'https://buy.stripe.com/5kQeVc3XtapU6T06m8gEg08',
} as const;

export type PayLinkKey = keyof typeof PAY_LINKS;

export function isLivePayLink(value: string) {
  return value.startsWith('https://buy.stripe.com/');
}
