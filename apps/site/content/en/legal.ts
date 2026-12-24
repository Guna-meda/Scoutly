import { CONTACT_EMAIL, SUPPORT_EMAIL } from './contact';
import { LEGAL_FACTS as F, LEGAL_NAME } from './legal-facts';
import { WHATSAPP_DISPLAY } from './whatsapp';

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
  /** When it differs from the shared effective date. */
  effective?: string;
  sections: LegalSection[];
};

export const legalCommon = {
  effectiveLabel: 'Effective date',
  effective: F.effectiveDate,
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
        'Once paid plans open, if you buy one: the plan, the amount, the date and the payment reference. You pay on a page of Cashfree, our payment provider. We give Cashfree your phone number and the amount, and we never see your card, bank or UPI details.',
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
          paragraphs: ['Your Gmail connection token is stored encrypted.', `${F.gmailStorage}.`],
        },
        {
          heading: 'Who receives it',
          paragraphs: [
            `${F.gmailRecipients}.`,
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
            `Retention: ${F.retention}.`,
            `You can ask us to delete your data at any time using the data deletion request page. Deletion requests: ${F.deletionTime}.`,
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
            `Scoutly can no longer send from your Gmail. Data Scoutly already stored is kept for the retention period above unless you ask us to delete it sooner using the data deletion request page. Retention: ${F.retention}.`,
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
      paragraphs: [`Services that process data for Scoutly: ${F.processors}.`],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        `Retention: ${F.retention}.`,
        'If you delete your data, we keep the record of a payment (plan, amount, date and payment reference) without your number or anything else that names you.',
      ],
    },
    {
      heading: 'Your choices',
      bullets: [
        'Ask us to delete your data at any time using the data deletion request page.',
        'This site sets no advertising or tracking cookies and loads no analytics.',
        'Ask questions or raise a complaint with our grievance officer.',
      ],
    },
    {
      heading: 'Who we are and how to reach us',
      paragraphs: [
        `Operator: ${F.operator}.`,
        `Grievance officer: ${F.grievanceOfficer}.`,
        `Contact: ${CONTACT_EMAIL}.`,
        `Deletion requests: ${F.deletionTime}.`,
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: 'Terms',
  effective: '24 December 2026',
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
      heading: 'Paid plans',
      paragraphs: [
        'Paid plans are not open yet. Once they open, sending emails needs a plan. Everything before that, including drafts and connecting Gmail, stays free.',
        'A plan is a one-time payment for 1, 7 or 30 days, with up to 3 emails a day. It does not renew on its own. You see the price before you pay.',
      ],
      links: [{ label: 'Refunds and cancellation', href: '/refunds' }],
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
        `Operator: ${LEGAL_NAME}, an individual in India.`,
        `Governing law: ${F.governingLaw}.`,
      ],
    },
  ],
};

/** Refund rule agreed by the owner on 2026-12-23. Do not change it without asking. */
export const refunds: LegalDoc = {
  title: 'Refunds and cancellation',
  effective: '24 December 2026',
  description: 'How paid plans, cancellation and refunds work at Scoutly.',
  intro:
    'Paid plans are not open yet, and nothing is charged today. This page explains how they will work when they open.',
  sections: [
    {
      heading: 'How paying works',
      bullets: [
        'A plan is a one-time payment for 1, 7 or 30 days of sending. There is no subscription and nothing renews on its own.',
        'You see the price and what the plan includes before you pay.',
        'Emails go out on weekdays between 9:00 and 18:00. A 1 day plan bought outside those hours starts at the next sending hour.',
        'When a plan ends, nothing more is charged unless you choose to buy another.',
      ],
    },
    {
      heading: 'Cancelling',
      bullets: [
        'You can stop using Scoutly at any time. Since nothing renews, there is no future charge to cancel.',
        'Emails you have not approved are never sent.',
      ],
    },
    {
      heading: 'When you get a full refund',
      paragraphs: ['Either of these is enough:'],
      bullets: ['No email was sent on the plan.', 'You paid, but the plan did not start.'],
    },
    {
      heading: 'When there is no refund',
      paragraphs: [
        'Once an email has been sent on a plan, we do not refund it, in full or in part. That includes when a startup does not reply, because replies are up to them.',
      ],
    },
    {
      heading: 'How to ask',
      paragraphs: [
        `Write to ${SUPPORT_EMAIL} with the phone number you use for Scoutly, the payment date and the amount. Refunds go back to the payment method you used.`,
      ],
      links: [{ label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` }],
    },
    {
      heading: 'Who runs Scoutly',
      paragraphs: [`Operator: ${LEGAL_NAME}, an individual in India.`],
    },
  ],
};

export const contactPage: LegalDoc = {
  title: 'Contact',
  effective: '24 December 2026',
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
      heading: 'Phone and WhatsApp',
      paragraphs: [
        `Message us on WhatsApp at ${WHATSAPP_DISPLAY}.`,
        'For anything about a draft or an email, just message Scoutly in your chat.',
      ],
    },
    {
      heading: 'Who runs Scoutly',
      paragraphs: [`Operator: ${LEGAL_NAME}, an individual in India.`],
    },
  ],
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
