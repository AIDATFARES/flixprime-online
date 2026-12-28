/**
 * FlixPrime — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for FlixPrime.
 */

export const site = {
  name: 'FlixPrime',
  shortName: 'FlixPrime',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Flix Prime', 'FlixPrime IPTV', 'Flix Prime IPTV', 'Flix Prime TV', 'flixprime.online'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-28',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.flixprime.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'One IPTV subscription for live sport, new films and whole series in up to 4K.',
  description:
    'FlixPrime IPTV gives homes in the USA, Canada and Europe 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, 1 to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/flixprime-share.png',
  themeColor: '#0c1a1c',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi FlixPrime, can you tell me more about your IPTV plans?',
  header: 'Hi FlixPrime, I have a quick question before I order.',
  support: 'Hi FlixPrime, I need a hand with my setup.',
  help: (topic) => `Hi FlixPrime, I read the help article "${topic}" but the problem is still there.`,
  installation: (device) => `Hi FlixPrime, could you guide me through installing the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi FlixPrime, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi FlixPrime, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hi FlixPrime, can you check that the channels I watch are in your line-up?',
  category: (name) => `Hi FlixPrime, what does your ${name} section include?`,
  freeTrial: 'Hi FlixPrime, I would like a free trial to test the service on my TV.',
  reseller: (credits, price) =>
    credits
      ? `Hi FlixPrime, I am looking at the ${credits}-credit reseller pack (${price}).`
      : 'Hi FlixPrime, I would like to know how your reseller program works.',
  resellerDemo: 'Hi FlixPrime, could you show me the reseller panel before I buy credits?',
  footer: 'Hi FlixPrime, I have a question for the team.',
};
