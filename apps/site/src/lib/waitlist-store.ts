import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export type SignupRecord = {
  email: string;
  kind: 'waitlist' | 'deletion';
  consentVersion: string;
  details?: string;
  at: string;
};

/** Where submissions go. Chosen by WAITLIST_STORE (see storeFromEnv). */
export interface WaitlistStore {
  add(record: SignupRecord): Promise<void>;
}

/** Development store: one JSON line per submission in .data/ (git-ignored). Not for production. */
export class FileStore implements WaitlistStore {
  constructor(private readonly dir = join(process.cwd(), '.data')) {}
  async add(record: SignupRecord): Promise<void> {
    await mkdir(this.dir, { recursive: true });
    const file = record.kind === 'deletion' ? 'deletion.jsonl' : 'waitlist.jsonl';
    await appendFile(join(this.dir, file), JSON.stringify(record) + '\n', 'utf8');
  }
}

/**
 * Production store: POSTs each record as JSON to WAITLIST_WEBHOOK_URL (a Google Apps Script web app
 * that appends to a Sheet, see docs/site/WAITLIST_SETUP.md). The optional secret travels in the body
 * because Apps Script cannot read request headers. Any non-2xx answer, any reply other than "ok", or a timeout throws, so the
 * visitor sees an error instead of a signup being lost.
 */
export class WebhookStore implements WaitlistStore {
  constructor(
    private readonly url: string,
    private readonly secret = '',
  ) {}
  async add(record: SignupRecord): Promise<void> {
    const res = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...record, secret: this.secret }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    // Apps Script answers 200 even for its own errors, so the receiver must reply with the text "ok".
    const text = (await res.text()).trim();
    if (text.toLowerCase() !== 'ok') {
      const hint = /^<(!doctype|html)/i.test(text)
        ? 'got an HTML page (is the web app shared with "Anyone", and redeployed?)'
        : `got "${text.slice(0, 40)}" (a wrong secret answers "forbidden")`;
      throw new Error(`webhook refused: ${hint}`);
    }
  }
}

/** Picks the store from env. Throws in production when nothing durable is configured. */
export function storeFromEnv(env: Record<string, string | undefined>): WaitlistStore {
  const kind = env.WAITLIST_STORE;
  if (kind === 'webhook') {
    if (!env.WAITLIST_WEBHOOK_URL) throw new Error('WAITLIST_WEBHOOK_URL is not set');
    return new WebhookStore(env.WAITLIST_WEBHOOK_URL, env.WAITLIST_WEBHOOK_SECRET);
  }
  if (kind === 'file' || (!kind && env.NODE_ENV !== 'production')) return new FileStore();
  throw new Error('WAITLIST_STORE is not configured');
}

let store: WaitlistStore | undefined;
export function getStore(): WaitlistStore {
  store ??= storeFromEnv(process.env);
  return store;
}
export function setStoreForTests(s: WaitlistStore | undefined) {
  store = s;
}
