import { afterEach, describe, expect, it, vi } from 'vitest';
import { EmailNotifyStore, FileStore, storeFromEnv, WebhookStore } from './waitlist-store';

const record = {
  email: 'a@b.co',
  kind: 'deletion' as const,
  consentVersion: 'v',
  at: '2026-12-02T00:00:00.000Z',
};

afterEach(() => vi.unstubAllGlobals());

describe('storeFromEnv', () => {
  it('uses files in development when unset', () => {
    expect(storeFromEnv({ NODE_ENV: 'development' })).toBeInstanceOf(FileStore);
  });
  it('refuses to run in production with nothing configured', () => {
    expect(() => storeFromEnv({ NODE_ENV: 'production' })).toThrow();
  });
  it('needs a URL for the webhook store', () => {
    expect(() => storeFromEnv({ WAITLIST_STORE: 'webhook' })).toThrow();
    expect(
      storeFromEnv({
        NODE_ENV: 'production',
        WAITLIST_STORE: 'webhook',
        WAITLIST_WEBHOOK_URL: 'https://x.test/h',
      }),
    ).toBeInstanceOf(WebhookStore);
  });
});

describe('WebhookStore', () => {
  it('posts the record with the secret', async () => {
    const fetchMock = vi.fn(async () => new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    await new WebhookStore('https://x.test/h', 's3').add(record);
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(call[0]).toBe('https://x.test/h');
    expect(JSON.parse(String(call[1].body))).toEqual({ ...record, secret: 's3' });
  });
  it('throws when the receiver answers 200 but not "ok"', async () => {
    vi.stubGlobal('fetch', async () => new Response('forbidden', { status: 200 }));
    await expect(new WebhookStore('https://x.test/h').add(record)).rejects.toThrow();
  });
  it('throws on a failed answer so the signup is not reported as saved', async () => {
    vi.stubGlobal('fetch', async () => new Response('no', { status: 500 }));
    await expect(new WebhookStore('https://x.test/h').add(record)).rejects.toThrow();
  });
});

describe('EmailNotifyStore', () => {
  it('needs an API key', () => {
    expect(() => storeFromEnv({ WAITLIST_STORE: 'email' })).toThrow(/RESEND_API_KEY/);
    expect(storeFromEnv({ WAITLIST_STORE: 'email', RESEND_API_KEY: 'k' })).toBeInstanceOf(
      EmailNotifyStore,
    );
  });
  it('emails the owner the signup', async () => {
    const fetchMock = vi.fn(async () => new Response('{"id":"1"}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    await new EmailNotifyStore('key', 'owner@x.test').add(record);
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(call[0]).toBe('https://api.resend.com/emails');
    const sent = JSON.parse(String(call[1].body));
    expect(sent.to).toEqual(['owner@x.test']);
    expect(sent.subject).toBe('Scoutly: data deletion request');
    expect(sent.text).toContain('Email: a@b.co');
  });
  it('throws when Resend refuses, so the visitor sees an error', async () => {
    vi.stubGlobal('fetch', async () => new Response('{"message":"bad key"}', { status: 401 }));
    await expect(new EmailNotifyStore('k', 'o@x.test').add(record)).rejects.toThrow(/401/);
  });
});
