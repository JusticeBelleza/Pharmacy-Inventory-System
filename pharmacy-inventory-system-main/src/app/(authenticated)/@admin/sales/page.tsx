'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  createColumn,
  createCurrencyColumn,
  createDateColumn,
  createNumberColumn,
  CreateSaleDialog,
  PageHeader,
  Table,
} from '@/components/features';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui';
import { toast } from 'sonner';
import { apiDelete, apiGet } from '@/lib';
import type { ColumnDef } from '@tanstack/react-table';
import type {
  SaleItemData,
  SalesListResponse,
  TableFilterOption,
} from '@/types';

const columns: ColumnDef<SaleItemData, any>[] = [
  createColumn<SaleItemData>('generic_name', 'Generic name', {
    size: 'lg',
  }),
  createColumn<SaleItemData>('brand_name', 'Brand name', {
    size: 'lg',
  }),
  createColumn<SaleItemData>('pharmacologic_category', 'Category', {
    size: 'md',
  }),
  createColumn<SaleItemData>('classification', 'Classification', {
    size: 'md',
  }),
  createColumn<SaleItemData>('notes', 'Notes', {
    size: 'md',
  }),
  createCurrencyColumn<SaleItemData>('unit_price', 'Price', {
    size: 'xs',
  }),
  createNumberColumn<SaleItemData>('quantity_sold', 'Quantity', {
    size: 'xs'
  }),
  createCurrencyColumn<SaleItemData>('total_amount', 'Amount', {
    size: 'sm',
  }),
  createDateColumn<SaleItemData>('sale_date', 'Sold on', {
    size: 'sm',
  }),
  createColumn<SaleItemData>('created_by', 'Sold by', {
    size: 'lg',
  }),
];

export default function Page() {
  const [data, setData] = useState<SalesListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filterOptions: TableFilterOption[] = [
    ...(data?.categories
      ? [
        {
          type: 'select' as const,
          key: 'category',
          label: 'Category',
          options: data.categories.map((option) => ({
            label: `${option.name} (${option.count})`,
            value: option.name,
          })),
        },
      ] : []
    ),
    {
      type: 'date-range',
      startKey: 'start_date',
      endKey: 'end_date',
      label: 'Date range',
      placeholder: 'Select date range',
    },
  ];

  const fetchData = useCallback(async (showRefreshing = false) => {
    if (limit === 0) return;

    if (showRefreshing) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (debouncedSearch)
        params.append('search', debouncedSearch);
      if (filters.category)
        params.append('category', filters.category);
      if (filters.start_date)
        params.append('start_date', filters.start_date);
      if (filters.end_date)
        params.append('end_date', filters.end_date);

      const response = await apiGet<SalesListResponse>(
        `/sales?${params.toString()}`
      );
      setData(response);
    } catch (error) {
      console.error('Failed to fetch sales items: ', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [page, limit, debouncedSearch, filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLimitChange = useCallback((newLimit: number) => {
    setLimit((prevLimit) => {
      if (newLimit !== prevLimit) {
        setPage(1);
        return newLimit;
      }
      return prevLimit;
    });
  }, []);

  const handleRefresh = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  const handleFilterChange = useCallback((key: string, value: string | null) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value ?? '',
    }));
    setPage(1);
  }, [setFilters, setPage]);

  const handleFilterReset = useCallback(() => {
    setFilters({});
    setPage(1);
  }, []);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleCreate = () => {
    setIsCreateOpen(true);
  };

  const [deleteItem, setDeleteItem] = useState<SaleItemData | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = useCallback((row: SaleItemData) => {
    setDeleteItem(row);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteItem) return;

    setIsDeleting(true);

    try {
      await apiDelete(`/sales/${deleteItem.id}`);
      toast.success('Sale entry deleted successfully');
      setDeleteItem(null);
      fetchData(true);
    } catch (error) {
      console.error('Failed to delete sale entry: ', error);
      toast.error('Failed to delete sale entry');
    } finally {
      setIsDeleting(false);
    }
  }, [deleteItem, fetchData]);

  return (
    <>
      <div className='
        h-full w-full min-h-0 min-w-0 max-h-full max-w-full
        flex flex-col gap-5
      '>
        <PageHeader title='Sales' />
        <div className='h-full w-full min-h-0 min-w-0 max-h-full max-w-full'>
          <Table
            id='admin-sales'
            data={data?.items ?? []}
            columns={columns}
            isLoading={isLoading}
            toolbar={{
              onRefresh: handleRefresh,
              search: {
                value: searchQuery,
                onChange: setSearchQuery,
              },
              isRefreshing,
              filters: {
                options: filterOptions,
                values: filters,
                onChange: handleFilterChange,
                onReset: handleFilterReset,
              },
              onCreate: handleCreate,
            }}
            pagination={{
              page: data?.page ?? 1,
              pages: data?.total_pages ?? 1,
              limit: data?.page_size ?? limit,
              items: data?.total ?? 0,
              hasNext: data?.has_next ?? false,
              hasPrev: data?.has_previous ?? false,
              onPageChange: setPage,
            }}
            rowActions={[
              { type: 'delete', label: 'Delete', onClick: handleDelete, },
            ]}
            onPageSizeChange={handleLimitChange}
          />
        </div>
      </div>
      <AlertDialog
        open={!!deleteItem}
        onOpenChange={(open) => !open && setDeleteItem(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this sale entry?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the sale entry for
              <strong> {deleteItem?.generic_name}</strong>? This action
              cannot be undone and does not restore inventory quantity.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant='destructive'
              disabled={isDeleting}
              onClick={handleDeleteConfirm}
            >
              {isDeleting ? 'Deleting...' : 'Delete entry'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <CreateSaleDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSuccess={() => fetchData(true)}
      />
    </>
  );
}
