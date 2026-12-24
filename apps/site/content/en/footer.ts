import { global } from './global';
import { CONTACT_EMAIL } from './contact';
import { LEGAL_NAME } from './legal-facts';
import { footerSchema } from './schema';
import { WHATSAPP_HREF } from './whatsapp';

export const footer = footerSchema.parse({
  tagline: 'A talent agent on WhatsApp. You press SEND.',
  exploreLabel: 'Explore',
  exploreLinks: [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'About us', href: '/#about' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Frequently asked questions', href: '/#faq' },
    { label: 'Chat on WhatsApp', href: WHATSAPP_HREF ?? '/#join' },
  ],
  legalLabel: 'Legal',
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Refunds and cancellation', href: '/refunds' },
    { label: 'Contact', href: '/contact' },
    { label: 'Data deletion request', href: '/data-deletion' },
  ],
  contactLabel: 'Contact',
  contactValue: CONTACT_EMAIL,
  languageNote: 'English for now. More languages later.',
  operatorLine: `Scoutly is operated by ${LEGAL_NAME}.`,
  disclaimer: global.footerDisclaimer,
});
