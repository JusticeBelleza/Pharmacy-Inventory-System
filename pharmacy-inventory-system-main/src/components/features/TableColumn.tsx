'use client';

import {
  Badge,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typography,
} from '@/components/ui';
import { TABLE_COLUMN_SIZES } from '@/components/features';
import type { AccessorFn, ColumnDef } from '@tanstack/react-table';
import type { ComponentProps } from 'react';
import type {
  BadgeVariant,
  BadgeColumnMapping,
  MultiBadgeColumnBadge,
  TableColumnOptions,
  TableColumnSize,
} from '@/types';

function getSizeStyles(options?: {
  size?: TableColumnSize;
  minWidth?: number;
  maxWidth?: number;
}) {
  const preset = options?.size
    ? TABLE_COLUMN_SIZES[options.size]
    : TABLE_COLUMN_SIZES.md;

  return {
    minWidth: options?.minWidth ?? preset.minWidth,
    maxWidth: options?.maxWidth ?? preset.maxWidth,
  };
}

function CellWithTooltip({
  value,
  maxWidth,
}: {
  value: string;
  maxWidth: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className='block truncate' style={{ maxWidth }}>{value}</span>
      </TooltipTrigger>
      <TooltipContent>
        <Typography variant='small' className='max-w-xs'>{value}</Typography>
      </TooltipContent>
    </Tooltip>
  );
}

export function createColumn<TData, TValue = string>(
  accessorKey: keyof TData & string,
  header: string,
  options?: TableColumnOptions<TData, TValue>
): ColumnDef<TData, TValue> {
  const { minWidth, maxWidth } = getSizeStyles(options);

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: options?.cell ?? (({ getValue }) => {
      const value = getValue();
      if (value === null || value === undefined || value === '') return '-';

      return (
        <CellWithTooltip value={String(value)} maxWidth={String(maxWidth)} />
      );
    }),
  } as ColumnDef<TData, TValue>;
}

export function createAccessorColumn<TData, TValue = string>(
  id: string,
  header: string,
  accessorFn: AccessorFn<TData, TValue>,
  options?: TableColumnOptions<TData, TValue>,
): ColumnDef<TData, TValue> {
  const { minWidth, maxWidth } = getSizeStyles(options);

  return {
    id,
    header,
    accessorFn,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: options?.cell ?? (({ getValue }) => {
      const value = getValue();
      if (value === null || value === undefined || value === '') return '-';
      return (
        <CellWithTooltip value={String(value)} maxWidth={String(maxWidth)} />
      );
    }),
  };
}

export function createDateColumn<TData>(
  accessorKey: keyof TData & string,
  header: string,
  options?: Omit<TableColumnOptions<TData, string>, 'cell'> & {
    format?: Intl.DateTimeFormatOptions;
  }
): ColumnDef<TData, string> {
  const { minWidth, maxWidth } = getSizeStyles({ size: 'md', ...options });
  const dateFormat = options?.format ?? {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: ({ getValue }) => {
      const value = getValue();

      if (!value) return '-';

      try {
        return new Date(value).toLocaleDateString('en-US', dateFormat);
      } catch {
        return value;
      }
    },
  } as ColumnDef<TData, string>;
}

export function createCurrencyColumn<TData>(
  accessorKey: keyof TData & string,
  header: string,
  options?: Omit<TableColumnOptions<TData, string | number>, 'cell'> & {
    currency?: string;
    locale?: string;
  }
): ColumnDef<TData, string | number> {
  const { minWidth, maxWidth } = getSizeStyles({ size: 'sm', ...options });
  const currency = options?.currency ?? 'PHP';
  const locale = options?.locale ?? 'en-PH';

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: ({ getValue }) => {
      const value = getValue();

      if (value === null || value === undefined) return '-';

      const numValue = typeof value === 'string' ? parseFloat(value) : value;

      if (isNaN(numValue)) return value;

      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
      }).format(numValue);
    },
  } as ColumnDef<TData, string | number>;
}

export function createNumberColumn<TData>(
  accessorKey: keyof TData & string,
  header: string,
  options?: Omit<TableColumnOptions<TData, number>, 'cell'> & {
    locale?: string;
  }
): ColumnDef<TData, number> {
  const { minWidth, maxWidth } = getSizeStyles({ size: 'sm', ...options });
  const locale = options?.locale ?? 'en-US';

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: ({ getValue }) => {
      const value = getValue();

      if (value === null || value === undefined) return '-';

      return new Intl.NumberFormat(locale).format(value);
    },
  } as ColumnDef<TData, number>;
}

export function createBadgeColumn<TData>(
  accessorKey: keyof TData & string,
  header: string,
  mappings: BadgeColumnMapping,
  options?: Omit<TableColumnOptions<TData, string>, 'cell'>
): ColumnDef<TData, string> {
  const { minWidth, maxWidth } = getSizeStyles({ size: 'sm', ...options });

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: ({ getValue }) => {
      const value = getValue();

      if (!value) return '-';

      const stringValue = String(value).toLowerCase();
      const mapping = mappings[stringValue];

      if (!mapping) return (
        <Badge variant='outline'>
          {String(value)}
        </Badge>
      );

      return (
        <Badge variant={mapping.variant}>
          {mapping.label ?? String(value)}
        </Badge>
      );
    },
  } as ColumnDef<TData, string>;
}

export function createMultiBadgeColumn<TData>(
  accessorKey: keyof TData & string,
  header: string,
  badges: MultiBadgeColumnBadge<TData>[],
  options?: Omit<TableColumnOptions<TData, string>, 'cell'>
): ColumnDef<TData, string> {
  const { minWidth, maxWidth } = getSizeStyles({ size: 'md', ...options });

  return {
    accessorKey,
    header,
    enableHiding: options?.enableHiding ?? true,
    meta: {
      defaultVisible: options?.defaultVisible ?? true,
      minWidth,
      maxWidth,
    },
    size: minWidth,
    minSize: minWidth,
    maxSize: maxWidth,
    cell: ({ getValue, row }) => {
      const value = getValue();

      if (!value) return '-';

      const resolved = badges
        .map((b) => b.resolve(String(value), row.original))
        .filter(Boolean) as { variant: BadgeVariant; label: string }[];

      if (resolved.length === 0) return (
        <Badge variant='outline'>{String(value)}</Badge>
      );

      return (
        <div className='flex flex-wrap items-center gap-1'>
          {resolved.map((badge, i) => (
            <Badge key={i} variant={badge.variant}>{badge.label}</Badge>
          ))}
        </div>
      );
    },
  } as ColumnDef<TData, string>;
}
