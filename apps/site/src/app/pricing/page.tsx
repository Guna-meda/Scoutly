import type { Metadata } from 'next';
import Link from 'next/link';
import { legalCommon, pricing } from '@content/en';
import { Section } from '@/components/layout/Section';
import { PricingPlans } from '@/components/sections/HomeSections';
import { Body, BodyL, H2, H3 } from '@/components/ui/Text';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: pricing.heading,
  description: pricing.description,
  path: '/pricing',
});

export default function Page() {
  return (
    <Section as="div" className="legal">
      <H2 as="h1">{pricing.heading}</H2>
      <BodyL as="p" className="legal-intro">
        {pricing.intro}
      </BodyL>
      <PricingPlans headingAs="h2" />
      {pricing.details.map((part) => (
        <section key={part.heading} className="legal-section">
          <H3 as="h2">{part.heading}</H3>
          <ul className="legal-list">
            {part.bullets.map((b) => (
              <li key={b} className="t-body">
                {b}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Body as="p" className="control-link">
        <Link href={pricing.linkHref} className="footer-link">
          {pricing.linkText}
        </Link>
      </Body>
      <p className="legal-back">
        <Link href="/" className="footer-link">
          {legalCommon.backHome}
        </Link>
      </p>
    </Section>
  );
}
