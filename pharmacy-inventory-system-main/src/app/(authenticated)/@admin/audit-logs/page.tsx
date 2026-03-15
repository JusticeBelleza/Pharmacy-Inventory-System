'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  createColumn,
  createDateColumn,
  createMultiBadgeColumn,
  PageHeader,
  Table,
} from '@/components/features';
import {
  apiGet,
  parseAuditEventType,
  AUDIT_CATEGORY_LABELS,
  AUDIT_CATEGORY_VARIANTS,
  AUDIT_SUBCATEGORY_LABELS,
  AUDIT_SUBCATEGORY_VARIANTS,
  AUDIT_ACTION_LABELS,
  AUDIT_ACTION_VARIANTS,
  AUDIT_EVENT_TYPE_TREE,
} from '@/lib';
import type { ColumnDef } from '@tanstack/react-table';
import type {
  AuditLogItemData,
  AuditLogsResponse,
  TableFilterOption,
} from '@/types';

const columns: ColumnDef<AuditLogItemData, any>[] = [
  createMultiBadgeColumn<AuditLogItemData>('event_type', 'Event type', [
    {
      resolve: (value) => {
        const parsed = parseAuditEventType(value as AuditLogItemData['event_type']);
        if (!parsed) return null;
        return {
          variant: AUDIT_CATEGORY_VARIANTS[parsed.category],
          label: AUDIT_CATEGORY_LABELS[parsed.category],
        };
      },
    },
    {
      resolve: (value) => {
        const parsed = parseAuditEventType(value as AuditLogItemData['event_type']);
        if (!parsed?.subcategory) return null;
        return {
          variant: AUDIT_SUBCATEGORY_VARIANTS[parsed.subcategory],
          label: AUDIT_SUBCATEGORY_LABELS[parsed.subcategory],
        };
      },
    },
    {
      resolve: (value) => {
        const parsed = parseAuditEventType(value as AuditLogItemData['event_type']);
        if (!parsed) return null;
        return {
          variant: AUDIT_ACTION_VARIANTS[parsed.action],
          label: AUDIT_ACTION_LABELS[parsed.action],
        };
      },
    },
  ], {
    size: 'lg',
  }),
  createColumn<AuditLogItemData>('description', 'Description', {
    size: 'xl',
  }),
  createColumn<AuditLogItemData>('created_by', 'Created by', {
    size: 'lg',
  }),
  createDateColumn<AuditLogItemData>('created_at', 'Created at', {
    size: 'md',
  }),
];

export default function Page() {
  const [data, setData] = useState<AuditLogsResponse | null>(null);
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
    {
      type: 'tree',
      key: 'event_type',
      label: 'Event type',
      tree: AUDIT_EVENT_TYPE_TREE,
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

      if (filters.event_type && !filters.event_type.startsWith('__'))
        params.append('event_type', filters.event_type);

      const response = await apiGet<AuditLogsResponse>(
        `/logs?${params.toString()}`
      );
      setData(response);
    } catch (error) {
      console.error('Failed to fetch audit log items: ', error);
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

  return (
    <div className='
      h-full w-full min-h-0 min-w-0 max-h-full max-w-full
      flex flex-col gap-5
    '>
      <PageHeader title='Audit logs' />
      <div className='h-full w-full min-h-0 min-w-0 max-h-full max-w-full'>
        <Table
          id='admin-audit-logs'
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
          onPageSizeChange={handleLimitChange}
        />
      </div>
    </div>
  );
}
