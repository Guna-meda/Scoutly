import { heroSchema } from './schema';

export const hero = heroSchema.parse({
  eyebrow: 'A talent agent on WhatsApp',
  h1: 'Find startups that fit you. Email the person who hires.',
  lead: 'Scoutly finds early-stage startups that fit you, finds the right person to write to, and drafts a short email from your own work. Nothing goes out until you reply SEND.',
  button: 'Join the waitlist',
  smallLine: 'No emails sent without your SEND.',
});
