import { globalSchema } from './schema';
import { WHATSAPP_HREF } from './whatsapp';

export const global = globalSchema.parse({
  siteName: 'Scoutly',
  homeLinkLabel: 'Scoutly home',
  primaryButton: 'Chat on WhatsApp',
  ctaHref: WHATSAPP_HREF ?? '/#join',
  secondaryButton: 'Chat on WhatsApp',
  nav: {
    howItWorks: 'How it works',
    pricing: 'Pricing',
    faq: 'FAQ',
    contact: 'Contact',
  },
  mainNavLabel: 'Main',
  menu: { label: 'Menu', panelLabel: 'Main menu' },
  helpLabel: 'Help and FAQ',
  sampleTag: 'Sample',
  skipToContent: 'Skip to content',
  footerDisclaimer: 'Scoutly is not affiliated with WhatsApp or Meta.',
  notFound: {
    title: 'Page not found',
    body: 'That page does not exist. Head back home.',
    homeLink: 'Back to home',
  },
});
