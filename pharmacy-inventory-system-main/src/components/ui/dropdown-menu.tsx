'use client';

import { Tick02Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { DropdownMenu as PrimitiveDropdownMenu } from 'radix-ui';
import { cn } from '@/lib';
import type { ComponentProps } from 'react';

export function DropdownMenu({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Root>) {
  return (
    <PrimitiveDropdownMenu.Root data-slot='dropdown-menu' {...props} />
  );
}

export function DropdownMenuPortal({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Portal>) {
  return (
    <PrimitiveDropdownMenu.Portal data-slot='dropdown-menu-portal' {...props} />
  );
}

export function DropdownMenuTrigger({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Trigger>) {
  return (
    <PrimitiveDropdownMenu.Trigger
      data-slot='dropdown-menu-trigger'
      {...props}
    />
  );
}

export function DropdownMenuContent({
  className,
  align = 'start',
  sideOffset = 4,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Content>) {
  return (
    <PrimitiveDropdownMenu.Portal>
      <PrimitiveDropdownMenu.Content
        data-slot='dropdown-menu-content'
        sideOffset={sideOffset}
        align={align}
        className={cn(
          'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/5 bg-popover text-popover-foreground min-w-48 rounded-2xl p-1 shadow-2xl ring-1 duration-100 z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto data-[state=closed]:overflow-hidden',
          className
        )}
        {...props}
      />
    </PrimitiveDropdownMenu.Portal>
  );
}

export function DropdownMenuGroup({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Group>) {
  return (
    <PrimitiveDropdownMenu.Group data-slot='dropdown-menu-group' {...props} />
  );
}

export function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <PrimitiveDropdownMenu.Item
      data-slot='dropdown-menu-item'
      data-inset={inset}
      data-variant={variant}
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:text-destructive not-data-[variant=destructive]:focus:**:text-accent-foreground gap-2.5 rounded-xl px-3 py-2 text-sm [&_svg:not([class*="size-"])]:size-4 group/dropdown-menu-item relative flex cursor-default items-center outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.CheckboxItem>) {
  return (
    <PrimitiveDropdownMenu.CheckboxItem
      data-slot='dropdown-menu-checkbox-item'
      className={cn(
        'focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground gap-2.5 rounded-xl py-2 pr-8 pl-3 text-sm [&_svg:not([class*="size-"])]:size-4 relative flex cursor-default items-center outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        className='pointer-events-none absolute right-2 flex items-center justify-center pointer-events-none'
        data-slot='dropdown-menu-checkbox-item-indicator'
      >
        <PrimitiveDropdownMenu.ItemIndicator>
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
        </PrimitiveDropdownMenu.ItemIndicator>
      </span>
      {children}
    </PrimitiveDropdownMenu.CheckboxItem>
  );
}

export function DropdownMenuRadioGroup({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.RadioGroup>) {
  return (
    <PrimitiveDropdownMenu.RadioGroup
      data-slot='dropdown-menu-radio-group'
      {...props}
    />
  );
}

export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.RadioItem>) {
  return (
    <PrimitiveDropdownMenu.RadioItem
      data-slot='dropdown-menu-radio-item'
      className={cn(
        'focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground gap-2.5 rounded-xl py-2 pr-8 pl-3 text-sm [&_svg:not([class*="size-"])]:size-4 relative flex cursor-default items-center outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      {...props}
    >
      <span
        className='pointer-events-none absolute right-2 flex items-center justify-center pointer-events-none'
        data-slot='dropdown-menu-radio-item-indicator'
      >
        <PrimitiveDropdownMenu.ItemIndicator>
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
        </PrimitiveDropdownMenu.ItemIndicator>
      </span>
      {children}
    </PrimitiveDropdownMenu.RadioItem>
  );
}

export function DropdownMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Label> & {
  inset?: boolean
}) {
  return (
    <PrimitiveDropdownMenu.Label
      data-slot='dropdown-menu-label'
      data-inset={inset}
      className={cn('text-muted-foreground px-3 py-2.5 text-xs data-[inset]:pl-8', className)}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Separator>) {
  return (
    <PrimitiveDropdownMenu.Separator
      data-slot='dropdown-menu-separator'
      className={cn('bg-border/50 -mx-1 my-1 h-px', className)}
      {...props}
    />
  );
}

export function DropdownMenuShortcut({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      data-slot='dropdown-menu-shortcut'
      className={cn('text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground ml-auto text-xs tracking-widest', className)}
      {...props}
    />
  );
}

export function DropdownMenuSub({
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.Sub>) {
  return <PrimitiveDropdownMenu.Sub data-slot='dropdown-menu-sub' {...props} />
}

export function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <PrimitiveDropdownMenu.SubTrigger
      data-slot='dropdown-menu-sub-trigger'
      data-inset={inset}
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground gap-2 rounded-xl px-3 py-2 text-sm [&_svg:not([class*="size-"])]:size-4 flex cursor-default items-center outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className
      )}
      {...props}
    >
      {children}
      <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className='ml-auto' />
    </PrimitiveDropdownMenu.SubTrigger>
  );
}

export function DropdownMenuSubContent({
  className,
  ...props
}: ComponentProps<typeof PrimitiveDropdownMenu.SubContent>) {
  return (
    <PrimitiveDropdownMenu.SubContent
      data-slot='dropdown-menu-sub-content'
      className={cn('data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/5 bg-popover text-popover-foreground min-w-36 rounded-2xl p-1 shadow-2xl ring-1 duration-100 z-50 origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden', className )}
      {...props}
    />
  );
}
