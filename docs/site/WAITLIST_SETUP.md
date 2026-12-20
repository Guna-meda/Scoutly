> **2026-12-20:** the waitlist is removed; every button opens the WhatsApp chat. This store now only receives data deletion requests (`POST /api/data-deletion`). The env names keep the WAITLIST prefix so existing settings keep working.

# Waitlist: where the emails go and how to get the list

Every signup from the home page form (`POST /api/waitlist`) is validated, rate limited and then handed to a store chosen by `WAITLIST_STORE`. If the store fails, the visitor sees an error. A signup is never reported as saved when it was not.

| `WAITLIST_STORE` | What it does | Use for |
|---|---|---|
| `email` | Emails the owner at the contact address for every signup, through Resend. The inbox is the list. | **Simplest. Use this to start.** |
| `webhook` | Sends each signup to `WAITLIST_WEBHOOK_URL`. The receiver must answer with the text `ok`. | **Production.** Recommended receiver: a Google Sheet (below). |
| `file` | Appends to `.data/waitlist.jsonl` on the server's own disk. | Development, or a server with a disk that persists. Not for Vercel, Netlify or any host with a temporary disk: the list would vanish. |
| unset | `file` in development. **In production the form returns an error.** | Forces you to choose before launch. |

Environment variables to set on the host (never commit them):

```
NEXT_PUBLIC_ENV=production
NEXT_PUBLIC_SITE_URL=https://your-domain
WAITLIST_STORE=webhook
WAITLIST_WEBHOOK_URL=<Apps Script web app URL>
WAITLIST_WEBHOOK_SECRET=<a long random string>
RATE_LIMIT_SALT=<another long random string>
```

## Option A (simplest): an email to you for every signup

1. Create a free account at resend.com **with the same address that should receive the notices** (the contact address in `content/en/contact.ts`). Until you verify a domain in Resend, it only delivers to its own account address.
2. In Resend, create an API key (sending access).
3. In Vercel set `WAITLIST_STORE=email` and `RESEND_API_KEY=<the key>`, then redeploy. Optional: `WAITLIST_NOTIFY_TO` to send to a different address.
4. Join the waitlist once on the live site and check the email arrives. The first one may land in spam: mark it "Not spam".

To get a list, search your inbox for "Scoutly: new waitlist signup". The emails carry the signup time and consent version. Resend processes each address on Scoutly's behalf, so name it under data processors in the privacy policy. Deleting a person means deleting their emails from your inbox.

## Option B: a Google Sheet (a real list you can download)

1. Create a new Google Sheet. Name it "Scoutly waitlist". Only you can open it.
2. In the Sheet, open **Extensions > Apps Script** and replace the code with the script below. Set `SECRET` to the same string as `WAITLIST_WEBHOOK_SECRET`.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Copy the web app URL into `WAITLIST_WEBHOOK_URL`. (The secret is what stops strangers writing to it.)
4. Redeploy ("Manage deployments > edit > new version") whenever you change the script.
5. Submit the form on the live site once and check a row appears.

The Sheet has one tab for the waitlist and one for deletion requests. Duplicate emails are ignored, so each person appears once. To use the list: **File > Download > CSV**, or copy the Email column.

```js
const SECRET = 'PUT-THE-SAME-SECRET-HERE';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput('forbidden');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const name = d.kind === 'deletion' ? 'Deletion requests' : 'Waitlist';
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
      sheet.appendRow(['Email', 'Received at (UTC)', 'Consent version', 'Details']);
    }
    const emails = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat()
      : [];
    if (emails.indexOf(d.email) === -1) {
      sheet.appendRow([d.email, d.at, d.consentVersion, d.details || '']);
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
```

## Things to know

- The people on this list agreed to be emailed about launch, early access, free trials and member benefits (the consent text on the form). Do not use it for anything else. Include an unsubscribe line in every email you send.
- The privacy page promises deletion on request: deletion requests land on the "Deletion requests" tab. Someone has to read that tab and remove the person from the Waitlist tab.
- The site does not send a confirmation email. If you want one, add it later with an email service.
- What "free trials and benefits" actually are is up to you. The site promises them without numbers or dates. Do not add specifics to the page until you have decided them.
- The in-memory rate limiter works per server instance. Fine for one instance.
