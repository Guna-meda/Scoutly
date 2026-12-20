import type { Metadata } from 'next';
import { contactPage } from '@content/en';
import { LegalPage } from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: contactPage.title,
  description: contactPage.description,
  path: '/contact',
});

export default function Page() {
  return <LegalPage doc={contactPage} />;
}
