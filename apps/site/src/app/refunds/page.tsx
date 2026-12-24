import type { Metadata } from 'next';
import { refunds } from '@content/en';
import { LegalPage } from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: refunds.title,
  description: refunds.description,
  path: '/refunds',
});

export default function Page() {
  return <LegalPage doc={refunds} />;
}
