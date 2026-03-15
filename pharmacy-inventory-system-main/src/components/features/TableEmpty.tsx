import { PensiveIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Empty,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
  TableCell,
  TableRow,
} from '@/components/ui';

export function TableEmpty({ colSpan }: { colSpan: number; }) {
  return (
    <TableRow>
      <TableCell colSpan={colSpan}>
        <Empty>
          <EmptyMedia variant='icon'>
            <HugeiconsIcon icon={PensiveIcon} className='size-8 stroke-2' />
          </EmptyMedia>
          <EmptyTitle>No results found</EmptyTitle>
          <EmptyDescription>
            There were no results found. Please try again later.
          </EmptyDescription>
        </Empty>
      </TableCell>
    </TableRow>
  );
}
