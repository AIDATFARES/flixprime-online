import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-28';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“FlixPrime”, “we”, “us”)` : 'FlixPrime (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'FlixPrime Terms of Service: Orders, Screens & Use',
    metaDescription: 'FlixPrime terms of service for the best IPTV subscription: how orders work, how many screens each plan allows, household use, refunds and support rules.',
    description: 'The rules that apply when you use this website or take out a FlixPrime plan.',
    sections: [
      { h: '1. Who these terms are for', p: [`These terms cover every visitor of ${domain} and every subscription supplied by ${operator}. When you place an order, you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['FlixPrime provides access to an internet television service. Once your order is confirmed we send a login, which you type into a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel and VOD line-up changes over time. If a specific channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. The website itself takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a set number of screens play at once. You may install the player on more devices, but only that many can stream together.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or publishing it online is not allowed, and lines used that way may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to interfere with it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, yet the result also depends on your internet line, your device and third-party apps, none of which we control. We cannot promise an uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, FlixPrime is not liable for indirect or consequential loss arising from use of the service. Nothing in these terms removes the rights you hold as a consumer.'] },
      { h: '10. Changes to the terms', p: ['We may revise these terms from time to time. The date at the top of this page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'FlixPrime Privacy Policy: No Accounts, No Tracking',
    metaDescription: 'FlixPrime privacy policy: no customer accounts, no tracking cookies, forms that only open WhatsApp, the few subscription records we keep and your data rights.',
    description: 'What this website and the FlixPrime team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What this website collects', p: ['The site has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as your IP address, browser type and the pages requested, to deliver the site safely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp belongs to WhatsApp LLC / Meta, and its own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we hold only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records stay for as long as they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Who we share it with', p: ['We never sell personal data. We share it only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'FlixPrime Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'FlixPrime refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, you can ask for a refund. Full terms inside.',
    description: 'When a FlixPrime subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), picking a player or [freezing streams](/blog/stop-iptv-freezing/), are solved quickly. Please give the team the chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. How long that takes depends on the method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy limits the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'FlixPrime DMCA & Copyright Policy: Notices & Appeals',
    metaDescription: 'FlixPrime DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with FlixPrime, and how counter-notices are handled.',
    sections: [
      { h: '1. Where we stand', p: ['FlixPrime respects the rights of content owners and expects customers to do the same. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The physical or electronic signature of the rights holder, or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described well enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice containing your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscription of anyone who infringes copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
