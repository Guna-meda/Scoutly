import Link from 'next/link';
import {
  about,
  challenge,
  control,
  emailCompare,
  faq,
  features,
  find,
  gmail,
  global,
  hero,
  join,
  teams,
  pricing,
} from '@content/en';
import { Container } from '../layout/Container';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Icon, type IconName } from '../ui/Icon';
import { Mark } from '../ui/Mark';
import { Pill } from '../ui/Pill';
import { Body, BodyL, Display, H2, H3, Label, UI } from '../ui/Text';
import { WHATSAPP_HREF } from '@content/en/whatsapp';
import { FaqList } from './Faq';
import { FindSteps } from './FindSteps';
import { HeroDevice } from './HeroDevice';
import { TeamsSelect } from './TeamsSelect';
import { TypedEmail } from './TypedEmail';

export function Hero() {
  return (
    <Section as="div" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <Label as="p">{hero.eyebrow}</Label>
          <Display className="hero-h1">{hero.h1}</Display>
          <BodyL as="p" className="hero-lead">
            {hero.lead}
          </BodyL>
          <div className="hero-cta">
            <Button href={global.ctaHref} size="lg" icon={<Mark size={28} />}>
              {hero.button}
            </Button>
            <UI as="p" className="hero-small">
              {hero.smallLine}
            </UI>
          </div>
        </div>
        <HeroDevice />
      </div>
    </Section>
  );
}

const featureIcons: IconName[] = ['bolt', 'target', 'check-circle'];

export function FeatureRow() {
  return (
    <Container>
      <ul className="feature-row" aria-label={features.label}>
        {features.items.map((f, i) => (
          <li key={f.label} className="feature" data-tone={i + 1}>
            <Link href="/#how-it-works" className="feature-link">
              <Icon name={featureIcons[i] ?? 'bolt'} size={28} />
              <span className="feature-label">{f.label}</span>
              <span className="feature-line">{f.line}</span>
              <span className="sr-only">{features.linkNote}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export function FindSection() {
  return (
    <Section id="find" labelledBy="find-h">
      <div className="find-grid">
        <div className="find-head">
          <H2 id="find-h">{find.heading}</H2>
          <Body as="p" className="find-note">
            {find.note}
          </Body>
        </div>
        <FindSteps />
      </div>
    </Section>
  );
}

export function EmailSection() {
  return (
    <Section id="email" labelledBy="email-h">
      <H2 id="email-h">{emailCompare.heading}</H2>
      <div className="email-grid">
        <article className="email-card email-good">
          <div className="email-head">
            <Pill tone="lime">{emailCompare.goodLabel}</Pill>
          </div>
          <TypedEmail />
        </article>
        <article className="email-card email-bad">
          <div className="email-head">
            <Pill tone="pink">{emailCompare.badLabel}</Pill>
            <Pill tone="white">{emailCompare.tooLong}</Pill>
          </div>
          <p className="email-body">
            {emailCompare.bad.map((seg, i) =>
              'bad' in seg ? (
                <span key={i} className="email-flag">
                  <s>{seg.text}</s>
                  <span className="email-callout">{seg.bad}</span>
                </span>
              ) : (
                <span key={i}>{seg.text}</span>
              ),
            )}
          </p>
        </article>
      </div>
      <BodyL as="p" className="email-standard">
        {emailCompare.standard}
      </BodyL>
    </Section>
  );
}

export function ChallengeSection() {
  return (
    <Section id="challenge" labelledBy="challenge-h">
      <Label as="p" className="challenge-label">
        {challenge.label}
      </Label>
      <H2 id="challenge-h">{challenge.heading}</H2>
      <BodyL as="p" className="challenge-lead">
        {challenge.lead}
      </BodyL>
      <div className="challenge-grid">
        <div className="inbox">
          <div className="inbox-head">
            <H3 as="h3" id="inbox-h" className="control-title">
              {challenge.inboxTitle}
            </H3>
            <Pill tone="white" kind="tag">
              {global.sampleTag}
            </Pill>
          </div>
          <ul className="inbox-list" aria-labelledby="inbox-h">
            {challenge.clones.map((mail) => (
              <li key={mail.subject} className="inbox-row">
                <div>
                  <p className="inbox-subject">{mail.subject}</p>
                  <p className="inbox-preview">{mail.preview}</p>
                </div>
                <Pill tone="pink">{challenge.seen}</Pill>
              </li>
            ))}
            <li className="inbox-row inbox-winner">
              <div>
                <p className="inbox-subject">{challenge.winner.subject}</p>
                <p className="inbox-preview">{challenge.winner.preview}</p>
              </div>
              <Pill tone="white">{challenge.passed}</Pill>
            </li>
          </ul>
        </div>
        <div className="challenge-card">
          <H3 as="h3">{challenge.cardTitle}</H3>
          <Body as="p">{challenge.cardLead}</Body>
          <ul className="challenge-ways">
            {challenge.ways.map((way) => (
              <li key={way}>
                <Icon name="check-circle" size={24} />
                <span>{way}</span>
              </li>
            ))}
          </ul>
          <Body as="p">{challenge.rule}</Body>
          <Body as="p">{challenge.fair}</Body>
        </div>
      </div>
      <BodyL as="p" className="email-standard">
        {challenge.why}
      </BodyL>
    </Section>
  );
}

export function ControlSection() {
  return (
    <Section id="control" labelledBy="control-h">
      <H2 id="control-h">{control.heading}</H2>
      <ul className="control-grid">
        {control.items.map((c) => (
          <li key={c.title} className="control-card">
            <H3 as="h3" className="control-title">
              {c.title}
            </H3>
            <Body as="p">{c.body}</Body>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function GmailSection() {
  return (
    <Section id="gmail" labelledBy="gmail-h">
      <H2 id="gmail-h">{gmail.heading}</H2>
      <BodyL as="p">{gmail.intro}</BodyL>
      <ul className="control-grid">
        {gmail.permissions.map((p) => (
          <li key={p.title} className="control-card">
            <H3 as="h3" className="control-title">
              {p.title}
            </H3>
            <Body as="p">{p.body}</Body>
          </li>
        ))}
      </ul>
      <ul className="legal-list gmail-points">
        {gmail.points.map((point) => (
          <li key={point} className="t-body">
            {point}
          </li>
        ))}
      </ul>
      <Body as="p" className="control-link">
        <Link href={gmail.linkHref} className="footer-link">
          {gmail.linkText}
        </Link>
      </Body>
    </Section>
  );
}

/** The three plans with their prices, on the home page and on /pricing. */
export function PricingPlans({ headingAs }: { headingAs: 'h2' | 'h3' }) {
  return (
    <>
      <ul className="control-grid">
        {pricing.plans.map((plan) => (
          <li key={plan.name} className="control-card">
            <H3 as={headingAs} className="control-title">
              {plan.name}
            </H3>
            <p className="pricing-price">{plan.price}</p>
            <Body as="p">{pricing.planNote}</Body>
          </li>
        ))}
      </ul>
      <Body as="p" className="control-link">
        {pricing.note}
      </Body>
    </>
  );
}

export function PricingSection() {
  return (
    <Section id="pricing" labelledBy="pricing-h">
      <H2 id="pricing-h">{pricing.heading}</H2>
      <BodyL as="p">{pricing.intro}</BodyL>
      <PricingPlans headingAs="h3" />
      <Body as="p" className="control-link">
        <Link href={pricing.pageLinkHref} className="footer-link">
          {pricing.pageLinkText}
        </Link>
      </Body>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section id="about" labelledBy="about-h">
      <H2 id="about-h">{about.heading}</H2>
      {about.body.map((p) => (
        <BodyL as="p" key={p}>
          {p}
        </BodyL>
      ))}
      <Body as="p" className="control-link">
        <Link href={about.linkHref} className="footer-link">
          {about.linkText}
        </Link>
      </Body>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" labelledBy="faq-h">
      <H2 id="faq-h">{faq.heading}</H2>
      <FaqList />
    </Section>
  );
}

/** The closing call: open the WhatsApp chat with Scoutly. Keeps id="join" so the floating pill steps aside here. */
export function JoinSection() {
  return (
    <Section id="join" labelledBy="join-h" className="join">
      <H2 id="join-h">{join.heading}</H2>
      <BodyL as="p">{join.lead}</BodyL>
      {WHATSAPP_HREF ? (
        <Button href={WHATSAPP_HREF} size="lg" icon={<Mark size={28} />}>
          {join.button}
        </Button>
      ) : (
        <Body>{join.notSet}</Body>
      )}
    </Section>
  );
}

export function TeamsSection() {
  return (
    <Section id="teams" labelledBy="teams-h" className="ts-wrap">
      <H2 id="teams-h">{teams.heading}</H2>
      <TeamsSelect />
    </Section>
  );
}
