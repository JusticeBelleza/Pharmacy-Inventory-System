'use client';

import { ScrollArea as PrimitiveScrollArea } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function ScrollArea({
  className,
  scrollbarClassName,
  thumbClassName,
  children,
  ...props
}: ComponentProps<typeof PrimitiveScrollArea.Root> & {
  scrollbarClassName?: string;
  thumbClassName?: string;
}) {
  return (
    <PrimitiveScrollArea.Root
      data-slot='scroll-area'
      className={cn('relative', className)}
      {...props}
    >
      <PrimitiveScrollArea.Viewport
        data-slot='scroll-area-viewport'
        className='focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1'
      >
        {children}
      </PrimitiveScrollArea.Viewport>
      <ScrollBar
        className={scrollbarClassName}
        thumbClassName={thumbClassName}
      />
      <PrimitiveScrollArea.Corner />
    </PrimitiveScrollArea.Root>
  );
}

export function ScrollBar({
  className,
  thumbClassName,
  orientation = 'vertical',
  ...props
}: ComponentProps<typeof PrimitiveScrollArea.ScrollAreaScrollbar> & {
  thumbClassName?: string;
}) {
  return (
    <PrimitiveScrollArea.ScrollAreaScrollbar
      data-slot='scroll-area-scrollbar'
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent flex touch-none p-px transition-colors select-none',
        className
      )}
      {...props}
    >
      <PrimitiveScrollArea.ScrollAreaThumb
        data-slot='scroll-area-thumb'
        className={cn('rounded-full bg-border relative flex-1', thumbClassName)}
      />
    </PrimitiveScrollArea.ScrollAreaScrollbar>
  );
}
