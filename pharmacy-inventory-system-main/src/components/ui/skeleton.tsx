import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='skeleton'
      className={cn('bg-neutral-200 rounded-xl animate-pulse', className)}
      {...props}
    />
  );
}
