'use client';

import {
  Cancel01Icon,
  Delete03Icon,
  Edit03Icon,
  MoreHorizontalIcon,
  Tick02Icon,
  ViewIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import type {
  TableRowAction,
  TableRowActionsProps,
  TableRowActionType,
} from '@/types';
import type { IconSvgElement } from '@hugeicons/react';

const actionIcons: Record<TableRowActionType, IconSvgElement> = {
  view: ViewIcon,
  edit: Edit03Icon,
  delete: Delete03Icon,
  reactivate: Tick02Icon,
  deactivate: Cancel01Icon,
  approve: Tick02Icon,
  reject: Cancel01Icon,
};

const destructiveActions: TableRowActionType[] = [
  'delete',
  'deactivate',
  'reject',
];

export function TableRowActions<TData>({
  actions,
  row,
}: TableRowActionsProps<TData>) {
  const visibleActions = actions.filter(
    (action) => !action.hidden || !action.hidden(row)
  );

  if (visibleActions.length === 0) return null;

  const regularActions = visibleActions.filter(
    (action) => !destructiveActions.includes(action.type)
  );
  const dangerActions = visibleActions.filter(
    (action) => destructiveActions.includes(action.type)
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='size-7 rounded-md hover:bg-neutral-200'
        >
          <HugeiconsIcon
            icon={MoreHorizontalIcon}
            className='size-5 stroke-2'
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='min-w-52'>
        {regularActions.map((action) => {
          const icon = actionIcons[action.type];
          const isDisabled = action.disabled ? action.disabled(row) : false;

          return (
            <DropdownMenuItem
              key={action.type}
              disabled={isDisabled}
              onClick={() => action.onClick(row)}
              className='gap-2'
            >
              <HugeiconsIcon icon={icon} className='size-4 stroke-2' />
              {action.label}
            </DropdownMenuItem>
          );
        })}
        {regularActions.length > 0 && dangerActions.length > 0 && (
          <DropdownMenuSeparator />
        )}
        {dangerActions.map((action) => {
          const icon = actionIcons[action.type];
          const isDisabled = action.disabled ? action.disabled(row) : false;

          return (
            <DropdownMenuItem
              key={action.type}
              variant='destructive'
              disabled={isDisabled}
              onClick={() => action.onClick(row)}
              className='gap-2'
            >
              <HugeiconsIcon icon={icon} className='size-4 stroke-2' />
              {action.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
