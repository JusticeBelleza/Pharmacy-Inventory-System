import { Typography } from '@/components/ui';
import type { ReactNode } from 'react';

export function PageHeader(
  { title, children }:
  { title: string; children?: ReactNode; }
) {
  return (
    <header className='h-16 w-full py-3 flex items-center justify-start gap-4'>
      <Typography variant='heading2' weight='bold'>
        {title}
      </Typography>
      {children}
    </header>
  );
}
