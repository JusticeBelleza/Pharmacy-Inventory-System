'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  TablePagination,
  TableRow as FeatureTableRow,
  TableRowActions,
  TableToolbar,
} from '@/components/features';
import {
  ScrollArea,
  ScrollBar,
  Table as PrimitiveTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { cn } from '@/lib';
import { useOptimalRows } from '@/hooks';
import type { ColumnDef, VisibilityState } from '@tanstack/react-table';
import type { TableProps } from '@/types';

export const TABLE_COLUMN_SIZES = {
  xs: { minWidth: 64, maxWidth: 80, },
  sm: { minWidth: 80, maxWidth: 128, },
  md: { minWidth: 128, maxWidth: 192, },
  lg: { minWidth: 192, maxWidth: 256, },
  xl: { minWidth: 256, maxWidth: 320, },
} as const;

export function Table<TData, TValue = unknown>({
  id,
  data,
  columns: columnsProp,
  isLoading = false,
  toolbar,
  extraToolbar,
  pagination,
  rowActions,
  onPageSizeChange,
}: TableProps<TData, TValue>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const optimalRows = useOptimalRows(mainRef, onPageSizeChange);
  const isReady = optimalRows !== null;

  const getDefaultVisibility = useCallback((): VisibilityState => {
    const defaults: VisibilityState = {};

    columnsProp.forEach((col) => {
      const colId =
        (col as { accessorKey?: string, id?: string }).accessorKey ??
        (col as { id?: string }).id;

      if (colId) {
        const meta = col.meta as { defaultVisible?: boolean } | undefined;
        if (meta?.defaultVisible === false) defaults[colId] = false;
      }
    })

    return defaults;
  }, [columnsProp]);

  const storageKey = `table-columns-${id}`;
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(() => {
    if (typeof window === 'undefined') return getDefaultVisibility();

    try {
      const stored = localStorage.getItem(storageKey);

      if (stored) return JSON.parse(stored);

      return getDefaultVisibility();
    } catch {
      return getDefaultVisibility();
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(columnVisibility));
    } catch {}
  }, [storageKey, columnVisibility]);

  const columns: ColumnDef<TData, TValue>[] = rowActions
    ?
      [
        ...columnsProp,
        {
          id: 'actions',
          header: '',
          cell: (({ row }) => (
            <TableRowActions
              actions={rowActions}
              row={row.original}
            />
          )),
          enableHiding: false,
          meta: {
            isSticky: true,
            minWidth: 48,
            maxWidth: 48,
          },
      } as ColumnDef<TData, TValue>,
      ]
    : columnsProp;

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
    },
  });

  return (
    <main
      ref={mainRef}
      className='
      h-full w-full min-h-0 min-w-0 max-h-full max-w-full
      flex flex-col gap-4
    '
    >
      <div className='h-14 w-full'>
        <TableToolbar
          table={table}
          search={toolbar.search}
          onRefresh={toolbar.onRefresh}
          isRefreshing={toolbar.isRefreshing}
          showColumns={toolbar.showColumns}
          filters={toolbar.filters}
          onCreate={toolbar.onCreate}
          extraToolbar={extraToolbar}
        />
      </div>
      <ScrollArea
        ref={containerRef}
        className='
          h-full w-full max-w-full rounded-xl
          bg-neutral-50 border border-neutral-900 shadow-lg
          flex flex-col overflow-hidden
        '
        scrollbarClassName='bg-neutral-900/20'
        thumbClassName='bg-neutral-900/60'
      >
        <PrimitiveTable className='max-w-full'>
          <TableHeader className='bg-neutral-200'>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className='border-neutral-900'>
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta as {
                    minWidth?: number;
                    maxWidth?: number;
                    isSticky?: boolean;
                  } | undefined;
                  const isSticky = meta?.isSticky === true;

                  return (
                    <TableHead
                      key={header.id}
                      className={cn(isSticky && 'sticky right-0 bg-accent')}
                      style={{
                        minWidth: meta?.minWidth,
                        maxWidth: meta?.maxWidth,
                        width: isSticky ? meta?.maxWidth : header.getSize(),
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                        )
                      }
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            <FeatureTableRow
              table={table}
              columns={columns}
              isLoading={!isReady || isLoading}
              skeletonRows={optimalRows ?? 10}
            />
          </TableBody>
        </PrimitiveTable>
        <ScrollBar
          orientation='horizontal'
          className='bg-neutral-900/20'
          thumbClassName='bg-neutral-900/60'
        />
      </ScrollArea>
      <div className='h-14 w-full'>
        <TablePagination {...pagination} />
      </div>
    </main>
  );
}
