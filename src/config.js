/**
 * Editable business details for the Nova Mobile concept.
 *
 * DEMO CONFIGURATION: Nova Mobile is a fictional brand. Every contact and
 * social value below is a placeholder and must be replaced with real,
 * verified business information before any real-world launch.
 */
export const config = {
  brand: {
    name: 'Nova Mobile',
    wordmark: 'NOVA',
    tagline: 'Technology, in your orbit.',
    concept: 'Fictional portfolio concept by Compass Digital',
    copyright: '© 2026 Nova Mobile — Fictional portfolio concept',
  },

  // Placeholder contact details: intentionally non-functional.
  contact: {
    email: { label: 'Email', value: 'hello@example.com (placeholder)', href: null },
    phone: { label: 'Phone', value: 'Phone number to be confirmed', href: null },
    location: { label: 'Visit', value: 'Store location to be confirmed', href: null },
  },

  // Neutral social placeholders: they do not link to real accounts.
  social: [
    { label: 'Instagram (placeholder)', href: null },
    { label: 'YouTube (placeholder)', href: null },
    { label: 'LinkedIn (placeholder)', href: null },
  ],

  // Display setting for SAMPLE prices only.
  currency: { code: 'USD', locale: 'en-US' },

  // Hero visual mode: "stills" (default) or "sequence" (canvas frames).
  HERO_MODE: 'stills',
  HERO_SEQUENCE: {
    path: './assets/hero/frames/frame_',
    extension: 'webp',
    digits: 4,
    frameCount: 120,
  },

  demo: {
    isDemo: true,
    notice:
      'Frontend preview with sample content. Products, prices and feedback are fictional; nothing is sold, sent or stored.',
  },
}

/** Formats a SAMPLE price for display. Not a real offer. */
export function formatSamplePrice(amount) {
  return new Intl.NumberFormat(config.currency.locale, {
    style: 'currency',
    currency: config.currency.code,
    maximumFractionDigits: 0,
  }).format(amount)
}
