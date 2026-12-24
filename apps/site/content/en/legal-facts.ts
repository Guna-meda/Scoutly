import { CONTACT_EMAIL } from './contact';

/** The owner's legal name exactly as registered with Cashfree, which checks that the site shows it. */
export const LEGAL_NAME = 'M I Gunavathi';

/**
 * Facts the legal pages state (owner-supplied 2026-12-20, via the project coordinator).
 * Retention, deletion and processors match the backend's docs/PRIVACY_NOTICE.md and docs/DEPLOYMENT.md.
 */
export const LEGAL_FACTS = {
  effectiveDate: '23 December 2026',
  operator: 'Guna, an individual in India, who runs Scoutly',
  grievanceOfficer: `Guna, ${CONTACT_EMAIL}`,
  deletionTime:
    'we act within 30 days. Deleted data leaves our live systems at once and is gone from every backup within 30 days',
  retention:
    'we keep your data while you use Scoutly, until you ask us to delete it. Message text and uploaded files are cleared after 90 days. Encrypted backups are kept for at most 30 days',
  processors:
    'OpenAI (reads the text of your messages and resume to understand them and write drafts), Microsoft Azure in Central India (our server, where the data is stored), Meta (WhatsApp, which carries the chat), Google (Gmail, which sends the emails you approve), Bright Data (reads a public LinkedIn profile you share), Vercel (hosts this website) and, once paid plans open, Cashfree (takes payments)',
  gmailStorage:
    'The token is encrypted with AES-256-GCM before it is stored on our own server at Microsoft Azure in Central India, whose disks are also encrypted. Only the part of Scoutly that sends your approved emails can decrypt it',
  gmailRecipients:
    'Your Gmail token and address stay on our server at Microsoft Azure. We do not give them to any other service',
  governingLaw: 'the laws of India; courts in India decide any dispute',
} as const;
