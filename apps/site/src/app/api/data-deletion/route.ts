import { handleSubmit } from '@/lib/submit-handler';

export const dynamic = 'force-dynamic';

export function POST(req: Request) {
  return handleSubmit(req, 'deletion');
}
