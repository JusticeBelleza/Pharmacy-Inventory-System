'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createColumn,
  createDateColumn,
  PageHeader,
  Table,
  UserFormDialog,
} from '@/components/features';
import { toast } from 'sonner';
import { apiGet, apiPost, apiPatch } from '@/lib';
import { CREATE_USER_FORM_DEFAULT_VALUES } from '@/schemas';
import type { ColumnDef } from '@tanstack/react-table';
import type { CreateUserFormValues, EditUserFormValues } from '@/schemas';
import type {
  PaginatedFormMode,
  UserItemData,
  UsersListResponse,
} from '@/types';

const columns: ColumnDef<UserItemData, any>[] = [
  createColumn<UserItemData>('name', 'Full name', {
    size: 'md',
  }),
  createColumn<UserItemData>('email', 'Email', {
    size: 'lg',
  }),
  createColumn<UserItemData>('role', 'Role', {
    size: 'sm',
  }),
  createColumn<UserItemData>('telephone', 'Telephone #', {
    size: 'md',
  }),
  createColumn<UserItemData>('phone_number', 'Phone #', {
    size: 'md',
  }),
  createDateColumn<UserItemData>('updated_at', 'Updated at', {
    size: 'md',
  }),
  createDateColumn<UserItemData>('created_at', 'Created at', {
    size: 'md',
  }),
];

export default function Page() {
  const [data, setData] = useState<UsersListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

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

      const response = await apiGet<UsersListResponse>(
        `/users?${params.toString()}`
      );
      setData(response);
    } catch (error) {
      console.error('Failed to fetch inventory items: ', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [page, limit, debouncedSearch]);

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

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCreateSubmitting, setIsCreateSubmitting] = useState(false);

  const [selectedUser, setSelectedUser] = useState<UserItemData | null>(null);
  const [detailMode, setDetailMode] = useState<PaginatedFormMode>('view');
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditSubmitting, setIsEditSubmitting] = useState(false);

  const detailDefaultValues = useMemo((): EditUserFormValues => {
    if (!selectedUser) return { ...CREATE_USER_FORM_DEFAULT_VALUES };

    const [first_name = '', ...rest] = selectedUser.name.split(' ');
    const last_name = rest.join(' ');

    return {
      email: selectedUser.email,
      password: '',
      first_name,
      last_name,
      telephone: selectedUser.telephone ?? '',
      phone_number: selectedUser.phone_number ?? '',
      role: selectedUser.role as 'admin' | 'employee',
    };
  }, [selectedUser]);

  const handleCreate = () => {
    setIsCreateOpen(true);
  };

  const handleView = useCallback((row: UserItemData) => {
    setSelectedUser(row);
    setDetailMode('view');
    setIsDetailOpen(true);
  }, []);

  const handleEdit = useCallback((row: UserItemData) => {
    setSelectedUser(row);
    setDetailMode('edit');
    setIsDetailOpen(true);
  }, []);

  const handleCreateSubmit = useCallback(async (data: CreateUserFormValues) => {
    setIsCreateSubmitting(true);

    try {
      const payload = {
        ...data,
        telephone: data.telephone || null,
        phone_number: data.phone_number || null,
      };

      await apiPost('/auth/register', payload);
      toast.success('User created successfully');
      fetchData(true);
    } catch (error) {
      console.error('Failed to create user: ', error);
      toast.error('Failed to create user');
      throw error;
    } finally {
      setIsCreateSubmitting(false);
    }
  }, [fetchData]);

  const handleEditSubmit = useCallback(async (data: EditUserFormValues) => {
    if (!selectedUser) return;

    setIsEditSubmitting(true);

    try {
      const payload: Record<string, unknown> = {
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
        phone_number: data.phone_number || null,
      };

      if (data.password) payload.password = data.password;

      await apiPatch(`/users/${selectedUser.id}`, payload);
      toast.success('User updated successfully');
      fetchData(true);
    } catch (error) {
      console.error('Failed to update user: ', error);
      toast.error('Failed to update user');
      throw error;
    } finally {
      setIsEditSubmitting(false);
    }
  }, [selectedUser, fetchData]);

  const handleDetailOpenChange = useCallback((open: boolean) => {
    setIsDetailOpen(open);
    if (!open) setSelectedUser(null);
  }, []);

  return (
    <div className='
      h-full w-full min-h-0 min-w-0 max-h-full max-w-full
      flex flex-col gap-5
    '>
      <PageHeader title='Users' />
      <UserFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        title='Create a new user'
        defaultValues={CREATE_USER_FORM_DEFAULT_VALUES}
        isSubmitting={isCreateSubmitting}
        submitLabel='Create new user'
        onSubmit={handleCreateSubmit}
      />
      <UserFormDialog
        open={isDetailOpen}
        onOpenChange={handleDetailOpenChange}
        mode={detailMode}
        title={selectedUser?.name ?? 'User details'}
        defaultValues={detailDefaultValues}
        isSubmitting={isEditSubmitting}
        submitLabel='Save changes'
        onSubmit={handleEditSubmit}
      />
      <div className='h-full w-full min-h-0 min-w-0 max-h-full max-w-full'>
        <Table
          id='admin-users'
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
            { type: 'edit', label: 'Edit', onClick: handleEdit, },
          ]}
          onPageSizeChange={handleLimitChange}
        />
      </div>
    </div>
  );
}
