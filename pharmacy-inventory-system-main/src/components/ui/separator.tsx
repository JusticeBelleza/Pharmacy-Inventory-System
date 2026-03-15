'use client';

import { Separator as PrimitiveSeparator } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: ComponentProps<typeof PrimitiveSeparator.Root>) {
  return (
    <PrimitiveSeparator.Root
      data-slot='separator'
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
        className
      )}
      {...props}
    />
  );
}
