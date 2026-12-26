# Scoutly site: content

All copy for the English site. In code, this lives in `apps/site/content/en/*.ts`, never in components. Components receive content as props so translation (Hindi and others later) never touches layout.

Status: **draft copy for owner review.** Every line follows the voice rules below. Anything marked `«PH:key»` is a placeholder from the list at the end.

## Voice rules

- Plain, confident, short. Fragments are fine. No hype words ("revolutionary", "supercharge", "10x"). No emoji in headlines.
- State what is automated and what the user controls.
- No fabricated proof: no logos, review counts, user counts, quotes or metrics. Where we have no proof, show the product (real flow, sample data tagged "sample").
- Never promise outcomes (interviews, jobs, reply rates).
- Use the product's words: SEND, EDIT, DISCARD, matches, fit label.
- Say "on WhatsApp". Never name the competitor.

## Global

- Site name: Scoutly
- Primary button: **Chat on WhatsApp** (opens `https://wa.me/<NEXT_PUBLIC_WHATSAPP_NUMBER>?text=Hi%20Scoutly`; defaults to the bot number 918904569559 when the variable is not set). Every try-the-product button goes there. The waitlist was removed on 2026-12-20.
- Secondary: **Chat on WhatsApp**
- Nav (header and phone menu): How it works · FAQ · Contact (mailto the contact email). Privacy and Terms are in the footer.
- Footer disclaimer: **Scoutly is not affiliated with WhatsApp or Meta.**

## 1. Hero

- Eyebrow: A talent agent on WhatsApp
- H1: **We find startups that fit you. We write the email. You click SEND.**
- Lead: Scoutly finds early-stage startups that fit you, finds the right person to write to, and drafts a short email from your own work. Nothing goes out until you reply SEND.
- Button: Chat on WhatsApp
- Small line under the button: No emails sent without your SEND.
- Device caption (hero loop): Sample conversation

## 2. Feature row (matches the three beats)

- **Simple**: Send your resume, or tell Scoutly about your work.
- **Specific**: Matches come with a source and a reason.
- **Yours**: You approve every email before it leaves.

## 3. Pinned stage (three beats)

| Beat | Card label | Headline | Caption |
|---|---|---|---|
| 1 | Simple | Send your resume. That's it. | Drop your resume or tell Scoutly about your work, right on WhatsApp. |
| 2 | Specific | Startups that fit, with a real reason. | Each match shows a source, whether they're hiring, and a fit label with a one-line reason from your own work. |
| 3 | Yours | Nothing goes out until you say SEND. | You see the exact email. Edit it, send it or discard it. It goes from your own Gmail. |

Accessible step announcement: "Step {n} of 3: {headline}".

Controls: aria-labels "Previous step", "Next step", "Go to step {n}".

### Sample chat (device) — all text marked SAMPLE

Names are fictional and must stay obviously fictional. Do not replace them with real companies or people.

Beat 1: user sends `aarav_resume.pdf` (tag "Sample file"). Scoutly: "Got it, Aarav. I'm reading your work now." Progress line: "Reading your work". Then: "I'll show you matches first. Nothing gets written until you pick one."

Beat 2: "3 matches for you. Sample data, not real companies."
1. Fernway · Seed · Bengaluru · Hiring: Frontend engineer · Why: you moved a checkout flow onto a component library. · Source: company careers page · **Strong fit**
2. Kite & Loom · Series A · Remote India · No open role, cold intro · Why: your design-system work matches their public hiring note. · Source: founder blog post · **Good fit**
3. Northwind Labs · Seed · Pune · Hiring: Product engineer · Why: you shipped features end to end with a small team. · Source: job board listing · **Stretch**
Then: "Reply with a number and I'll draft the email."

Beat 3: "Draft for Priya at Fernway · email verified · sample"

> Hi Priya,
>
> I'm Aarav, a frontend engineer. I rebuilt my last team's checkout flow and moved it onto a shared component library.
>
> Your public roadmap says Fernway is taking its product to mobile web next, and I've spent two years on exactly that.
>
> Would a 15-minute call this week make sense? My resume is attached.
>
> Thanks, Aarav

Quick replies: SEND · EDIT · DISCARD. After SEND: "Sent from your own Gmail. I'll ask in 4 working days if they replied, and follow up only if you say so."

Email format rules (the sample obeys them; so must any new sample): first-name greeting, three short paragraphs of at most two lines, one blank line between them, about 60 to 90 words, one easy ask, no placeholders, only facts the user confirmed.

## 3b. How Scoutly uses your Gmail (home, last section before the footer; anchor `#gmail`)

Plain words, for users and for Google OAuth verification. Send-only since 2026-12-20: one Gmail permission, send the emails (and follow-ups) you approved from your own account. Scoutly cannot read mail. About 4 working days after a send it asks the user on WhatsApp whether anyone replied, and drafts a follow-up only on "no", sent only after SEND. Never say or imply that Scoutly sees, detects or tracks replies. No advertising use, no selling. Disconnect any time. Links to `/privacy#google-user-data`. Copy lives in `content/en/home.ts` (`gmail`).

## 4. Replies come to you (optional beat 4)

- Notification: "New email from Priya in your Gmail." (sample; it is Gmail's notification, not Scoutly's)
- Reply text (sample): "Thanks for writing. Can you send two links to your work?"
- Note: Replies land in your own Gmail. Tell Scoutly, and the follow-ups stop.

## 5. How it finds the right person

- H2: **How Scoutly finds the right person**
- Steps (each one short line):
  1. **Your profile.** What you've built and what you want next, confirmed by you.
  2. **Public signals.** Hiring pages, funding news, founder posts and roadmaps. Public sources only.
  3. **The person.** A founder or hiring manager, not a generic inbox.
  4. **A verified email.** Scoutly checks the address before it writes anything.
  5. **Your draft.** Short, specific, in plain words. You decide.
- Note under the steps: Companies with no open role are included too. Each match says whether the company is hiring or a cold intro.

## 6. What an email looks like

- H2: **Short and specific beats long and polite.**
- Good (label "Scoutly draft"): the Beat 3 sample email above.
- Typical (label "What we avoid"), with struck-through problems:
  > Hi [Name], I am writing to express my keen interest in any opportunities at your esteemed company. I am a hard-working, passionate team player with excellent communication skills and a proven track record. Please find my CV attached. I look forward to hearing from you at your earliest convenience.
  Callouts: placeholder, generic praise, no specifics, no clear ask, too long.
- Standard line: About 60 to 90 words. One clear ask. Only facts you confirmed.

## 6b. The inbox challenge (`#challenge`)

- H2: **Founders have met the to-do app.** Left: a sample founder's inbox full of the same practice projects, and one email that stands out: "I built this. It has real users." (owner's line, 2026-12-24). Right: the challenge, one real detail is enough (something they changed, someone who uses it, a problem they solved).
- The owner asked for this (2026-12-24): be strict, say it kindly, with humour. The jokes are on the overused projects, never on the person, their college, grades or English.
- It must match the backend's resume check (Scoutly-Backend ADR-0026): only well-known practice projects or copies with nothing of the person's own hold the emails. Real work told vaguely can still go ahead, so never say it is held.

## 7. You stay in control

- H2: **You stay in control.**
- Items:
  1. **You approve every email.** Nothing goes out unseen. Reply SEND, EDIT or DISCARD.
  2. **It sends from your Gmail.** Replies come straight to you.
  3. **Public information only.** Scoutly does not read private data.
  4. **It stops when it should.** Scoutly asks before every follow-up, and you approve each one. At most two. Tell it someone replied, and it stops.
  5. **Delete your data.** Ask, and we delete it. *(response time: «PH:deletion_sla»)*
  6. **Nothing invented.** Every claim comes from facts you confirmed.
- Link: Read the privacy page

## 8. Pricing (`/pricing`, and the home section behind flag `pricing`, on)

- Cashfree's review (2026-12-24) did not find the prices when they were only a home section. Keep the own page, the menu link and the word "plan" next to each price.
- Owner's prices (2026-12-23): ₹29 for 1 day, ₹129 for 7 days, ₹299 for 30 days, one-time, up to 3 emails a day. Free until sending. They must match `PASS_*_INR` in the backend.
- Payments are not live. Until they are, the section, `/refunds`, `/terms` and `/privacy` say paid plans are not open yet. Change those lines on the day payments open.
- Refund rule (owner, 2026-12-23): full refund if no email was sent on the plan, or if the person paid but the plan did not start. Otherwise none.

## 8b. About us (`#about`)

- Who runs Scoutly (the legal name, exactly as registered with Cashfree) and what it does. Cashfree asks for this section, a phone number and an email address (`/contact`).

## 9. FAQ

Reworked on 2026-12-03 at the owner's request: at most six questions, no placeholders. Do not add more. The LinkedIn question stays removed (its answer was false). Do not add back the earlier dropped ones (follow-up count, who it writes to, made-up claims, company types, email length, WhatsApp affiliation) without asking. The footer still carries the "not affiliated" line.

1. **How do I start?** Tap Chat on WhatsApp and say hi. Scoutly asks for your resume. Nothing is sent until you reply SEND.
2. **How does Scoutly find startups?** Public information: careers pages, funding news, founder posts. Includes startups with no open role.
3. **Will Scoutly send emails without asking me?** No. You see the exact draft first. Nothing is sent until you reply SEND.
4. **What does Scoutly do with my Gmail?** Connected only by choice. Asks only for permission to send, so it cannot read your mail. Sends approved emails from your own account. DISCONNECT any time.
5. **What if a founder replies or says stop?** Replies go to your Gmail. Tell Scoutly, and it ends the follow-ups to that person. It asks before every follow-up anyway, at most two.
6. **Can I delete my data?** Yes, via the data deletion request page. No placeholder text in FAQ answers.

## 10. Closing call

- H2: **Start on WhatsApp.** Lead: say hi to Scoutly on WhatsApp and send your resume; it finds startups and drafts each email; nothing goes out until you reply SEND.
- One button: **Chat on WhatsApp**. Without `NEXT_PUBLIC_WHATSAPP_NUMBER` it uses the bot number 918904569559.
- Section id stays `join` (the floating pill steps aside while it is on screen).

## 11. Footer

Legal links (Privacy, Terms, Refunds and cancellation, Contact, Data deletion request) · Contact `privacy@scoutlynow.in` · Language note: "English for now. More languages later." · "Scoutly is operated by M I Gunavathi." (the legal name Cashfree checks for; keep it exact) · Not affiliated with WhatsApp or Meta.

## Placeholder list

Every placeholder is rendered visibly in preview builds (as `«PH:key»`) and **fails the build in `pnpm check:launch`**. Fill these in `content/en/placeholders.ts`.

| Key | What I need from the owner |
|---|---|
| `legal_entity` | Company legal name and registered address |
| `grievance_officer` | DPDP grievance officer name and contact |
| `deletion_sla` | How fast deletion requests are handled |
| `security_contact` | Responsible-disclosure address |
| `launch_date` | Launch date, if it should be shown (otherwise omit the line) |
| `analytics_provider` | Which cookieless analytics tool, and its key |
| `social_links` | Any social profiles to link in the footer |
| `og_image_copy` | Final line for share images |
| `verification_method` | Confirm how addresses are verified, so step 4 of "How it finds" is accurate |
| `retention_period` | How long data is kept (privacy page) |
| `data_processors` | Names of the services that process data for Scoutly (privacy page) |
| `governing_law` | Governing law and courts (terms page) |
| `effective_date` | Effective date shown on legal pages |
| `gmail_storage_details` | Storage and protection details for Google user data beyond "the token is stored encrypted" (privacy page) |
| `reply_text_to_llm_provider` | Yes or no: does reply text go to the language model provider (privacy page) |

Not decided and **must not be invented anywhere**: launch date, number of users, success rates, testimonials, partner companies, funding.
