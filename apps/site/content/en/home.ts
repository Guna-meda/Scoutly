import { ph } from './ph';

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
  notification: 'Priya replied to your note.',
  reply: 'Thanks for writing. Can you send two links to your work?',
  note: 'Follow-ups stop the moment someone replies.',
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
      body: 'Follow-ups end on a reply, a bounce or an opt-out. At most two follow-ups.',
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
    'Scoutly connects to your Gmail only when you choose to. It asks Google for two permissions:',
  permissions: [
    {
      title: 'Send',
      body: 'To send the emails you approved, from your own account.',
    },
    {
      title: 'Read, for Scoutly’s own threads',
      body: 'Read-only access, used only for the email threads Scoutly itself sent. This lets Scoutly tell when someone replies, an email bounces or someone opts out, so it can stop follow-ups.',
    },
  ],
  points: [
    'Scoutly does not read any other mail.',
    'Scoutly does not use your Gmail data for advertising and does not sell it.',
    'You can disconnect at any time.',
  ],
  linkText: 'Read how we handle Google user data in the privacy policy',
  linkHref: '/privacy#google-user-data',
} as const;

export const pricing = {
  heading: ph('pricing_headline'),
  plans: ph('pricing_plans'),
  price: ph('pricing_price_inr'),
  note: ph('pricing_note'),
} as const;

export const faq = {
  heading: 'Questions',
  items: [
    {
      q: 'Is Scoutly live yet?',
      a: 'Not yet. We are launching soon. Join the waitlist and we will email you the day we launch. Waitlist members also get free trials and early-member benefits.',
    },
    {
      q: 'What do I need to send Scoutly?',
      a: 'Your resume, or just tell Scoutly about your work. You do it all in a chat on WhatsApp.',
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
      q: 'Which email address does it send from?',
      a: 'Your own Gmail, so replies come straight to you.',
    },
    {
      q: 'What does Scoutly do with my Gmail?',
      a: 'You connect Gmail only when you choose to. Scoutly sends the emails you approved and reads only the threads it sent itself, to see replies, bounces and opt-outs. It reads no other mail. Send DISCONNECT in the chat to disconnect at any time.',
    },
    {
      q: 'What if a founder says stop?',
      a: 'Follow-ups stop on any reply, a bounce or an opt-out. Scoutly does not keep nudging.',
    },
    {
      q: 'Can I delete my data?',
      a: 'Yes. Use the data deletion request page. We confirm by email before we delete anything.',
    },
    {
      q: 'Will this get me an interview or a job?',
      a: "We can't promise that. Scoutly helps you write good emails and reach the right people. Replies are up to them.",
    },
  ],
  toggleLabel: 'Show or hide the answer',
} as const;

export const join = {
  heading: 'Scoutly is launching soon. Join the waitlist.',
  lead: 'We are releasing Scoutly soon. Leave your email and we will write to you the day we launch. Everyone on the waitlist also gets free trials and early-member benefits.',
  perksLabel: 'What you get for joining',
  perks: [
    'An email from us the moment Scoutly launches.',
    'Free trials, before anyone else.',
    'Early-member benefits.',
  ],
  emailLabel: 'Email',
  consentLabel:
    'I agree that Scoutly may email me about launch, early access, free trials and benefits. See the privacy page.',
  consentLinkText: 'privacy page',
  submit: 'Join the waitlist',
  sending: 'Sending',
  success: "You're on the list. We'll email you when Scoutly launches.",
  error: "That didn't work. Please try again in a moment.",
  rateLimited: 'Too many tries. Please wait a little and try again.',
  invalidEmail: 'Enter a valid email address.',
  consentRequired: 'Please tick the box to continue.',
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
  slaLine: `Response time: ${ph('deletion_sla')}`,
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
