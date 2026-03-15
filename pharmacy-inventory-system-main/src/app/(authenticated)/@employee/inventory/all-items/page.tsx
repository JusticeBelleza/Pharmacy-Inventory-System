'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  createColumn,
  createCurrencyColumn,
  createDateColumn,
  createNumberColumn,
  PaginatedForm,
  Table,
} from '@/components/features';
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
  Switch,
} from '@/components/ui';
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
  InventoryItemData,
  InventoryListResponse,
  PaginatedFormMode,
  TableFilterOption,
} from '@/types';

const columns: ColumnDef<InventoryItemData, any>[] = [
  createColumn<InventoryItemData>('registration_number', 'Registration #', {
    defaultVisible: true,
    size: 'md',
  }),
  createColumn<InventoryItemData>('generic_name', 'Generic name', {
    defaultVisible: true,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('brand_name', 'Brand name', {
    defaultVisible: true,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('pharmacologic_category', 'Category', {
    defaultVisible: true,
    size: 'md',
  }),
  createColumn<InventoryItemData>('dosage_form', 'Dosage form', {
    defaultVisible: true,
    size: 'md',
  }),
  createColumn<InventoryItemData>('dosage_strength', 'Dosage strength', {
    defaultVisible: true,
    size: 'sm',
  }),
  createColumn<InventoryItemData>('packaging', 'Packaging', {
    defaultVisible: false,
    size: 'xl',
  }),
  createColumn<InventoryItemData>('classification', 'Classification', {
    defaultVisible: true,
    size: 'md',
  }),
  createCurrencyColumn<InventoryItemData>('price', 'Price', {
    defaultVisible: true,
    size: 'sm',
  }),
  createNumberColumn<InventoryItemData>('quantity', 'Stock', {
    defaultVisible: true,
    size: 'xs',
  }),
  createColumn<InventoryItemData>('country_origin', 'Country of origin', {
    defaultVisible: false,
    size: 'md',
  }),
  createColumn<InventoryItemData>('manufacturer', 'Manufacturer', {
    defaultVisible: false,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('trader', 'Trader', {
    defaultVisible: false,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('importer', 'Importer', {
    defaultVisible: false,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('distributor', 'Distributor', {
    defaultVisible: false,
    size: 'lg',
  }),
  createColumn<InventoryItemData>('batch_number', 'Batch #', {
    defaultVisible: true,
    size: 'sm',
  }),
  createDateColumn<InventoryItemData>('received_date', 'Received date', {
    defaultVisible: false,
    size: 'md',
  }),
  createDateColumn<InventoryItemData>('expiry_date', 'Expiry date', {
    defaultVisible: true,
    size: 'md',
    enableHiding: false,
  }),
];

export default function Page() {
  const [data, setData] = useState<InventoryListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(0);
  const [isActive, setIsActive] = useState(false);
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
      ?
        [
          {
            type: 'select' as const,
            key: 'category',
            label: 'Category',
            options: data.categories.map((option) => ({
              label: `${option.name} (${option.count})`,
              value: option.name,
            })),
          },
        ]
      : []
    ),
    {
      type: 'number',
      key: 'min_quantity',
      label: 'Minimum stock',
      min: 0,
      placeholder: 'Enter amount',
      presets: [
        { label: '≤ 10', value: '0' },
        { label: '> 10', value: '11' },
        { label: '> 50', value: '51' },
        { label: '> 100', value: '101' },
      ],
    },
    {
      type: 'number',
      key: 'max_quantity',
      label: 'Maximum stock',
      min: 0,
      placeholder: 'Enter amount',
      presets: [
        { label: '≤ 10', value: '10' },
        { label: '≤ 50', value: '50' },
        { label: '≤ 100', value: '100' },
        { label: '≤ 500', value: '500' },
      ],
    },
    {
      type: 'number',
      key: 'expiring_days',
      label: 'Expires within (days)',
      min: 1,
      placeholder: 'Enter days',
      presets: [
        { label: '7 days', value: '7' },
        { label: '30 days', value: '30' },
        { label: '90 days', value: '90' },
        { label: '6 months', value: '180' },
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

      if (debouncedSearch)
        params.append('search', debouncedSearch);
      if (filters.category)
        params.append('category', filters.category);
      if (filters.min_quantity)
        params.append('min_quantity', filters.min_quantity);
      if (filters.max_quantity)
        params.append('max_quantity', filters.max_quantity);
      if (filters.expiring_days)
        params.append('expiring_days', filters.expiring_days);

      params.append('is_active', String(!isActive));

      const response = await apiGet<InventoryListResponse>(
        `/inventory?${params.toString()}`
      );
      setData(response);
    } catch (error) {
      console.error('Failed to fetch inventory items: ', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [page, limit, debouncedSearch, filters, isActive]);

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
  const [isCreateSubmitting, setIsCreateSubmitting] = useState(false);

  const [selectedItem, setSelectedItem] = useState<InventoryItemData | null>(null);
  const [detailMode, setDetailMode] = useState<PaginatedFormMode>('view');
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditSubmitting, setIsEditSubmitting] = useState(false);

  const detailDefaultValues = useMemo(() => {
    if (!selectedItem) return INVENTORY_REQUEST_FORM_DEFAULT_VALUES;

    const { id, price, ...rest } = selectedItem;

    return { ...rest, price: Number(price), detail: '' };
  }, [selectedItem]);

  const handleCreate = () => {
    setIsCreateOpen(true);
  };

  const handleView = useCallback((row: InventoryItemData) => {
    setSelectedItem(row);
    setDetailMode('view');
    setIsDetailOpen(true);
  }, []);

  const handleEdit = useCallback((row: InventoryItemData) => {
    setSelectedItem(row);
    setDetailMode('edit');
    setIsDetailOpen(true);
  }, []);

  const handleCreateSubmit = useCallback(async (data: InventoryRequestFormValues) => {
    setIsCreateSubmitting(true);

    try {
      const payload = toInventoryRequestPayload(data, 'create');
      await apiPost('/inventory/requests', payload);
      toast.success('Create request submitted for review');
      fetchData(true);
    } catch (error) {
      console.error('Failed to submit create request: ', error);
      toast.error('Failed to submit create request');
      throw error;
    } finally {
      setIsCreateSubmitting(false);
    }
  }, [fetchData]);

  const handleEditSubmit = useCallback(async (data: InventoryRequestFormValues) => {
    if (!selectedItem) return;

    setIsEditSubmitting(true);

    try {
      const payload = toInventoryRequestPayload(
        data,
        'update',
        selectedItem.id
      );
      await apiPost('/inventory/requests', payload);
      toast.success('Edit request submitted for review');
      fetchData(true);
    } catch (error) {
      console.error('Failed to submit edit request: ', error);
      toast.error('Failed to submit edit request');
      throw error;
    } finally {
      setIsEditSubmitting(false);
    }
  }, [selectedItem, fetchData]);

  const handleDetailOpenChange = useCallback((open: boolean) => {
    setIsDetailOpen(open);

    if (!open) setSelectedItem(null);
  }, []);

  return (
    <>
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
      <PaginatedForm<InventoryRequestFormValues>
        open={isDetailOpen}
        onOpenChange={handleDetailOpenChange}
        mode={detailMode}
        title={selectedItem?.generic_name ?? 'Item details'}
        pages={inventoryRequestFormPages}
        schema={inventoryRequestFormSchema}
        defaultValues={detailDefaultValues}
        isSubmitting={isEditSubmitting}
        submitLabel='Submit for review'
        onSubmit={handleEditSubmit}
      />
      <Table
        id='employee-inventory-all-items'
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
          showColumns: true,
          filters: {
            options: filterOptions,
            values: filters,
            onChange: handleFilterChange,
            onReset: handleFilterReset,
          },
          onCreate: handleCreate,
        }}
        extraToolbar={
          <FieldLabel
            htmlFor='switchIsActive'
            className='h-14 bg-white border-neutral-900 rounded-lg shadow-sm'
          >
            <Field orientation='horizontal' className='h-14'>
              <FieldContent>
                <FieldTitle>Show deactivated items</FieldTitle>
              </FieldContent>
              <Switch
                id='switchIsActive'
                checked={isActive}
                onCheckedChange={(checked) => {
                  setIsActive(!!checked);
                  setPage(1);
                }}
              />
            </Field>
          </FieldLabel>
        }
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
          {
            type: 'view',
            label: 'View',
            onClick: handleView,
            hidden: (row) => !row.is_active,
          },
          {
            type: 'edit',
            label: 'Edit',
            onClick: handleEdit,
            hidden: (row) => !row.is_active,
          },
        ]}
        onPageSizeChange={handleLimitChange}
      />
    </>
  );
}
