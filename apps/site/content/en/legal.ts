import { CONTACT_EMAIL, SUPPORT_EMAIL } from './contact';
import { ph } from './ph';

/**
 * Plain-language drafts that describe only what the product does (docs/site/CONTENT.md).
 * Legal specifics are placeholders for the owner and a lawyer. Never invent them here.
 */
export type LegalLink = { label: string; href: string };
export type LegalBody = {
  paragraphs?: string[];
  bullets?: string[];
  /** Links shown after the text. External links open in the same tab. */
  links?: LegalLink[];
};
export type LegalSection = LegalBody & {
  heading: string;
  /** Anchor id, so other pages can link to the section. */
  id?: string;
  subsections?: (LegalBody & { heading: string })[];
};
export type LegalDoc = {
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

export const legalCommon = {
  banner: 'Draft, pending lawyer review.',
  effectiveLabel: 'Effective date',
  effective: ph('effective_date'),
  backHome: 'Back to home',
};

const whatWeDo = [
  'You chat with Scoutly on WhatsApp. You send your resume or tell Scoutly about your work.',
  'Scoutly finds early-stage startups that fit you, using public sources only, and finds the right person to write to.',
  'Scoutly drafts a short email from facts you confirmed. Nothing is sent until you reply SEND. You can also EDIT or DISCARD.',
  'Emails are sent from your own Gmail. Scoutly cannot read your mailbox. About 4 working days after an email goes out, it asks you on WhatsApp whether anyone replied, and drafts a follow-up only if you say no. Each follow-up is sent only after your SEND, and there are at most two.',
];

export const privacy: LegalDoc = {
  title: 'Privacy',
  description:
    'What Scoutly collects, how it uses your Google user data, and how you can delete it.',
  intro:
    'This page explains in plain words what data Scoutly uses and the choices you have. It is written with India’s Digital Personal Data Protection Act in mind.',
  sections: [
    { heading: 'What Scoutly does', bullets: whatWeDo },
    {
      heading: 'What we collect',
      bullets: [
        'What you send us on WhatsApp: your resume, your messages and the work details you confirm.',
        'Your email address and the Gmail connection you approve, so emails can go from your own account.',
        'Links you share, such as a portfolio or LinkedIn page: we read the public details on that page to build your profile.',
      ],
    },
    {
      heading: 'Google user data',
      id: 'google-user-data',
      paragraphs: [
        'Scoutly’s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.',
        'This section covers what we receive from your Google Account when you connect Gmail. You connect Gmail only when you choose to.',
      ],
      links: [
        {
          label: 'Google API Services User Data Policy',
          href: 'https://developers.google.com/terms/api-services-user-data-policy',
        },
      ],
      subsections: [
        {
          heading: 'What Google user data we access',
          paragraphs: ['Scoutly asks Google for one Gmail permission, and for your email address.'],
          bullets: [
            'Send email from your account (technical name: gmail.send). Used by the feature that sends the emails you approved with SEND, from your own Gmail, and the follow-ups you approved the same way. It is needed because the email must go from your address. It does not let Scoutly read, list, change or delete anything in your mailbox.',
            'Your email address (technical names: openid and email), so Scoutly knows which address the emails come from.',
            'Scoutly does not ask for permission to read your mail. It cannot open your inbox, your sent mail or the replies you get. You tell Scoutly in the chat when someone replied, an email bounced or someone asked you to stop.',
          ],
        },
        {
          heading: 'How we use it',
          bullets: [
            'To send the emails you approved, and the follow-ups you approved, from your own address and in the same email thread.',
            'To know which Gmail address the emails come from.',
            'For nothing else.',
          ],
        },
        {
          heading: 'How it is stored and protected',
          paragraphs: [
            'Your Gmail connection token is stored encrypted.',
            `Other storage and protection details: ${ph('gmail_storage_details')}.`,
          ],
        },
        {
          heading: 'Who receives it',
          paragraphs: [
            `Services that process data for Scoutly: ${ph('data_processors')}.`,
            'We do not sell Google user data and we do not share it for advertising.',
          ],
        },
        {
          heading: 'What we never do with it',
          bullets: [
            'We do not use Gmail data for advertising, and we do not sell it.',
            'We do not use Gmail data to train generalized machine-learning models.',
            'No person at Scoutly reads your Gmail data, except with your agreement for specific data, for security, to follow the law, or in aggregated internal operations that are not tied to you.',
          ],
        },
        {
          heading: 'How long we keep it, and deletion',
          paragraphs: [
            `Retention period: ${ph('retention_period')}.`,
            `You can ask us to delete your data at any time using the data deletion request page. Deletion requests are answered within: ${ph('deletion_sla')}.`,
          ],
        },
        {
          heading: 'How to disconnect Gmail',
          bullets: [
            'In your WhatsApp chat with Scoutly, send DISCONNECT.',
            'Or remove Scoutly in your Google Account permissions page.',
          ],
          links: [
            {
              label: 'Google Account permissions page',
              href: 'https://myaccount.google.com/permissions',
            },
          ],
        },
        {
          heading: 'What happens after you disconnect',
          paragraphs: [
            `Scoutly can no longer send from your Gmail. Data Scoutly already stored is kept for the retention period above unless you ask us to delete it sooner using the data deletion request page. Retention: ${ph('retention_period')}.`,
          ],
        },
      ],
    },
    {
      heading: 'What we use it for',
      bullets: [
        'To find startups that fit you and to draft emails you approve.',
        'To send the follow-ups you approved on the same email thread, and to stop them when you tell us someone replied or asked you to stop.',
      ],
    },
    {
      heading: 'What we do not do',
      bullets: [
        'We do not send anything without your SEND.',
        'Public information only. Scoutly does not read private data.',
        'We do not invent facts about you.',
        'We do not sell your data. We load no advertising or tracking before you agree.',
      ],
    },
    {
      heading: 'Who handles your data',
      paragraphs: [`Services that process data for Scoutly: ${ph('data_processors')}.`],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [`Retention period: ${ph('retention_period')}.`],
    },
    {
      heading: 'Your choices',
      bullets: [
        'Ask us to delete your data at any time using the data deletion request page.',
        'Change your cookie and analytics choice on the cookie preferences page.',
        'Ask questions or raise a complaint with our grievance officer.',
      ],
    },
    {
      heading: 'Who we are and how to reach us',
      paragraphs: [
        `Operator: ${ph('legal_entity')}.`,
        `Grievance officer: ${ph('grievance_officer')}.`,
        `Contact: ${CONTACT_EMAIL}.`,
        `Deletion requests are answered within: ${ph('deletion_sla')}.`,
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: 'Terms',
  description: 'The terms for using Scoutly.',
  intro: 'These terms describe how Scoutly works and what we expect from each other.',
  sections: [
    { heading: 'What Scoutly is', bullets: whatWeDo },
    {
      heading: 'Your part',
      bullets: [
        'Give us true facts about yourself. Emails are drafted only from what you confirm.',
        'Read each draft. You decide whether to SEND, EDIT or DISCARD it.',
        'Use Scoutly for your own job search, not for spam.',
      ],
    },
    {
      heading: 'No promises about outcomes',
      paragraphs: [
        'We cannot promise interviews, jobs or replies. Scoutly helps you write good emails and reach the right people. Replies are up to them.',
      ],
    },
    {
      heading: 'WhatsApp and Meta',
      paragraphs: [
        'Scoutly is not affiliated with WhatsApp or Meta. You chat with it on WhatsApp.',
      ],
    },
    {
      heading: 'Stopping',
      paragraphs: [
        'You can stop at any time. You can also ask us to delete your data using the data deletion request page.',
      ],
    },
    {
      heading: 'The legal details',
      paragraphs: [
        `Operator: ${ph('legal_entity')}.`,
        `Governing law and courts: ${ph('governing_law')}.`,
      ],
    },
  ],
};

export const refunds: LegalDoc = {
  title: 'Refunds and cancellation',
  description: 'How paid passes, cancellation and refunds work at Scoutly.',
  intro:
    'Scoutly is free to use right now, and nothing is charged. This page explains how paid passes will work when they start.',
  sections: [
    {
      heading: 'How paying works',
      bullets: [
        'Paid passes are one-time payments. There is no subscription and nothing renews on its own.',
        'You see the price and what the pass includes before you pay.',
        'When a pass ends, nothing more is charged unless you choose to buy another.',
      ],
    },
    {
      heading: 'Cancelling',
      bullets: [
        'You can stop using Scoutly at any time. Since nothing renews, there is nothing to cancel to avoid a future charge.',
        'Emails you have not approved are never sent, so stopping leaves nothing waiting to go out.',
        'You can also ask us to delete your data using the data deletion request page.',
      ],
    },
    {
      heading: 'Refunds',
      bullets: [
        'If you were charged twice, or charged for a pass you could not use because of a fault on our side, we refund it.',
        `To ask for a refund, write to ${SUPPORT_EMAIL} from the phone number or email you used, with the payment date and amount.`,
        `Approved refunds go back to the original payment method within ${ph('refund_processing_time')}.`,
        'We cannot refund a pass because a startup did not reply. Replies are up to them.',
      ],
    },
    {
      heading: 'The legal details',
      paragraphs: [`Operator: ${ph('legal_entity')}.`],
    },
  ],
};

export const contactPage: LegalDoc = {
  title: 'Contact',
  description: 'How to reach the people behind Scoutly.',
  intro: 'Write to the address that fits, and we will reply by email.',
  sections: [
    {
      heading: 'Help, payments and refunds',
      paragraphs: [`Write to ${SUPPORT_EMAIL}.`],
      links: [{ label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` }],
    },
    {
      heading: 'Privacy and your data',
      paragraphs: [
        `Write to ${CONTACT_EMAIL}. To delete your data, you can also use the data deletion request page.`,
      ],
      links: [
        { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        { label: 'Data deletion request', href: '/data-deletion' },
      ],
    },
    {
      heading: 'On WhatsApp',
      paragraphs: ['For anything about a draft or an email, just message Scoutly in your chat.'],
    },
    {
      heading: 'Who runs Scoutly',
      paragraphs: [`Operator: ${ph('legal_entity')}.`],
    },
  ],
};

export const security: LegalDoc = {
  title: 'Security',
  description: 'How to report a security problem.',
  intro:
    'If you find a security problem in Scoutly or this site, please tell us first so we can fix it.',
  sections: [
    {
      heading: 'Report a problem',
      paragraphs: [
        `Write to ${ph('security_contact')} with what you found and how to reproduce it.`,
        'Please give us reasonable time to fix it before sharing details publicly.',
      ],
    },
    {
      heading: 'What helps',
      bullets: [
        'Do not access, change or delete other people’s data.',
        'Do not run attacks that slow the service down for others.',
        'Tell us the page or step where it happens.',
      ],
    },
    {
      heading: 'How we handle your data',
      bullets: [
        'Emails go from your own Gmail, and only after you reply SEND.',
        'We use public sources only.',
        'You can ask us to delete your data at any time.',
      ],
    },
  ],
};

export const cookies = {
  title: 'Cookie preferences',
  description: 'See and change your cookie and analytics choice.',
  intro:
    'This site sets no advertising or tracking cookies. Optional, privacy-friendly analytics load only if you agree, and only once a provider is set up.',
  stateLabel: 'Your choice now:',
  states: {
    granted: 'Analytics allowed',
    denied: 'Analytics declined',
    unset: 'No choice yet (nothing optional is loaded)',
  },
  accept: 'Allow analytics',
  decline: 'Decline analytics',
  saved: 'Saved on this device.',
  storageNote: 'Your choice is stored in this browser only.',
  providerLine: `Analytics provider: ${ph('analytics_provider')}.`,
  unavailable: 'Your browser does not allow saving this choice. Nothing optional is loaded.',
};

export const dataDeletionPage = {
  description: 'Ask Scoutly to delete your data.',
  revokeHeading: 'First, you can disconnect Gmail yourself',
  revokeIntro: 'There are two ways to take back Gmail access right now, without waiting for us:',
  revokeSteps: [
    'In your WhatsApp chat with Scoutly, send DISCONNECT.',
    'Or open your Google Account permissions page and remove Scoutly.',
  ],
  revokeLink: {
    label: 'Google Account permissions page',
    href: 'https://myaccount.google.com/permissions',
  },
  deletedHeading: 'What we delete',
  deletedIntro:
    'When we act on a deletion request, we delete the data we hold about you that is listed under “What we collect” in the privacy policy:',
  deletedItems: [
    'Your resume, your WhatsApp messages and the work details you confirmed.',
    'Your email address and the stored Gmail connection.',
  ],
  deletedNote:
    'Disconnecting Gmail stops Scoutly from sending. It does not delete stored data by itself. Send a request below for that.',
  formHeading: 'Request deletion',
};
