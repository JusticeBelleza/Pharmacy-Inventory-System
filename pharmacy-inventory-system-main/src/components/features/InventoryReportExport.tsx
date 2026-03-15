'use client';

import {
  ArrowDown01Icon,
  Calendar03Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  Calendar,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui';
import { apiGetFile } from '@/lib';
import { INVENTORY_CLASSIFICATION_OPTIONS } from '@/schemas/inventory';
import { toast } from 'sonner';

function ClassificationFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string | null) => void;
}) {
  const label = value
    ? INVENTORY_CLASSIFICATION_OPTIONS.find((o) => o.value === value)?.label ?? 'All'
    : 'All';

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className='justify-between'>
        <span>Classification</span>
        <span className='mr-2 max-w-20 truncate text-xs text-muted-foreground'>
          {label}
        </span>
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(v) => onChange(v || null)}
        >
          <DropdownMenuRadioItem
            value=''
            onSelect={(e) => e.preventDefault()}
          >
            All
          </DropdownMenuRadioItem>
          {INVENTORY_CLASSIFICATION_OPTIONS.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              onSelect={(e) => e.preventDefault()}
            >
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

function DateRangeFilter({
  startValue,
  endValue,
  onChange,
}: {
  startValue: string;
  endValue: string;
  onChange: (start: string | null, end: string | null) => void;
}) {
  const [open, setOpen] = useState(false);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

  const displayLabel = (() => {
    if (startValue && endValue) {
      return `${formatDate(startValue)} - ${formatDate(endValue)}`;
    }
    if (startValue) {
      return `From ${formatDate(startValue)}`;
    }
    if (endValue) {
      return `Until ${formatDate(endValue)}`;
    }
    return 'Select date range';
  })();

  const hasValue = startValue || endValue;

  const selected = (() => {
    if (startValue && endValue) {
      return { from: new Date(startValue), to: new Date(endValue) };
    }
    if (startValue) {
      return { from: new Date(startValue), to: undefined };
    }
    if (endValue) {
      return { from: undefined, to: new Date(endValue) };
    }
    return undefined;
  })();

  return (
    <div className='px-2 py-1.5'>
      <Label className='mb-1.5 text-xs font-medium text-muted-foreground'>
        Date range
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            size='sm'
            className={`
              h-8 w-full justify-start rounded-lg text-left text-xs font-normal
              ${!hasValue ? 'text-muted-foreground' : ''}
            `}
          >
            <HugeiconsIcon icon={Calendar03Icon} className='size-3.5 stroke-2' />
            {displayLabel}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <Calendar
            mode='range'
            selected={selected}
            onSelect={(range) => {
              if (!range) return onChange(null, null);

              const start = range.from
                ? [
                  range.from.getFullYear(),
                  String(range.from.getMonth() + 1).padStart(2, '0'),
                  String(range.from.getDate()).padStart(2, '0'),
                ].join('-')
                : null;

              const end = range.to
                ? [
                  range.to.getFullYear(),
                  String(range.to.getMonth() + 1).padStart(2, '0'),
                  String(range.to.getDate()).padStart(2, '0'),
                ].join('-')
                : null;

              onChange(start, end);
            }}
            numberOfMonths={2}
          />
          {hasValue && (
            <div className='border-t p-2'>
              <Button
                variant='ghost'
                size='sm'
                className='h-7 w-full text-xs'
                onClick={() => {
                  onChange(null, null);
                  setOpen(false);
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function InventoryReportExport() {
  const [classification, setClassification] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const hasFilters = classification || dateFrom || dateTo;

  async function handleExport() {
    setIsExporting(true);

    try {
      const params = new URLSearchParams();

      if (classification)
        params.append('classification', classification);
      if (dateFrom)
        params.append('date_from', dateFrom);
      if (dateTo)
        params.append('date_to', dateTo);

      const endpoint = params.toString()
        ? `/inventory/export/report?${params.toString()}`
        : '/inventory/export/report';

      const blob = await apiGetFile(endpoint);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `inventory-report-${new Date().toISOString().slice(0, 10)}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export inventory report:', error);
      toast.error('Failed to generate inventory report');
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <ButtonGroup className='h-14 rounded-lg'>
      <Button
        variant='default'
        size='lg'
        className='h-14 rounded-lg border-blue-900 shadow-sm'
        disabled={isExporting}
        onClick={handleExport}
      >
        {isExporting ? 'Generating report...' : 'Generate a report'}
      </Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='default'
            size='icon-lg'
            className={`
              h-14 rounded-r-none border-blue-900 shadow-sm
              ${hasFilters ? 'ring-2 ring-primary/20' : ''}
            `}
          >
            <HugeiconsIcon icon={ArrowDown01Icon} className='size-6 stroke-2' />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='min-w-72'>
          <DropdownMenuLabel>Report filtered by</DropdownMenuLabel>
          <ClassificationFilter
            value={classification}
            onChange={(value) => setClassification(value ?? '')}
          />
          <DateRangeFilter
            startValue={dateFrom}
            endValue={dateTo}
            onChange={(start, end) => {
              setDateFrom(start ?? '');
              setDateTo(end ?? '');
            }}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
