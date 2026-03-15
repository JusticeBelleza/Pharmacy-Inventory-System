import * as zod from 'zod';
import type { IconSvgElement } from '@hugeicons/react';
import type { ColumnDef, Table } from '@tanstack/react-table';
import type { ComponentProps, ReactNode } from 'react';
import type {
  FieldValues,
  DefaultValues,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
import type { TABLE_COLUMN_SIZES } from '@/components/features';
import type { Badge } from '@/components/ui';
import type { CreateUserFormValues, EditUserFormValues } from '@/schemas';

export interface SidebarRoute {
  path: string;
  name: string;
  icon: IconSvgElement;
}

export interface SidebarAction {
  func: () => void;
  name: string;
  icon: IconSvgElement;
  type: 'default' | 'danger';
  badge?: number;
}

export interface Tab {
  label: string;
  href: string;
}

export type TableColumnSize = keyof typeof TABLE_COLUMN_SIZES;

export interface TableColumnOptions<TData, TValue> {
  enableHiding?: boolean;
  defaultVisible?: boolean;
  size?: TableColumnSize;
  minWidth?: number;
  maxWidth?: number;
  cell?: ColumnDef<TData, TValue>['cell'];
}

export interface TableColumnMeta {
  minWidth?: number;
  maxWidth?: number;
  isSticky?: boolean;
}

export interface TableRowProps<TData, TValue = unknown> {
  table: Table<TData>;
  columns: ColumnDef<TData, TValue>[];
  isLoading?: boolean;
  skeletonRows?: number;
}

export type TableCellNoValue = null | undefined;
export type TableCellValue = string | TableCellNoValue;

export interface TableCellTextProps {
  value: TableCellValue;
  className?: string | undefined;
  maxWidth?: string;
  showTooltip?: boolean;
}

export interface TableCellDateProps {
  value: TableCellValue | Date;
  className?: string | undefined;
  format?: Intl.DateTimeFormatOptions;
  includeTime?: boolean;
}

export interface TableCellCurrencyProps {
  value: TableCellValue | number;
  className?: string | undefined;
  currency?: string;
  locale?: string;
}

export interface TableCellNumberProps {
  value: TableCellNoValue | number;
  className?: string | undefined;
  locale?: string;
}

export type TableRowActionType =
  | 'view'
  | 'edit'
  | 'delete'
  | 'reactivate'
  | 'deactivate'
  | 'approve'
  | 'reject';

export interface TableRowAction<TData> {
  type: TableRowActionType;
  label: string;
  onClick: (row: TData) => void;
  hidden?: (row: TData) => boolean;
  disabled?: (row: TData) => boolean;
}

export interface TableRowActionsProps<TData> {
  actions: TableRowAction<TData>[];
  row: TData;
}

export interface TableToolbarProps<TData> {
  table: Table<TData>;
  onRefresh: () => void;
  search?: {
    value: string;
    onChange: (value: string) => void;
  };
  isRefreshing?: boolean;
  showColumns?: boolean;
  extraToolbar?: ReactNode;
  filters?: {
    options: TableFilterOption[];
    values: Record<string, string>;
    onChange: (key: string, value: string | null) => void;
    onReset?: () => void;
  };
  onCreate?: () => void;
}

export type TableToolbarConfig = Omit<TableToolbarProps<TData>, 'table'>;


export interface TablePaginationProps {
  page: number;
  pages: number;
  hasNext: boolean;
  hasPrev: boolean;
  onPageChange: (page: number) => void;
}

export interface TablePaginationConfig extends TablePaginationProps {
  limit: number;
  items: number;
}

export interface TableProps<TData = any, TValue = any> {
  id: string;
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  isLoading?: boolean;
  toolbar: TableToolbarConfig;
  extraToolbar?: ReactNode;
  pagination: TablePaginationConfig;
  rowActions?: TableRowAction<TData>[];
  onPageSizeChange?: (limit: number) => void;
}

export type BadgeVariant = ComponentProps<typeof Badge>['variant'];

export interface BadgeColumnMapping {
  [key: string]: {
    variant: BadgeVariant;
    label?: string;
  };
}

export interface MultiBadgeColumnBadge<TData> {
  resolve: (value: string, row: TData) => {
    variant: BadgeVariant;
    label: string;
  } | null;
}

export type TableFilterOption =
  | {
    type: 'select';
    key: string;
    label: string;
    options: Array<{ label: string; value: string }>;
  }
  | {
    type: 'number';
    key: string;
    label: string;
    presets?: Array<{ label: string; value: string }>;
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
  }
  | {
    type: 'date';
    key: string;
    label: string;
    placeholder?: string;
  }
  | {
    type: 'date-range';
    startKey: string;
    endKey: string;
    label: string;
    placeholder?: string;
  }
  | {
    type: 'tree';
    key: string;
    label: string;
    tree: TableFilterTreeNode[];
  };

export interface TableFilterTreeNode {
  label: string;
  value: string;
  children?: TableFilterTreeNode[];
}

export type PaginatedFormFieldType =
  | 'text'
  | 'password'
  | 'number'
  | 'currency'
  | 'select'
  | 'date'
  | 'textarea'
  | 'stepper';

export interface PaginatedFormFieldOption {
  label: string;
  value: string;
}

export interface PaginatedFormFieldConfig {
  name: string;
  label: string;
  type: PaginatedFormFieldType;
  placeholder?: string;
  options?: PaginatedFormFieldOption[];
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6;
  required?: boolean;
}

export interface PaginatedFormConfig {
  title: string;
  fields: PaginatedFormFieldConfig[];
  description?: string;
}

export type PaginatedFormMode = 'create' | 'view' | 'edit';

export interface PaginatedFormProps<TFormValues extends FieldValues> {
  open: boolean;
  title: string;
  pages: PaginatedFormConfig[];
  schema: zod.ZodType<TFormValues>;
  onOpenChange: (open: boolean) => void;
  onSubmit: SubmitHandler<TFormValues>;
  defaultValues?: DefaultValues<TFormValues>;
  isSubmitting?: boolean;
  submitLabel?: string;
  mode?: PaginatedFormMode;
}

export interface PaginatedFormFieldProps {
  field: PaginatedFormFieldConfig;
  form: UseFormReturn<any>;
  readOnly?: boolean;
}

export interface UserFormDialogProps {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateUserFormValues | EditUserFormValues) => Promise<void>;
  mode?: PaginatedFormMode;
  defaultValues?: CreateUserFormValues | EditUserFormValues;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export interface CreateSaleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}
