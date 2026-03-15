'use client';

import { Popover as PrimitivePopover } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function Popover({
  ...props
}: ComponentProps<typeof PrimitivePopover.Root>) {
  return <PrimitivePopover.Root data-slot='popover' {...props} />;
}

export function PopoverTrigger({
  ...props
}: ComponentProps<typeof PrimitivePopover.Trigger>) {
  return <PrimitivePopover.Trigger data-slot='popover-trigger' {...props} />;
}

export function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: ComponentProps<typeof PrimitivePopover.Content>) {
  return (
    <PrimitivePopover.Portal>
      <PrimitivePopover.Content
        data-slot='popover-content'
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/5 flex flex-col gap-4 rounded-2xl p-4 text-sm shadow-2xl ring-1 duration-100 z-50 w-72 origin-(--radix-popover-content-transform-origin) outline-hidden',
          className
        )}
        {...props}
      />
    </PrimitivePopover.Portal>
  );
}

export function PopoverAnchor({
  ...props
}: ComponentProps<typeof PrimitivePopover.Anchor>) {
  return <PrimitivePopover.Anchor data-slot='popover-anchor' {...props} />;
}

export function PopoverHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='popover-header'
      className={cn('flex flex-col gap-1 text-sm', className)}
      {...props}
    />
  );
}

export function PopoverTitle({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <div
      data-slot='popover-title'
      className={cn('text-base font-medium', className)}
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: ComponentProps<'p'>) {
  return (
    <p
      data-slot='popover-description'
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  );
}
