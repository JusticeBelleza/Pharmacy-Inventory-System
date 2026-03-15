'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  createBadgeColumn,
  createColumn,
  createDateColumn,
  InventoryRequestDialog,
  PaginatedForm,
  Table,
} from '@/components/features';
import { toast } from 'sonner';
import { apiGet, apiPost } from '@/lib';
import {
  inventoryRequestFormSchema,
  inventoryRequestFormPages,
  INVENTORY_REQUEST_FORM_DEFAULT_VALUES,
  toInventoryRequestPayload,
} from '@/schemas';
import type { ColumnDef } from '@tanstack/react-table';
import type { InventoryRequestFormValues } from '@/schemas';
import type {
  InventoryRequestItem,
  InventoryRequestsResponse,
  TableFilterOption,
} from '@/types';

const columns: ColumnDef<InventoryRequestItem, any>[] = [
  createColumn<InventoryRequestItem>('created_by', 'Requested by', {
    size: 'sm',
  }),
  createBadgeColumn<InventoryRequestItem>('type', 'Type', {
    create: { variant: 'default', label: 'Create' },
    update: { variant: 'secondary', label: 'Update' },
  }, {
    size: 'xs',
  }),
  createColumn<InventoryRequestItem>('detail', 'Detail', {
    size: 'md',
  }),
  createBadgeColumn<InventoryRequestItem>('status', 'Status', {
    pending: { variant: 'outline', label: 'Pending' },
    approved: { variant: 'default', label: 'Approved' },
    rejected: { variant: 'destructive', label: 'Rejected' },
  }, {
    size: 'xs',
  }),
  createDateColumn<InventoryRequestItem>('date_created', 'Created date', {
    size: 'sm',
  }),
];

export default function Page() {
  const [data, setData] = useState<InventoryRequestsResponse | null>();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(0);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const filterOptions: TableFilterOption[] = [
    {
      type: 'select',
      key: 'status',
      label: 'Status',
      options: [
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
        { label: 'Pending', value: 'pending' },
      ],
    },
    {
      type: 'select',
      key: 'type',
      label: 'Type',
      options: [
        { label: 'Create', value: 'create' },
        { label: 'Update', value: 'update' },
      ],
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

      if (filters.status)
        params.append('status', filters.status);
      if (filters.type)
        params.append('type', filters.type);

      const response = await apiGet<InventoryRequestsResponse>(
        `/inventory/requests?${params.toString()}`
      );
      console.log(response);
      setData(response);
    } catch (error) {
      console.error('Failed to fetch inventory requests: ', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLimitChange = useCallback((next: number) => {
    setLimit((prev) => {
      if (next === prev) return prev;

      setPage(1);
      return next;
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

  const [viewItem, setViewItem] = useState<InventoryRequestItem | null>(null);

  const handleView = (row: InventoryRequestItem) => {
    setViewItem(row);
  };

  const handleViewClose = useCallback((open: boolean) => {
    if (!open) {
      setViewItem(null);
    }
  }, []);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCreateSubmitting, setIsCreateSubmitting] = useState(false);

  const handleCreate = () => {
    setIsCreateOpen(true);
  };

  const handleCreateSubmit = useCallback(async (data: InventoryRequestFormValues) => {
    setIsCreateSubmitting(true);

    try {
      const payload = toInventoryRequestPayload(data, 'create');
      await apiPost('/inventory/requests', payload);
      toast.success('Request submitted for review');
      fetchData(true);
    } catch (error) {
      console.error('Failed to submit create request: ', error);
      toast.error('Failed to submit request');
      throw error;
    } finally {
      setIsCreateSubmitting(false);
    }
  }, [fetchData]);

  return (
    <>
      <InventoryRequestDialog
        open={!!viewItem}
        onOpenChange={handleViewClose}
        request={viewItem}
        mode='employee'
      />
      <PaginatedForm<InventoryRequestFormValues>
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        title='Create a new item'
        pages={inventoryRequestFormPages}
        schema={inventoryRequestFormSchema}
        defaultValues={INVENTORY_REQUEST_FORM_DEFAULT_VALUES}
        isSubmitting={isCreateSubmitting}
        submitLabel='Submit for review'
        onSubmit={handleCreateSubmit}
      />
      <Table
        id='employee-inventory-requests'
        data={data?.requests ?? []}
        columns={columns}
        isLoading={isLoading}
        toolbar={{
          onRefresh: handleRefresh,
          isRefreshing,
          showColumns: true,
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
          { type: 'view', label: 'View', onClick: handleView, },
        ]}
        onPageSizeChange={handleLimitChange}
      />
    </>
  );
}
