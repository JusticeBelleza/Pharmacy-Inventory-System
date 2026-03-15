import {
  Skeleton,
  TableCell,
  TableRow as PrimitiveTableRow,
} from '@/components/ui';
import { cn } from '@/lib';
import type { Column } from '@tanstack/react-table';
import type { TableColumnMeta as ColumnMeta } from '@/types';

export function TableLoading<TData>({
  skeletonRows,
  visibleColumns,
}: {
    skeletonRows: number;
    visibleColumns: Column<TData, unknown>[];
}) {
  return (
    <>
      {Array.from({ length: skeletonRows }).map((_, row) => (
        <PrimitiveTableRow key={`skeleton-${row}`}>
          {visibleColumns.map((column) => {
            const meta = column.columnDef.meta as ColumnMeta | undefined;
            const isSticky = meta?.isSticky === true;

            return (
              <TableCell
                key={`skeleton-${row}-${column.id}`}
                className={cn(isSticky && 'sticky right-0 bg-neutral-50')}
                style={{
                  minWidth: meta?.minWidth,
                  maxWidth: meta?.maxWidth,
                  width: isSticky ? meta?.maxWidth : column.getSize(),
                }}
              >
                {isSticky
                  ? null
                  : <Skeleton className='h-4 w-full' />
                }
              </TableCell>
            );
          })}
        </PrimitiveTableRow>
      ))}
    </>
  );
}
