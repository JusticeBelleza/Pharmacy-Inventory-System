'use client';

import { AlertCircleIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect } from 'react';
import { Button } from '@/components/ui';

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
}

export function ErrorFallback({ error, reset, title = 'Something went wrong' }: ErrorFallbackProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className='flex h-full w-full flex-col items-center justify-center gap-4 p-8'>
      <HugeiconsIcon icon={AlertCircleIcon} className='size-12 stroke-2 text-destructive' />
      <div className='flex flex-col items-center gap-1 text-center'>
        <h2 className='text-lg font-semibold'>{title}</h2>
        <p className='text-sm text-muted-foreground max-w-md'>
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>
      </div>
      <Button variant='outline' onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
