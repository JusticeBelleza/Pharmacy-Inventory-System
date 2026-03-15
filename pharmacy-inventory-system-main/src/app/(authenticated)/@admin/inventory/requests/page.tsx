'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  createBadgeColumn,
  createColumn,
  createCurrencyColumn,
  createDateColumn,
  InventoryRequestDialog,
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
import { useInventorySearch } from '@/contexts';
import { apiGet, apiPost } from '@/lib';
import type { ColumnDef } from '@tanstack/react-table';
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
    update: { variant: 'outline', label: 'Update' },
  }, {
    size: 'xs',
  }),
  createColumn<InventoryRequestItem>('detail', 'Detail', {
    size: 'md',
  }),
  createDateColumn<InventoryRequestItem>('date_created', 'Created at', {
    size: 'md',
  }),
  createBadgeColumn<InventoryRequestItem>('status', 'Status', {
    pending: { variant: 'outline', label: 'Pending' },
    approved: { variant: 'default', label: 'Approved' },
    rejected: { variant: 'destructive', label: 'Rejected' },
  }, {
    size: 'xs',
  }),
];

export default function Page() {
  const { refresh: refreshInventorySearch } = useInventorySearch();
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

  const [actionTarget, setActionTarget] = useState<InventoryRequestItem | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [isActioning, setIsActioning] = useState(false);
  const [actionFromDialog, setActionFromDialog] = useState(false);

  const handleApprove = useCallback((row: InventoryRequestItem, fromDialog = false) => {
    setActionTarget(row);
    setActionType('approve');
    setActionFromDialog(fromDialog);
  }, []);

  const handleReject = useCallback((row: InventoryRequestItem, fromDialog = false) => {
    setActionTarget(row);
    setActionType('reject');
    setActionFromDialog(fromDialog);
  }, []);

  const handleActionConfirm = useCallback(async () => {
    if (!actionTarget || !actionType) return;

    setIsActioning(true);

    try {
      await apiPost(`/inventory/requests/${actionTarget.id}/${actionType}`);
      toast.success(`Request ${actionType}d successfully`);

      setActionTarget(null);
      setActionType(null);

      if (actionFromDialog) setViewItem(null);

      setActionFromDialog(false);
      fetchData(true);

      if (actionType === 'approve') refreshInventorySearch();
    } catch (error) {
      console.error(`Failed to ${actionType} request: `, error);
      toast.error(`Failed to ${actionType} request`);
    } finally {
      setIsActioning(false);
    }
  }, [actionTarget, actionType, actionFromDialog, fetchData]);

  const handleActionDialogClose = useCallback((open: boolean) => {
    if (!open) {
      setActionTarget(null);
      setActionType(null);
      setActionFromDialog(false);
    }
  }, []);

  return (
    <>
      <InventoryRequestDialog
        open={!!viewItem}
        onOpenChange={handleViewClose}
        request={viewItem}
        mode='admin'
        onApprove={(row) => handleApprove(row, true)}
        onReject={(row) => handleReject(row, true)}
        isActioning={isActioning}
      />
      <Table
        id='admin-inventory-requests'
        data={data?.requests ?? []}
        columns={columns}
        isLoading={isLoading}
        toolbar={{
          onRefresh: handleRefresh,
          isRefreshing,
          filters: {
            options: filterOptions,
            values: filters,
            onChange: handleFilterChange,
            onReset: handleFilterReset,
          },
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
          {
            type: 'approve',
            label: 'Approve',
            onClick: handleApprove,
            hidden: (row) => row.status !== 'pending',
          },
          {
            type: 'reject',
            label: 'Reject',
            onClick: handleReject,
            hidden: (row) => row.status !== 'pending',
          },
        ]}
        onPageSizeChange={handleLimitChange}
      />
      <AlertDialog open={!!actionTarget} onOpenChange={handleActionDialogClose}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {actionType === 'approve' ? 'Approve' : 'Reject'} this request?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {actionType} the request
              {actionTarget?.detail ? <> <strong>{actionTarget.detail}</strong></> : ''}
              {' '}by <strong>{actionTarget?.created_by}</strong>?
              {actionType === 'approve'
                ? ' The changes will be applied to the inventory.'
                : ' The request will be rejected without applying changes.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isActioning}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant={actionType === 'reject' ? 'destructive' : 'default'}
              disabled={isActioning}
              onClick={handleActionConfirm}
            >
              {isActioning
                ? (actionType === 'approve' ? 'Approving...' : 'Rejecting...')
                : (actionType === 'approve' ? 'Approve request' : 'Reject request')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
