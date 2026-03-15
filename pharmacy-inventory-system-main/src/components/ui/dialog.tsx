'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Cancel01Icon } from '@hugeicons/core-free-icons';
import { Dialog as PrimitiveDialog } from 'radix-ui';
import { cn } from '@/lib';
import { Button } from '@/components/ui';
import type { ComponentProps } from 'react';

export function Dialog({
  ...props
}: ComponentProps<typeof PrimitiveDialog.Root>) {
  return <PrimitiveDialog.Root data-slot='dialog' {...props} />;
}

export function DialogTrigger({
  ...props
}: ComponentProps<typeof PrimitiveDialog.Trigger>) {
  return <PrimitiveDialog.Trigger data-slot='dialog-trigger' {...props} />;
}

export function DialogPortal({
  ...props
}: ComponentProps<typeof PrimitiveDialog.Portal>) {
  return <PrimitiveDialog.Portal data-slot='dialog-portal' {...props} />;
}

export function DialogClose({
  ...props
}: ComponentProps<typeof PrimitiveDialog.Close>) {
  return <PrimitiveDialog.Close data-slot='dialog-close' {...props} />;
}

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof PrimitiveDialog.Overlay>) {
  return (
    <PrimitiveDialog.Overlay
      data-slot='dialog-overlay'
      className={cn('data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-black/80 duration-100 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 isolate z-50', className)}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: ComponentProps<typeof PrimitiveDialog.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <PrimitiveDialog.Content
        data-slot='dialog-content'
        className={cn(
          'bg-background data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 ring-foreground/5 grid max-w-[calc(100%-2rem)] gap-6 rounded-4xl p-6 text-sm ring-1 duration-100 sm:max-w-md fixed top-1/2 left-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2 outline-none',
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <PrimitiveDialog.Close data-slot='dialog-close' asChild>
            <Button variant='ghost' className='absolute top-4 right-4' size='icon-sm'>
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
              <span className='sr-only'>Close</span>
            </Button>
          </PrimitiveDialog.Close>
        )}
      </PrimitiveDialog.Content>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot='dialog-header'
      className={cn('gap-2 flex flex-col', className)}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: ComponentProps<'div'> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot='dialog-footer'
      className={cn(
        'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <PrimitiveDialog.Close asChild>
          <Button variant='outline'>Close</Button>
        </PrimitiveDialog.Close>
      )}
    </div>
  );
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof PrimitiveDialog.Title>) {
  return (
    <PrimitiveDialog.Title
      data-slot='dialog-title'
      className={cn('text-base leading-none font-medium', className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof PrimitiveDialog.Description>) {
  return (
    <PrimitiveDialog.Description
      data-slot='dialog-description'
      className={cn('text-muted-foreground *:[a]:hover:text-foreground text-sm *:[a]:underline *:[a]:underline-offset-3', className)}
      {...props}
    />
  );
}
