# Scoutly: Google OAuth verification guide (Gmail scopes)

Status: draft for the owner. Written without access to Google's live pages, so check each Google-owned detail below against the current Google documentation before you submit. Values the owner has not supplied are written as `<...>`; fill them in. Do not guess them.

Scopes requested:

| Scope | Plain name | Class |
|---|---|---|
| `https://www.googleapis.com/auth/gmail.send` | Send email on your behalf | Sensitive |
| `openid`, `email` | Your email address | Non-sensitive |

Send-only since 2026-12-20 (backend ADR-0016 and ADR-0018): Scoutly never requests `gmail.readonly`, `gmail.compose` or any other read scope. The backend keeps `GMAIL_READ_ENABLED=false`.

## 1. What to enter in Google Auth Platform > Branding

`<SITE_URL>` is the production address of the site (the value of `NEXT_PUBLIC_SITE_URL`, no trailing slash). **Not supplied yet.**

| Field | Value |
|---|---|
| App name | `Scoutly` (exactly this, same as the page title, header and legal pages) |
| User support email | `<support email>`. The site shows `privacy@scoutlynow.in` in the footer and the Contact link. Make sure that mailbox works before you submit. |
| App logo | Upload `apps/site/public/scoutly-logo-120.png` (120 x 120). A 512 x 512 version is at `apps/site/public/scoutly-logo-512.png`. |
| Application home page | `<SITE_URL>/` |
| Application privacy policy link | `<SITE_URL>/privacy` |
| Application terms of service link | `<SITE_URL>/terms` |
| Authorised domain | The registrable domain of `<SITE_URL>`, for example `example.com` if the site is `https://www.example.com`. No `https://`, no path. |
| Developer contact email | `<an address you read>`. Google writes here about the review. |

Before you enter these, make sure the production site is live with `NEXT_PUBLIC_ENV=production` and `NEXT_PUBLIC_SITE_URL` set. Google's reviewers must reach the home page, `/privacy` and `/terms` without login or redirect, and the privacy link must be visible on the home page (it is, in the "How Scoutly uses your Gmail" section and the footer). All placeholders (`«PH:...»`) must be gone from those three pages first: see `LAUNCH_CHECKLIST.md`.

## 2. Verify the domain in Google Search Console

1. Open Google Search Console and choose **Add property**, then **Domain** (not "URL prefix").
2. Enter the registrable domain from section 1.
3. Search Console shows a `TXT` record such as `google-site-verification=...`. Copy it exactly.
4. At the DNS host for the domain, add a `TXT` record: host `@` (or the bare domain), value the string you copied. Leave the TTL at the default.
5. Wait for DNS to update (minutes to hours), then press **Verify** in Search Console. Keep the TXT record in place: removing it un-verifies the domain.
6. Use a Google account that is an owner or editor of the Google Cloud project, or add the Search Console owner as one, so the domain shows as verified in Auth Platform.

## 3. Draft scope justifications (owner's voice)

Paste into the "justification" fields. Edit anything that is not true of the product as built. Keep it short and concrete.

### `gmail.send`

> Scoutly is a job-search assistant that runs on WhatsApp. A user tells Scoutly about their work, Scoutly finds early-stage startups and drafts a short outreach email, and the user approves the exact email by replying SEND. Scoutly then needs to send that approved email from the user's own Gmail address, so that it comes from the person who wrote it and replies come straight back to them. `gmail.send` is the narrowest scope that does this: it only lets Scoutly send messages. It does not let Scoutly read, list, change or delete anything in the mailbox. Nothing is sent without the user's SEND. A narrower scope does not exist for sending.

Notes for the owner, so the justification stays true:

- Scoutly has no read scope. Replies come back to the user's own Gmail; the user tells Scoutly in the chat (REPLIED, BOUNCED, OPTED OUT, or the answer to the reply check). Do not describe any reply detection to Google.

## 4. Demo video script

Requirements: upload to YouTube as **Unlisted** and paste the link in the verification form. Record in English (or add English captions). Use a real browser window so the address bar is visible. Use a test Google account you own. No sensitive real mail on screen.

1. **Site.** Show the home page at its production URL. Scroll to "How Scoutly uses your Gmail". Click through to the privacy policy and show the URL in the address bar and the "Google user data" section, including the Limited Use statement.
2. **Start the connect flow.** In the WhatsApp chat with Scoutly (screen-record the phone or WhatsApp Web), start connecting Gmail, then open the link Scoutly sends.
3. **Consent screen.** On the Google consent screen show the **client ID in the browser address bar** (the `client_id=` part of the URL) and read out the permission listed: send email on your behalf (and your email address). Show the app name "Scoutly" and the privacy and terms links.
4. **Approve.** Click Allow. Show Scoutly confirming the connection.
5. **Send.** Ask Scoutly for a draft, show the exact email, reply SEND, and show the email arriving in the Gmail Sent folder of the test account.
6. **Follow-up, only with approval.** Explain that Scoutly cannot read the mailbox: about 4 working days later it asks on WhatsApp "Did they reply?". Show answering "No reply yet", the follow-up draft shown in the chat, SEND, and the follow-up arriving in the same thread in the Sent folder. (Move the clock or use a test thread; do not fake the screens.)
7. **Disconnect.** Show sending DISCONNECT in the WhatsApp chat and Scoutly confirming. Then open the Google Account permissions page (`https://myaccount.google.com/permissions`) and show how Scoutly would be removed there.
8. Say out loud, once, that the only Gmail permission is sending, that nothing is sent without SEND, and that Scoutly cannot read mail.

Keep it under about five minutes. Do not edit out the consent screen or the address bar.

## 5. Why there is no read scope

- `gmail.readonly` is a **restricted** scope: it needs a paid third-party security assessment and a much longer review. `gmail.send` is **sensitive** only. Scoutly dropped the read scope so verification needs no assessment.
- Keep it that way: never request `gmail.readonly`, `gmail.compose` or `gmail.modify`. If a future feature needs to read mail, that is a new decision with its own review.
- In Testing mode only listed test users can connect and refresh tokens expire after 7 days; a published but unverified app shows a warning screen. Check Google's current rules before you submit.

## 6. Pre-submit checklist

- [ ] Production site live over HTTPS on the authorised domain, with `NEXT_PUBLIC_ENV=production` and `NEXT_PUBLIC_SITE_URL` set.
- [ ] Home, `/privacy` and `/terms` load without login or redirects, are indexable and have the right canonical URL.
- [ ] No `«PH:...»` placeholder remains on home, privacy, terms, data deletion or cookies (`LAUNCH=1 pnpm check:launch` in `apps/site`).
- [ ] Legal entity, registered address, grievance officer, deletion response time, retention period, data processors, governing law, effective date and security contact are filled in.
- [ ] The Limited Use statement on `/privacy` matches the text on Google's current API Services User Data Policy page.
- [ ] A lawyer has reviewed the privacy policy and terms; the draft banner is removed only after that.
- [ ] The privacy page names `gmail.send` (and the email address) in plain words and by technical name, explains the use, and says Scoutly cannot read mail.
- [ ] The home page shows a visible link to `/privacy` in its body.
- [ ] App name is exactly `Scoutly` in Branding, page titles, header and legal pages.
- [ ] 120 x 120 logo uploaded in Branding; support and developer emails are addresses you read.
- [ ] Domain verified in Search Console (DNS TXT record in place).
- [ ] Only the scopes above (`gmail.send`, `openid`, `email`) are requested in the OAuth client and listed in the consent screen configuration.
- [ ] Scope justifications pasted and edited to match the code.
- [ ] Demo video recorded as in section 4, uploaded to YouTube as Unlisted, link tested while logged out.
- [ ] The DISCONNECT command in WhatsApp works and revokes the Gmail token.
- [ ] The data deletion form has a production store and a named person who acts on requests within the stated time.
- [ ] Gmail connection token is stored encrypted, as the privacy page says.
