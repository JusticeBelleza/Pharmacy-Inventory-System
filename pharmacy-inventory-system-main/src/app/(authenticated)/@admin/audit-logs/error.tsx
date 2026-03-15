'use client';

import { ErrorFallback } from '@/components/features';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorFallback error={error} reset={reset} title='Audit logs error' />;
}
