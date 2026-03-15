'use client';

import {
  ArrowUp01Icon,
  ArrowDown01Icon,
  Tick02Icon,
  UnfoldMoreIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Select as PrimitiveSelect } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function Select({
  ...props
}: ComponentProps<typeof PrimitiveSelect.Root>) {
  return <PrimitiveSelect.Root data-slot='select' {...props} />;
}

export function SelectGroup({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSelect.Group>) {
  return (
    <PrimitiveSelect.Group
      data-slot='select-group'
      className={cn('scroll-my-1 p-1', className)}
      {...props}
    />
  );
}

export function SelectValue({
  ...props
}: ComponentProps<typeof PrimitiveSelect.Value>) {
  return <PrimitiveSelect.Value data-slot='select-value' {...props} />;
}

export function SelectTrigger({
  className,
  size = 'default',
  children,
  ...props
}: ComponentProps<typeof PrimitiveSelect.Trigger> & {
  size?: 'sm' | 'default'
}) {
  return (
    <PrimitiveSelect.Trigger
      data-slot='select-trigger'
      data-size={size}
      className={cn(
        'border-input data-placeholder:text-muted-foreground bg-input/30 dark:hover:bg-input/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 gap-1.5 rounded-4xl border px-3 py-2 text-sm transition-colors focus-visible:ring-[3px] aria-invalid:ring-[3px] data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:gap-1.5 [&_svg:not([class*="size-"])]:size-4 flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      {...props}
    >
      {children}
      <PrimitiveSelect.Icon asChild>
        <HugeiconsIcon icon={UnfoldMoreIcon} strokeWidth={2} className='text-muted-foreground size-4 pointer-events-none' />
      </PrimitiveSelect.Icon>
    </PrimitiveSelect.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = 'item-aligned',
  align = 'center',
  ...props
}: ComponentProps<typeof PrimitiveSelect.Content>) {
  return (
    <PrimitiveSelect.Portal>
      <PrimitiveSelect.Content
        data-slot='select-content'
        data-align-trigger={position === 'item-aligned'}
        className={cn('bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/5 min-w-36 rounded-2xl shadow-2xl ring-1 duration-100 relative z-50 max-h-(--radix-select-content-available-height) origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto data-[align-trigger=true]:animate-none', position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1', className)}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <PrimitiveSelect.Viewport
          data-position={position}
          className={cn(
            'data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)',
            position === 'popper' && ''
          )}
        >
          {children}
        </PrimitiveSelect.Viewport>
        <SelectScrollDownButton />
      </PrimitiveSelect.Content>
    </PrimitiveSelect.Portal>
  );
}

export function SelectLabel({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSelect.Label>) {
  return (
    <PrimitiveSelect.Label
      data-slot='select-label'
      className={cn('text-muted-foreground px-3 py-2.5 text-xs', className)}
      {...props}
    />
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof PrimitiveSelect.Item>) {
  return (
    <PrimitiveSelect.Item
      data-slot='select-item'
      className={cn(
        'focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground gap-2.5 rounded-xl py-2 pr-8 pl-3 text-sm [&_svg:not([class*="size-"])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2 relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      {...props}
    >
      <span className='pointer-events-none absolute right-2 flex size-4 items-center justify-center'>
        <PrimitiveSelect.ItemIndicator>
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className='pointer-events-none' />
        </PrimitiveSelect.ItemIndicator>
      </span>
      <PrimitiveSelect.ItemText>{children}</PrimitiveSelect.ItemText>
    </PrimitiveSelect.Item>
  );
}

export function SelectSeparator({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSelect.Separator>) {
  return (
    <PrimitiveSelect.Separator
      data-slot='select-separator'
      className={cn('bg-border/50 -mx-1 my-1 h-px pointer-events-none', className)}
      {...props}
    />
  );
}

export function SelectScrollUpButton({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSelect.ScrollUpButton>) {
  return (
    <PrimitiveSelect.ScrollUpButton
      data-slot='select-scroll-up-button'
      className={cn('bg-popover z-10 flex cursor-default items-center justify-center py-1 [&_svg:not([class*="size-"])]:size-4', className)}
      {...props}
    >
      <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={2} />
    </PrimitiveSelect.ScrollUpButton>
  );
}

export function SelectScrollDownButton({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSelect.ScrollDownButton>) {
  return (
    <PrimitiveSelect.ScrollDownButton
      data-slot='select-scroll-down-button'
      className={cn('bg-popover z-10 flex cursor-default items-center justify-center py-1 [&_svg:not([class*="size-"])]:size-4', className)}
      {...props}
    >
      <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} />
    </PrimitiveSelect.ScrollDownButton>
  );
}
