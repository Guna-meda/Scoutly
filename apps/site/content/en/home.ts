import { LEGAL_FACTS, LEGAL_NAME } from './legal-facts';

/** Home page copy beyond the hero and stage. Source: docs/site/CONTENT.md sections 1 to 10. */

export const heroExtra = {
  deviceAriaLabel: 'Chat preview that cycles through three steps',
};

export const features = {
  label: 'What Scoutly does',
  items: [
    { label: 'Simple', line: 'Send your resume, or tell Scoutly about your work.' },
    { label: 'Specific', line: 'Matches come with a source and a reason.' },
    { label: 'Yours', line: 'You approve every email before it leaves.' },
  ],
  linkNote: 'See how it works',
} as const;

export const replies = {
  heading: 'Replies come to you',
  notification: 'New email from Priya in your Gmail.',
  reply: 'Thanks for writing. Can you send two links to your work?',
  note: 'Replies land in your own Gmail. Tell Scoutly, and the follow-ups stop.',
  deviceLabel: 'Notification and reply',
} as const;

export const find = {
  heading: 'How Scoutly gets you to the right person',
  steps: [
    {
      title: "Understand what you're looking for",
      body: 'Your skills, experience, interests, and the kind of opportunity you want.',
    },
    {
      title: 'Find relevant startups',
      body: 'Discover companies that match your profile, including startups that may not have advertised open roles.',
    },
    {
      title: 'Find a reason to reach out',
      body: 'Look for hiring activity, recent funding, team growth, product launches, and other relevant public updates.',
    },
    {
      title: 'Identify the right person',
      body: 'Find a relevant founder, hiring manager, or team lead instead of sending your message to a generic inbox.',
    },
    {
      title: 'Get a personalized introduction',
      body: 'Get a relevant contact address and a tailored outreach draft. Review it and decide whether to send.',
    },
  ],
  note: 'Not just a list of startups. A relevant company, the person to contact, and a reason to reach out.',
  stepLabel: 'Step {n}',
} as const;

export const emailCompare = {
  heading: 'Short and specific beats long and polite.',
  goodLabel: 'Scoutly draft',
  badLabel: 'What we avoid',
  good: [
    'Hi Priya,',
    "I'm Aarav, a frontend engineer. I rebuilt my last team's checkout flow and moved it onto a shared component library.",
    "Your public roadmap says Fernway is taking its product to mobile web next, and I've spent two years on exactly that.",
    'Would a 15-minute call this week make sense? My resume is attached.',
    'Thanks, Aarav',
  ],
  /** Segments of the typical email; `bad` ones are struck through and carry a callout. */
  bad: [
    { text: 'Hi ' },
    { text: '[Name]', bad: 'Placeholder' },
    { text: ', I am writing to express my keen interest in any opportunities at ' },
    { text: 'your esteemed company', bad: 'Generic praise' },
    { text: '. I am a ' },
    {
      text: 'hard-working, passionate team player with excellent communication skills',
      bad: 'No specifics',
    },
    { text: ' and a proven track record. Please find my CV attached. ' },
    {
      text: 'I look forward to hearing from you at your earliest convenience.',
      bad: 'No clear ask',
    },
  ],
  tooLong: 'Too long',
  standard: 'About 60 to 90 words. One clear ask. Only facts you confirmed.',
} as const;

/**
 * The inbox challenge. Describes the backend's resume check (ADR-0026): only well-known copies with nothing of
 * the person's own hold the emails. Real work told vaguely does not, so do not say that it does.
 * The jokes are on the overused projects, never on the person, their college, grades or English.
 */
export const challenge = {
  label: 'The inbox challenge',
  heading: 'Founders have met the to-do app.',
  lead: 'And the chat app, and the Netflix clone. All great practice, so keep them. They just look the same from inside an inbox.',
  inboxTitle: "A founder's inbox",
  seen: 'Seen it',
  passed: 'New!',
  clones: [
    { subject: 'My to-do app', preview: 'Buy milk: pending since the demo.' },
    { subject: 'My Netflix clone', preview: 'Like Netflix, minus the shows.' },
    { subject: 'My tic-tac-toe game', preview: 'It was a draw. Again.' },
    { subject: 'My chat app', preview: 'Two users. Both are me.' },
    { subject: 'Sales dashboard', preview: 'Sales are up. The shop is not real.' },
  ],
  winner: {
    subject: 'I built this. It has real users.',
    preview: "My uncle's shop runs on it. He reports every bug by phone.",
  },
  cardTitle: 'Your challenge: one real detail.',
  cardLead: 'Just one. Any of these will do:',
  ways: [
    'Something you added or changed yourself',
    'Someone who actually uses it',
    'A problem you hit, and how you solved it',
  ],
  rule: 'If your resume has only projects like these, Scoutly holds the emails and asks you for that detail. Tell it in the chat, in your own words, and you are through.',
  fair: 'Nothing to share yet? Scoutly suggests one small thing to try, and you can come back. Your college, grades and English are never part of this.',
  why: 'Yes, we are strict about it. A cold email should still mean something when it lands.',
} as const;

export const control = {
  heading: 'You stay in control.',
  items: [
    {
      title: 'You approve every email.',
      body: 'Nothing goes out unseen. Reply SEND, EDIT or DISCARD.',
    },
    { title: 'It sends from your Gmail.', body: 'Replies come straight to you.' },
    {
      title: 'Public information only.',
      body: 'Scoutly does not read private data.',
    },
    {
      title: 'It stops when it should.',
      body: 'Scoutly asks before every follow-up, and you approve each one. At most two. Tell it someone replied, and it stops.',
    },
    {
      title: 'Delete your data.',
      body: 'Ask, and we delete it.',
    },
    { title: 'Nothing invented.', body: 'Every claim comes from facts you confirmed.' },
  ],
} as const;

export const gmail = {
  heading: 'How Scoutly uses your Gmail',
  intro:
    'Scoutly connects to your Gmail only when you choose to. It asks Google for one Gmail permission:',
  permissions: [
    {
      title: 'Send',
      body: 'To send the emails you approved, and the follow-ups you approved, from your own account.',
    },
  ],
  points: [
    'Scoutly cannot read your mail. It does not see your inbox, your sent mail or the replies you get.',
    'About 4 working days after an email goes out, Scoutly asks you on WhatsApp whether anyone replied. It writes a follow-up only if you say no, and sends it only after your SEND.',
    'Scoutly does not use your Gmail data for advertising and does not sell it.',
    'You can disconnect at any time.',
  ],
  linkText: 'Read how we handle Google user data in the privacy policy',
  linkHref: '/privacy#google-user-data',
} as const;

/**
 * Prices are the owner's (2026-12-23) and must match PASS_*_INR in the backend.
 * Payments are not live yet. When they are, change `note` and the intro of the refunds page.
 */
export const pricing = {
  heading: 'Pricing',
  description: 'What Scoutly costs: ₹29 for 1 day, ₹129 for 7 days or ₹299 for 30 days of sending.',
  intro:
    'Free to try. Pay only to send. Chatting, finding startups, drafting emails and connecting Gmail are free. A sending plan lets Scoutly send the emails you approve.',
  plans: [
    { name: 'Sending plan, 1 day', price: '₹29' },
    { name: 'Sending plan, 7 days', price: '₹129' },
    { name: 'Sending plan, 30 days', price: '₹299' },
  ],
  planNote: 'One-time payment. Up to 3 emails a day.',
  note: 'Paid plans are not open yet: we start taking payments once our payment provider has approved us. These are the full prices, in Indian rupees. Nothing renews on its own.',
  linkText: 'Read about refunds and cancellation',
  linkHref: '/refunds',
  pageLinkText: 'See the pricing page',
  pageLinkHref: '/pricing',
  details: [
    {
      heading: 'What is free (₹0)',
      bullets: [
        'Chatting with Scoutly on WhatsApp.',
        'Finding startups that fit you, and the right person to write to.',
        'Drafting your emails and changing them.',
        'Connecting your Gmail.',
      ],
    },
    {
      heading: 'What a sending plan includes',
      bullets: [
        'Sending the emails you approve from your own Gmail, up to 3 a day.',
        'Sending the follow-ups you approve, at most two for each email. They count towards the 3 a day.',
        'Emails go out on weekdays between 9:00 and 18:00.',
        'Every plan includes the same things. Only the number of days is different.',
      ],
    },
  ],
} as const;

export const about = {
  heading: 'About us',
  body: [
    `Scoutly is run by ${LEGAL_NAME}, an individual in India.`,
    'It is a talent agent on WhatsApp for people looking for work. It finds startups that fit you, drafts a short email to the right person there, and sends it from your own Gmail once you approve it.',
  ],
  linkText: 'Contact us',
  linkHref: '/contact',
} as const;

export const faq = {
  heading: 'Questions',
  items: [
    {
      q: 'How do I start?',
      a: 'Tap Chat on WhatsApp and say hi. Scoutly asks for your resume and takes it from there. Nothing is sent until you reply SEND.',
    },
    {
      q: 'How does Scoutly find startups?',
      a: 'From public information such as careers pages, funding news and founder posts. It includes startups with no open role, and tells you whether each one is hiring or a cold intro.',
    },
    {
      q: 'Will Scoutly send emails without asking me?',
      a: 'No. You see the exact draft first. Nothing is sent until you reply SEND. You can also EDIT or DISCARD.',
    },
    {
      q: 'What does Scoutly do with my Gmail?',
      a: 'You connect Gmail only when you choose to. Scoutly asks Google only for permission to send, so it cannot read your mail. It sends the emails you approved, from your own account. Send DISCONNECT in the chat to disconnect at any time.',
    },
    {
      q: 'What if a founder replies or says stop?',
      a: 'Replies go straight to your Gmail. Tell Scoutly they replied or asked you to stop, and it ends the follow-ups to that person. It asks you before every follow-up anyway, and sends at most two.',
    },
    {
      q: 'Can I delete my data?',
      a: 'Yes. Use the data deletion request page. We confirm by email before we delete anything.',
    },
  ],
  toggleLabel: 'Show or hide the answer',
} as const;

export const join = {
  heading: 'Start on WhatsApp.',
  lead: 'Say hi to Scoutly on WhatsApp and send your resume. It finds startups that fit you and drafts each email. Nothing goes out until you reply SEND.',
  button: 'Chat on WhatsApp',
  /** Shown instead of the button when NEXT_PUBLIC_WHATSAPP_NUMBER is not set. */
  notSet: 'The WhatsApp link is not set up yet.',
} as const;

export const deletion = {
  title: 'Data deletion request',
  intro:
    'Ask us to delete the data Scoutly holds about you. We will confirm by email before we delete anything.',
  emailLabel: 'Email you used with Scoutly',
  detailsLabel: 'What should we delete? (optional)',
  consentLabel: 'I confirm this request is about my own data.',
  submit: 'Send deletion request',
  sending: 'Sending',
  success: 'Request received. We will email you to confirm.',
  error: "That didn't work. Please try again.",
  rateLimited: 'Too many tries. Please wait a little and try again.',
  invalidEmail: 'Enter a valid email address.',
  consentRequired: 'Please tick the box to continue.',
  slaLine: `Response time: ${LEGAL_FACTS.deletionTime}.`,
} as const;

export const teams = {
  heading: 'We look where startups show up.',
  before: 'Scoutly scans ',
  items: [
    { name: 'Y Combinator', detail: 'New batches and the companies in them.' },
    { name: 'Product Hunt', detail: 'Fresh launches, the day they go live.' },
    { name: 'TechCrunch', detail: 'Funding rounds and launch news.' },
    { name: 'Crunchbase', detail: 'Who raised, how much and when.' },
    { name: 'Wellfound', detail: 'Startup jobs and hiring signals.' },
  ],
  between: [', ', ', ', ', ', ' and '],
  after:
    ', plus funding news, careers pages and literally the rest of the internet, looking for startups that just raised, launched or started hiring.',
  detailLabel: 'About this source',
  tones: ['yellow', 'blue', 'white', 'pink', 'blue'],
} as const;
