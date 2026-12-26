import { describe, expect, it } from 'vitest';
import { CONTACT_EMAIL, SUPPORT_EMAIL } from './contact';
import {
  about,
  challenge,
  control,
  dataDeletionPage,
  faq,
  flags,
  gmail,
  privacy,
  global,
  replies,
  contactPage,
  pricing,
  refunds,
  deletion,
  footer,
  legalCommon,
  stage,
  terms,
  hero,
  nav,
  ph,
  placeholderKeys,
  placeholders,
} from './index';

describe('content', () => {
  it('ph() returns the marker string', () => {
    expect(ph('launch_date')).toBe('«PH:launch_date»');
  });
  it('has every placeholder key from CONTENT.md', () => {
    expect(Object.keys(placeholders).sort()).toEqual([...placeholderKeys].sort());
    for (const k of placeholderKeys) expect(placeholders[k]).toBe(`«PH:${k}»`);
  });
  it('flags default as specified', () => {
    expect(flags).toEqual({ pricing: true, repliesBeat: true });
  });
  it('global and hero match CONTENT.md', () => {
    expect(global.siteName).toBe('Scoutly');
    expect(global.primaryButton).toBe('Chat on WhatsApp');
    expect(global.ctaHref).toBe('https://wa.me/918904569559?text=Hi%20Scoutly'); // default bot number
    expect(hero.h1).toBe('We find startups that fit you. We write the email. You click SEND.');
  });
  it('nav lists the four items in order, Contact is a mailto link', () => {
    expect(nav.items).toEqual([
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: `mailto:${CONTACT_EMAIL}` },
    ]);
  });
  it('has no scraping or LinkedIn claims, and no scraping FAQ item', () => {
    const all = JSON.stringify([faq, privacy, gmail, control]);
    expect(all).not.toMatch(/scrap/i);
    expect(faq.items.some((i) => /linkedin/i.test(i.q))).toBe(false);
    expect(control.items.map((i) => i.body)).toContain('Scoutly does not read private data.');
  });
  it('privacy has the Google user data section with the Limited Use statement', () => {
    const section = privacy.sections.find((s) => s.id === 'google-user-data');
    expect(section?.heading).toBe('Google user data');
    expect(section?.paragraphs?.[0]).toBe(
      'Scoutly’s use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.',
    );
    expect(section?.links?.[0]?.href).toBe(
      'https://developers.google.com/terms/api-services-user-data-policy',
    );
    const text = JSON.stringify(section);
    expect(text).toContain('gmail.send');
    expect(text).toContain('Scoutly does not ask for permission to read your mail.');
    expect(text).not.toMatch(/gmail\.readonly|two permissions/);
    expect(text).toContain('DISCONNECT');
    expect(gmail.linkHref).toBe('/privacy#google-user-data');
  });
  it('send-only Gmail: no page says Scoutly reads mail, sees replies or tells you when someone replies', () => {
    const all = JSON.stringify([
      faq,
      privacy,
      gmail,
      control,
      replies,
      terms,
      dataDeletionPage,
      stage,
    ]);
    expect(all).not.toMatch(
      /gmail\.readonly|read-only access|reads only the threads|see replies|sees replies|tell(s)? (you )?when someone replies|tells? you about replies|stop the moment (someone|anyone) replies|day 12 to 14/i,
    );
    expect(gmail.permissions).toHaveLength(1);
    expect(JSON.stringify(gmail)).toContain('asks you on WhatsApp whether anyone replied');
  });
  it('no page mentions a waitlist any more', () => {
    expect(JSON.stringify([faq, privacy, global, hero, nav, dataDeletionPage])).not.toMatch(
      /waitlist/i,
    );
  });
  it('privacy lists link sharing under What we collect', () => {
    const collect = privacy.sections.find((s) => s.heading === 'What we collect');
    expect(collect?.bullets).toContain(
      'Links you share, such as a portfolio or LinkedIn page: we read the public details on that page to build your profile.',
    );
  });
  it('the FAQ has at most six questions and no placeholder text', () => {
    expect(JSON.stringify(faq)).not.toContain('«PH:');
    expect(faq.items.length).toBeLessThanOrEqual(6);
  });
  it('pricing shows the agreed plans and says they cannot be bought yet', () => {
    expect(pricing.plans.map((p) => `${p.name} ${p.price}`)).toEqual([
      'Sending plan, 1 day ₹29',
      'Sending plan, 7 days ₹129',
      'Sending plan, 30 days ₹299',
    ]);
    expect(pricing.planNote).toContain('Up to 3 emails a day');
    for (const text of [pricing.note, refunds.intro]) {
      expect(text).toContain('Paid plans are not open yet');
    }
  });
  it('refunds page states the agreed rule and where to ask', () => {
    const full = refunds.sections.find((s) => s.heading === 'When you get a full refund');
    expect(full?.bullets).toEqual([
      'No email was sent on the plan.',
      'You paid, but the plan did not start.',
    ]);
    expect(JSON.stringify(refunds)).toContain(`mailto:${SUPPORT_EMAIL}`);
  });
  it('contact page lists the support and privacy addresses as mailto links', () => {
    const hrefs = contactPage.sections.flatMap((s) => s.links ?? []).map((l) => l.href);
    expect(hrefs).toContain(`mailto:${SUPPORT_EMAIL}`);
    expect(hrefs).toContain(`mailto:${CONTACT_EMAIL}`);
  });
  it('footer names the legal operator exactly as registered with the payment provider', () => {
    for (const text of [
      footer.operatorLine,
      about.body[0],
      JSON.stringify(refunds),
      JSON.stringify(terms),
    ])
      expect(text).toContain('M I Gunavathi');
  });
  it('contact page shows a phone number', () => {
    expect(JSON.stringify(contactPage)).toContain('+91 89045 69559');
  });
  it('the inbox challenge says how to pass, and never judges college, grades or English', () => {
    expect(challenge.ways).toHaveLength(3);
    expect(challenge.rule).toContain('only projects like these');
    expect(challenge.fair).toContain('college, grades and English are never part of this');
  });
  it('footer links the contact page', () => {
    const hrefs = footer.legalLinks.map((l) => l.href);
    expect(hrefs).toContain('/contact');
  });
  it('legal pages carry no draft badge and no placeholders', () => {
    const all = JSON.stringify([
      legalCommon,
      privacy,
      terms,
      refunds,
      pricing,
      contactPage,
      dataDeletionPage,
      deletion,
    ]);
    expect(all).not.toContain('«PH:');
    expect(all).not.toMatch(/lawyer|pending .*review|draft, pending/i);
    expect(legalCommon.effective).toBe('23 December 2026');
  });
  it('footer links only the pages that exist', () => {
    expect(footer.legalLinks.map((l) => l.href)).toEqual([
      '/privacy',
      '/terms',
      '/refunds',
      '/contact',
      '/data-deletion',
    ]);
  });
});
