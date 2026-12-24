import { global } from './global';
import { CONTACT_EMAIL } from './contact';
import { footerSchema } from './schema';
import { WHATSAPP_HREF } from './whatsapp';

export const footer = footerSchema.parse({
  tagline: 'A talent agent on WhatsApp. You press SEND.',
  exploreLabel: 'Explore',
  exploreLinks: [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Frequently asked questions', href: '/#faq' },
    { label: 'Chat on WhatsApp', href: WHATSAPP_HREF ?? '/#join' },
  ],
  legalLabel: 'Legal',
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Contact', href: '/contact' },
    { label: 'Data deletion request', href: '/data-deletion' },
  ],
  contactLabel: 'Contact',
  contactValue: CONTACT_EMAIL,
  languageNote: 'English for now. More languages later.',
  /** The owner's legal name exactly as registered with Cashfree, which checks that the site shows it. */
  operatorLine: 'Scoutly is operated by M I Gunavathi.',
  disclaimer: global.footerDisclaimer,
});
