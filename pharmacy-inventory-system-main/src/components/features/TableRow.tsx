'use client';

import { flexRender } from '@tanstack/react-table';
import { TableEmpty, TableLoading } from '@/components/features';
import { TableCell, TableRow as PrimitiveTableRow } from '@/components/ui';
import { cn } from '@/lib';
import type { TableColumnMeta as ColumnMeta, TableRowProps } from '@/types';

export function TableRow<TData, TValue = unknown>({
  table,
  columns,
  isLoading = false,
  skeletonRows = 10,
}: TableRowProps<TData, TValue>) {
  const rows = table.getRowModel().rows;
  const visibleColumns = table.getVisibleFlatColumns();

  if (isLoading) return (
    <TableLoading
      skeletonRows={skeletonRows}
      visibleColumns={visibleColumns}
    />
  );

  if (rows.length === 0)
    return <TableEmpty colSpan={columns.length} />;

  return (
    <>
      {rows.map((row) => (
        <PrimitiveTableRow
          key={row.id}
          data-state={row.getIsSelected() && 'selected'}
        >
          {row.getVisibleCells().map((cell) => {
            const meta = cell.column.columnDef.meta as ColumnMeta | undefined;
            const isSticky = meta?.isSticky === true;

            return (
              <TableCell
                key={cell.id}
                className={cn(isSticky && 'sticky right-0 bg-accent')}
                style={{
                  minWidth: meta?.minWidth,
                  maxWidth: meta?.maxWidth,
                  width: isSticky ? meta?.maxWidth : cell.column.getSize(),
                }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            );
          })}
        </PrimitiveTableRow>
      ))}
    </>
  );
}
