'use client';

import { useState } from 'react';
import {
  Add01Icon,
  Calendar03Icon,
  Cancel01Icon,
  FilterIcon,
  FilterHorizontalIcon,
  Refresh04Icon,
  Search01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Button,
  Calendar,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui';
import { cn } from '@/lib';
import type { Table } from '@tanstack/react-table';
import type { TableFilterOption, TableFilterTreeNode, TableToolbarProps } from '@/types';

function SelectFilter({
  filter,
  value,
  onChange,
}: {
  filter: Extract<TableFilterOption, { type: 'select' }>;
  value: string;
  onChange: (key: string, value: string | null) => void;
}) {
  const label = value
    ? filter.options.find((o) => o.value === value)?.label ?? 'All'
    : 'All';

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className='justify-between'>
        <span>{filter.label}</span>
        <span className='mr-2 max-w-20 truncate text-xs text-muted-foreground'>
          {label}
        </span>
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(v) => onChange(filter.key, v || null)}
        >
          <DropdownMenuRadioItem value='' onSelect={(e) => e.preventDefault()}>All</DropdownMenuRadioItem>
          {filter.options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} onSelect={(e) => e.preventDefault()}>
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

function NumberFilter({
  filter,
  value,
  onChange,
}: {
  filter: Extract<TableFilterOption, { type: 'number' }>;
  value: string;
  onChange: (key: string, value: string | null) => void;
}) {
  const [customInput, setCustomInput] = useState('');
  const isPresetValue = filter.presets?.some((p) => p.value === value);
  const displayLabel = value
    ? (filter.presets?.find((p) => p.value === value)?.label ?? value)
    : 'All';

  const handleCustomApply = () => {
    if (customInput.trim() === '') onChange(filter.key, null);
    else onChange(filter.key, customInput.trim());
  };

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className='justify-between'>
        <span>{filter.label}</span>
        <span className='mr-2 max-w-20 truncate text-xs text-muted-foreground'>
          {displayLabel}
        </span>
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className='min-w-48'>
        <DropdownMenuRadioGroup
          value={isPresetValue || !value ? value : ''}
          onValueChange={(v) => {
            onChange(filter.key, v || null);
            setCustomInput('');
          }}
        >
          <DropdownMenuRadioItem value='' onSelect={(e) => e.preventDefault()}>All</DropdownMenuRadioItem>
          {filter.presets?.map((preset) => (
            <DropdownMenuRadioItem key={preset.value} value={preset.value} onSelect={(e) => e.preventDefault()}>
              {preset.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <div
          className='flex items-center gap-2 px-2 py-1.5'
          onKeyDown={(e) => e.stopPropagation()}
        >
          <Input
            type='number'
            min={filter.min}
            max={filter.max}
            step={filter.step ?? 1}
            placeholder={filter.placeholder ?? 'Custom'}
            value={!isPresetValue && value ? value : customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              if (e.target.value.trim() !== '') {
                onChange(filter.key, e.target.value.trim());
              }
            }}
            className='h-8 text-xs rounded-lg'
          />
        </div>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

function DateFilter({
  filter,
  value,
  onChange,
}: {
  filter: Extract<TableFilterOption, { type: 'date' }>;
  value: string;
  onChange: (key: string, value: string | null) => void;
}) {
  const [open, setOpen] = useState(false);

  const displayLabel = value
    ? new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : filter.placeholder ?? 'Pick a date';

  return (
    <div className='px-2 py-1.5'>
      <Label className='text-xs font-medium text-muted-foreground mb-1.5'>
        {filter.label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            size='sm'
            className={cn(
              'w-full justify-start text-left font-normal h-8 rounded-lg text-xs',
              !value && 'text-muted-foreground',
            )}
          >
            <HugeiconsIcon icon={Calendar03Icon} className='size-3.5 stroke-2' />
            {displayLabel}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <Calendar
            mode='single'
            selected={value ? new Date(value) : undefined}
            onSelect={(date) => {
              if (date) {
                const iso = [
                  date.getFullYear(),
                  String(date.getMonth() + 1).padStart(2, '0'),
                  String(date.getDate()).padStart(2, '0'),
                ].join('-');
                onChange(filter.key, iso);
              } else {
                onChange(filter.key, null);
              }
              setOpen(false);
            }}
          />
          {value && (
            <div className='border-t p-2'>
              <Button
                variant='ghost'
                size='sm'
                className='w-full h-7 text-xs'
                onClick={() => {
                  onChange(filter.key, null);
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

function DateRangeFilter({
  filter,
  startValue,
  endValue,
  onChange,
}: {
  filter: Extract<TableFilterOption, { type: 'date-range' }>;
  startValue: string;
  endValue: string;
  onChange: (key: string, value: string | null) => void;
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
    return filter.placeholder ?? 'Select date range';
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
      <Label className='text-xs font-medium text-muted-foreground mb-1.5'>
        {filter.label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant='outline'
            size='sm'
            className={cn(
              'w-full justify-start text-left font-normal h-8 rounded-lg text-xs',
              !hasValue && 'text-muted-foreground',
            )}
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
              if (range?.from) {
                const isoStart = [
                  range.from.getFullYear(),
                  String(range.from.getMonth() + 1).padStart(2, '0'),
                  String(range.from.getDate()).padStart(2, '0'),
                ].join('-');
                onChange(filter.startKey, isoStart);
              } else {
                onChange(filter.startKey, null);
              }
              if (range?.to) {
                const isoEnd = [
                  range.to.getFullYear(),
                  String(range.to.getMonth() + 1).padStart(2, '0'),
                  String(range.to.getDate()).padStart(2, '0'),
                ].join('-');
                onChange(filter.endKey, isoEnd);
              } else {
                onChange(filter.endKey, null);
              }
            }}
            numberOfMonths={2}
          />
          {hasValue && (
            <div className='border-t p-2'>
              <Button
                variant='ghost'
                size='sm'
                className='w-full h-7 text-xs'
                onClick={() => {
                  onChange(filter.startKey, null);
                  onChange(filter.endKey, null);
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

function TreeFilterNode({
  node,
  value,
  onChange,
  filterKey,
  depth = 0,
}: {
  node: TableFilterTreeNode;
  value: string;
  onChange: (key: string, value: string | null) => void;
  filterKey: string;
  depth?: number;
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = value === node.value;

  if (hasChildren) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger
          className={cn(
            'justify-between',
            depth > 0 && 'pl-4',
          )}
        >
          <span>{node.label}</span>
          {value && (value === node.value || node.children?.some(c =>
            c.value === value || c.children?.some(gc => gc.value === value)
          )) && (
            <span className='mr-2 size-1.5 rounded-full bg-primary' />
          )}
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          {node.children!.map((child) => (
            <TreeFilterNode
              key={child.value}
              node={child}
              value={value}
              onChange={onChange}
              filterKey={filterKey}
              depth={depth + 1}
            />
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  return (
    <DropdownMenuRadioItem
      value={node.value}
      onSelect={(e) => e.preventDefault()}
      className={cn(depth > 0 && 'pl-4')}
    >
      {node.label}
    </DropdownMenuRadioItem>
  );
}

function TreeFilter({
  filter,
  value,
  onChange,
}: {
  filter: Extract<TableFilterOption, { type: 'tree' }>;
  value: string;
  onChange: (key: string, value: string | null) => void;
}) {
  const findLabel = (nodes: TableFilterTreeNode[], targetValue: string): string | null => {
    for (const node of nodes) {
      if (node.value === targetValue) return node.label;
      if (node.children) {
        const found = findLabel(node.children, targetValue);
        if (found) return found;
      }
    }
    return null;
  };

  const displayLabel = value
    ? findLabel(filter.tree, value) ?? 'All'
    : 'All';

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className='justify-between'>
        <span>{filter.label}</span>
        <span className='mr-2 max-w-20 truncate text-xs text-muted-foreground'>
          {displayLabel}
        </span>
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(v) => onChange(filter.key, v || null)}
        >
          <DropdownMenuRadioItem value='' onSelect={(e) => e.preventDefault()}>
            All
          </DropdownMenuRadioItem>
          {filter.tree.map((node) => (
            <TreeFilterNode
              key={node.value}
              node={node}
              value={value}
              onChange={onChange}
              filterKey={filter.key}
            />
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

function FilterRenderer({
  filter,
  values,
  onChange,
}: {
  filter: TableFilterOption;
  values: Record<string, string>;
  onChange: (key: string, value: string | null) => void;
}) {
  switch (filter.type) {
    case 'select':
      return <SelectFilter filter={filter} value={values[filter.key] ?? ''} onChange={onChange} />;
    case 'number':
      return <NumberFilter filter={filter} value={values[filter.key] ?? ''} onChange={onChange} />;
    case 'date':
      return <DateFilter filter={filter} value={values[filter.key] ?? ''} onChange={onChange} />;
    case 'date-range':
      return (
        <DateRangeFilter
          filter={filter}
          startValue={values[filter.startKey] ?? ''}
          endValue={values[filter.endKey] ?? ''}
          onChange={onChange}
        />
      );
    case 'tree':
      return <TreeFilter filter={filter} value={values[filter.key] ?? ''} onChange={onChange} />;
  }
}

export function TableToolbar<TData>({
  table,
  onRefresh,
  search,
  isRefreshing = false,
  showColumns = false,
  extraToolbar,
  filters,
  onCreate,
}: TableToolbarProps<TData>) {
  const allColumns = table.getAllColumns().filter((col) => col.getCanHide());
  const visibleCount = allColumns.filter((col) => col.getIsVisible()).length;
  const totalCount = allColumns.length;

  const hasActiveFilters = filters?.values
    ? Object.values(filters.values).some((value) => value && value !== '')
    : false;

  return (
    <div className='h-14 w-full flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Button
          variant='secondary'
          size='lg'
          disabled={isRefreshing}
          className='
            h-14 rounded-lg
            bg-white border-neutral-900 shadow-sm
            hover:bg-neutral-50
          '
          onClick={onRefresh}
        >
          Refresh
          <HugeiconsIcon
            icon={Refresh04Icon}
            className={`size-6 stroke-2 ${isRefreshing ? 'animate-spin' : ''}`}
          />
        </Button>
        {onCreate && (
          <Button
            variant='default'
            size='lg'
            className='h-14 rounded-lg border-blue-900 shadow-sm'
            onClick={onCreate}
          >
            Create
            <HugeiconsIcon icon={Add01Icon} className='size-6 stroke-2' />
          </Button>
        )}
        {extraToolbar}
      </div>
      <div className='flex gap-4'>
        {showColumns && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='secondary'
                size='lg'
                className='
                  h-14 rounded-lg
                  bg-white border-neutral-900 shadow-sm
                  hover:bg-neutral-50
                '
              >
                Columns
                <HugeiconsIcon
                  icon={FilterHorizontalIcon}
                  className='size-6 stroke-2'
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='min-w-56'>
              <DropdownMenuLabel className='flex items-center justify-between'>
                <span>Toggle columns</span>
                <span className='text-muted-foreground'>
                  {visibleCount}/{totalCount}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {allColumns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  onSelect={(event) => event.preventDefault()}
                >
                  {
                    typeof column.columnDef.header === 'string'
                      ? column.columnDef.header
                      : column.id
                  }
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {filters && filters.options.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='secondary'
                size='lg'
                className={`
                  h-14 rounded-lg
                  bg-white border-neutral-900 shadow-sm
                  hover:bg-neutral-50
                  ${hasActiveFilters && 'ring-2 ring-primary/20'}
                `}
              >
                Filters
                <HugeiconsIcon
                  icon={FilterIcon}
                  className={`
                    size-6 stroke-2
                    ${hasActiveFilters && 'fill-primary/20'}
                  `}
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='min-w-56'>
              <DropdownMenuLabel className='flex items-center justify-between'>
                <span>Filter by</span>
                {hasActiveFilters && (
                  <button
                    type='button'
                    className='text-xs font-normal text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center gap-1'
                    onClick={() => filters.onReset?.()}
                  >
                    <HugeiconsIcon icon={Cancel01Icon} className='size-3 stroke-2' />
                    Clear all
                  </button>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {filters.options.map((filter) => {
                const key = filter.type === 'date-range'
                  ? `${filter.startKey}-${filter.endKey}`
                  : filter.key;
                return (
                  <FilterRenderer
                    key={key}
                    filter={filter}
                    values={filters.values}
                    onChange={filters.onChange}
                  />
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {search && (
          <InputGroup
            className='
              h-14 rounded-lg
              bg-white border-neutral-900 shadow-sm
            '
          >
            <InputGroupInput
              placeholder='Search'
              className='min-w-56'
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
            />
            <InputGroupAddon align='inline-end'>
              <HugeiconsIcon icon={Search01Icon} className='size-6 stroke-2' />
            </InputGroupAddon>
          </InputGroup>
        )}
      </div>
    </div>
  );
}
