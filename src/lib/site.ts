/**
 * Site-wide constants. Values that come from env vars are read at build time
 * (NEXT_PUBLIC_* vars are inlined into the client bundle).
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://cesarmelchor.me';

export const CONTACT_EMAIL = 'hello@cesarmelchor.me';

/** Booking page (Calendly, Cal.com, etc.). When unset, booking CTAs scroll to the contact form. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || '';

/**
 * Props for a "Book a free 20-minute call" link. External booking URLs open in
 * a new tab; without one, the link falls back to the contact form.
 */
export function bookingLinkProps(fallbackHref = '#contact') {
  return BOOKING_URL
    ? { href: BOOKING_URL, target: '_blank', rel: 'noopener noreferrer' }
    : { href: fallbackHref };
}

/**
 * TODO(Cesar): starting project price, e.g. '$3,000'. While empty, the pricing
 * sentence is hidden and only the fixed-price quote line shows.
 */
export const PROJECT_STARTING_PRICE = '';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/cesarmelchor/';
export const GITHUB_URL = 'https://github.com/zeecnla';

export const PERSONAL_LINKS = [
  { name: 'X (Twitter)', url: 'https://twitter.com/zeecnla' },
  { name: 'YouTube', url: 'https://www.youtube.com/@zeecnla' },
  { name: 'Twitch', url: 'https://www.twitch.tv/zeecnla' },
];

export const HERO_SUBHEADLINE =
  'I replace paper forms, spreadsheets, and manual data entry with simple apps your team will actually use.';

export const TRUST_LINE = '9+ years building secure software for government and enterprise.';

/** Meta Pixel ID for the ads landing page. The pixel loads only when this is set. */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';
