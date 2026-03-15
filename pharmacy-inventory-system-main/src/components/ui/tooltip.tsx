'use client';

import { Tooltip as PrimitiveTooltip } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function TooltipProvider({
  delayDuration = 0,
  ...props
}: ComponentProps<typeof PrimitiveTooltip.Provider>) {
  return (
    <PrimitiveTooltip.Provider
      data-slot='tooltip-provider'
      delayDuration={delayDuration}
      {...props}
    />
  );
}

export function Tooltip({
  ...props
}: ComponentProps<typeof PrimitiveTooltip.Root>) {
  return (
    <TooltipProvider>
      <PrimitiveTooltip.Root data-slot='tooltip' {...props} />
    </TooltipProvider>
  );
}

export function TooltipTrigger({
  ...props
}: ComponentProps<typeof PrimitiveTooltip.Trigger>) {
  return <PrimitiveTooltip.Trigger data-slot='tooltip-trigger' {...props} />
}

export function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: ComponentProps<typeof PrimitiveTooltip.Content>) {
  return (
    <PrimitiveTooltip.Portal>
      <PrimitiveTooltip.Content
        data-slot='tooltip-content'
        sideOffset={sideOffset}
        className={cn(
          'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 rounded-2xl px-3 py-1.5 text-xs **:data-[slot=kbd]:rounded-4xl bg-foreground text-background z-50 w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin)',
          className
        )}
        {...props}
      >
        {children}
        <PrimitiveTooltip.Arrow className='size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] data-[side=left]:translate-x-[-1.5px] data-[side=right]:translate-x-[1.5px] bg-foreground fill-foreground z-50 translate-y-[calc(-50%_-_2px)]' />
      </PrimitiveTooltip.Content>
    </PrimitiveTooltip.Portal>
  );
}
