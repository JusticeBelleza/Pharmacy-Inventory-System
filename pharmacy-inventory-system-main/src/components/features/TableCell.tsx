'use client';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';
import { cn } from '@/lib';
import type {
  TableCellValue,
  TableCellTextProps,
  TableCellNoValue,
  TableCellDateProps,
  TableCellCurrencyProps,
  TableCellNumberProps,
} from '@/types';

function formatDate(
  value: TableCellValue | Date,
  options?: Intl.DateTimeFormatOptions,
) {
  if (!value) return '-';

  try {
    const date = typeof value === 'string' ? new Date(value) : value;
    return date.toLocaleDateString('en-US', options ?? {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return String(value);
  }
}

function formatDateTime(
  value: TableCellValue | Date,
  options?: Intl.DateTimeFormatOptions,
) {
  if (!value) return '-';
  try {
    const date = typeof value === 'string' ? new Date(value) : value;
    return date.toLocaleString('en-US', options ?? {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return String(value);
  }
}

function formatCurrency(
  value: TableCellValue | number,
  currency = 'PHP',
  locale = 'en-PH',
) {
  if (value === null || value === undefined) return '-';

  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(numValue)) return String(value);

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(numValue);
}

function formatNumber(
  value: TableCellNoValue | number,
  locale = 'en-US',
) {
  if (value === null || value === undefined) return '-';

  return new Intl.NumberFormat(locale).format(value);
}

export function TableCellText({
  value,
  className,
  maxWidth = 'max-w-40',
  showTooltip = true,
}: TableCellTextProps) {
  const displayValue = value ?? '-';

  const content = (
    <span className={cn('block truncate', maxWidth, className)}>
      {displayValue}
    </span>
  );

  if (showTooltip && value) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent>
          <p className='max-w-xs'>{value}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}

export function TableCellDate({
  value,
  className,
  format,
  includeTime = false,
}: TableCellDateProps) {
  const displayValue = includeTime
    ? formatDateTime(value, format)
    : formatDate(value, format);

  return <span className={className}>{displayValue}</span>;
}

export function TableCellCurrency({
  value,
  className,
  currency = 'PHP',
  locale = 'en-PH',
}: TableCellCurrencyProps) {
  const displayValue = formatCurrency(value, currency, locale);

  return <span className={cn('tabular-nums', className)}>{displayValue}</span>;
}

export function TableCellNumber({
  value,
  className,
  locale = 'en-US',
}: TableCellNumberProps) {
  const displayValue = formatNumber(value, locale);

  return <span className={cn('tabular-nums', className)}>{displayValue}</span>;
}
