'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  Cancel01Icon,
  MinusSignIcon,
  PlusSignIcon,
  Search01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  FieldContent,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Spinner,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';
import { useInventorySearch } from '@/contexts';
import { apiPost } from '@/lib';
import { createSaleSchema, CREATE_SALE_DEFAULT_VALUES } from '@/schemas';
import type { CreateSaleFormValues } from '@/schemas';
import type {
  CreateSaleDialogProps,
  InventoryExportItem,
  MessageResponse,
} from '@/types';

const FIELD_CLASSES = 'h-14 rounded-lg bg-white border-neutral-900';

function parseNumericInput(value: string): number | undefined {
  if (value === '' || value === '-' || value === '.') return undefined;

  const num = Number(value);

  return isNaN(num) ? undefined : num;
}

function filterNumericInput(value: string): string {
  if (value === '') return value;

  let filtered = value.replace(/[^\d.-]/g, '');
  const decimalCount = (filtered.match(/\./g) || []).length;

  if (decimalCount > 1) {
    const firstDecimalIndex = filtered.indexOf('.');
    filtered =
      filtered.slice(0, firstDecimalIndex + 1) +
      filtered.slice(firstDecimalIndex + 1).replace(/\./g, '');
  }

  if (filtered.includes('-')) {
    const minusCount = (filtered.match(/-/g) || []).length;
    if (minusCount > 1 || filtered.indexOf('-') !== 0)
      filtered =
        (filtered.startsWith('-') ? '-' : '') +
        filtered.replace(/-/g, '');
  }

  return filtered;
}

function ErrorTooltip({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <Tooltip>
      <TooltipTrigger>
        <InputGroupButton variant='destructive' asChild>
          <HugeiconsIcon icon={AlertCircleIcon} className='stroke-2' aria-label='Alert' />
        </InputGroupButton>
      </TooltipTrigger>
      <TooltipContent>{message}</TooltipContent>
    </Tooltip>
  );
}

export function CreateSaleDialog({
  open,
  onOpenChange,
  onSuccess,
}: CreateSaleDialogProps) {
  const { search, isReady, isLoading: isSearchLoading } = useInventorySearch();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<InventoryExportItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<InventoryExportItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateSaleFormValues>({
    resolver: zodResolver(createSaleSchema),
    defaultValues: CREATE_SALE_DEFAULT_VALUES,
  });

  const quantitySold = watch('quantity_sold');

  useEffect(() => {
    if (searchQuery.trim() && isReady) {
      setSearchResults(search(searchQuery));
      setActiveIndex(-1);
    } else {
      setSearchResults([]);
      setActiveIndex(-1);
    }
  }, [searchQuery, search, isReady]);

  useEffect(() => {
    if (activeIndex < 0 || !listRef.current) return;

    const items = listRef.current.querySelectorAll('[data-search-item]');
    items[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleSelectItem = useCallback(
    (item: InventoryExportItem) => {
      setSelectedItem(item);
      setValue('item_id', item.id, { shouldValidate: true });
      setValue('unit_price', item.price, { shouldValidate: true });
      setSearchQuery(item.registration_number);
      setIsSearchOpen(false);
      setActiveIndex(-1);
    },
    [setValue]
  );

  const handleSearchInput = useCallback(
    (value: string) => {
      setSearchQuery(value);

      if (!isSearchOpen) setIsSearchOpen(true);

      if (selectedItem) {
        setSelectedItem(null);
        setValue('item_id', 0);
        setValue('unit_price', 0);
      }
    },
    [isSearchOpen, selectedItem, setValue]
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setSelectedItem(null);
    setValue('item_id', 0);
    setValue('unit_price', 0);
    setIsSearchOpen(false);
    setActiveIndex(-1);
    searchInputRef.current?.focus();
  }, [setValue]);

  const handleSearchKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!isSearchOpen || searchResults.length === 0) {
        if (e.key === 'ArrowDown' && searchResults.length > 0) {
          e.preventDefault();
          setIsSearchOpen(true);
          setActiveIndex(0);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < searchResults.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : searchResults.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (activeIndex >= 0 && activeIndex < searchResults.length)
            handleSelectItem(searchResults[activeIndex]);
          break;
        case 'Escape':
          e.preventDefault();
          setIsSearchOpen(false);
          setActiveIndex(-1);
          break;
      }
    },
    [isSearchOpen, searchResults, activeIndex, handleSelectItem]
  );

  const handleQuantityDecrement = useCallback(() => {
    const current = getValues('quantity_sold');

    if (current > 1)
      setValue('quantity_sold', current - 1, { shouldValidate: true });
  }, [getValues, setValue]);

  const handleQuantityIncrement = useCallback(() => {
    const current = getValues('quantity_sold');
    setValue('quantity_sold', current + 1, { shouldValidate: true });
  }, [getValues, setValue]);

  const onSubmit = useCallback(
    async (values: CreateSaleFormValues) => {
      setIsSubmitting(true);

      try {
        await apiPost<MessageResponse>('/sales/', {
          item_id: values.item_id,
          quantity_sold: values.quantity_sold,
          unit_price: values.unit_price,
          notes: values.notes || null,
        });

        toast.success('Sale created successfully');
        reset();
        setSelectedItem(null);
        setSearchQuery('');
        onOpenChange(false);
        onSuccess?.();
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to create sale';
        toast.error(message);
        console.error('Failed to create sale:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [reset, onOpenChange, onSuccess]
  );

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        reset();
        setSelectedItem(null);
        setSearchQuery('');
        setSearchResults([]);
        setIsSearchOpen(false);
        setActiveIndex(-1);
      }
      onOpenChange(isOpen);
    },
    [onOpenChange, reset]
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>Create a new sale</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='flex flex-col gap-5'
        >
          <Field>
            <FieldLabel htmlFor='item_id'>Item id</FieldLabel>
            <FieldContent>
              <Popover open={isSearchOpen} onOpenChange={setIsSearchOpen}>
                <PopoverTrigger asChild>
                  <InputGroup className={FIELD_CLASSES}>
                    <InputGroupInput
                      id='item_id'
                      placeholder='Search for an item'
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      onFocus={() => {
                        if (searchQuery.trim() && !selectedItem)
                          setIsSearchOpen(true);
                      }}
                      ref={searchInputRef}
                      aria-invalid={!!errors.item_id}
                      aria-expanded={isSearchOpen}
                      aria-activedescendant={
                        activeIndex >= 0
                          ? `search-item-${searchResults[activeIndex]?.id}`
                          : undefined
                      }
                      role='combobox'
                      autoComplete='off'
                    />
                    <InputGroupAddon align='inline-end'>
                      {searchQuery && (
                        <InputGroupButton
                          size='icon-xs'
                          variant='ghost'
                          type='button'
                          onClick={handleClearSearch}
                          aria-label='Clear search'
                        >
                          <HugeiconsIcon
                            icon={Cancel01Icon}
                            className='size-4 stroke-2'
                          />
                        </InputGroupButton>
                      )}
                      {isSearchLoading ? (
                        <Spinner />
                      ) : (
                        <HugeiconsIcon
                          icon={Search01Icon}
                          className='size-4 stroke-2'
                        />
                      )}
                      {errors.item_id && (
                        <ErrorTooltip message={errors.item_id.message} />
                      )}
                    </InputGroupAddon>
                  </InputGroup>
                </PopoverTrigger>
                <PopoverContent
                  className='w-(--radix-popover-trigger-width) max-h-64 overflow-y-auto p-0'
                  align='start'
                  onOpenAutoFocus={(e) => e.preventDefault()}
                >
                  {searchResults.length > 0 ? (
                    <div
                      ref={listRef}
                      role='listbox'
                      className='flex flex-col py-1'
                    >
                      {searchResults.map((item, index) => (
                        <button
                          key={item.id}
                          id={`search-item-${item.id}`}
                          data-search-item
                          type='button'
                          role='option'
                          aria-selected={activeIndex === index}
                          className={`
                            flex cursor-pointer flex-col gap-0.5 px-3 py-2 text-left
                            transition-colors hover:bg-muted outline-none
                            ${activeIndex === index ? 'bg-muted' : ''}
                          `}
                          onClick={() => handleSelectItem(item)}
                          onMouseEnter={() => setActiveIndex(index)}
                        >
                          <span className='text-sm font-medium'>
                             {item.registration_number} · {item.brand_name}
                          </span>
                          <span className='text-xs text-muted-foreground'>
                            {item.generic_name}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : searchQuery.trim() ? (
                    <div className='px-3 py-4 text-center text-sm text-muted-foreground'>
                      No items found
                    </div>
                  ) : null}
                </PopoverContent>
              </Popover>
            </FieldContent>
          </Field>
          <div className='grid grid-cols-2 gap-4'>
            <Field>
              <FieldLabel htmlFor='unit_price'>Unit price</FieldLabel>
              <FieldContent>
                <Controller
                  name='unit_price'
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        id='unit_price'
                        type='text'
                        inputMode='decimal'
                        placeholder='Enter unit price'
                        value={field.value ?? ''}
                        onChange={(e) => {
                          const filtered = filterNumericInput(e.target.value);
                          const parsed = parseNumericInput(filtered);
                          field.onChange(parsed ?? 0);
                        }}
                        onBlur={field.onBlur}
                        ref={field.ref}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  )}
                />
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor='quantity_sold'>Quantity sold</FieldLabel>
              <FieldContent>
                <Controller
                  name='quantity_sold'
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        id='quantity_sold'
                        type='text'
                        inputMode='numeric'
                        placeholder='Enter quantity sold'
                        value={field.value ?? ''}
                        onChange={(e) => {
                          const filtered = filterNumericInput(e.target.value);
                          const parsed = parseNumericInput(filtered);
                          field.onChange(parsed ?? 1);
                        }}
                        onBlur={field.onBlur}
                        ref={field.ref}
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align='inline-end'>
                        {fieldState.invalid && (
                          <ErrorTooltip message={fieldState.error?.message} />
                        )}
                        <InputGroupButton
                          size='icon-xs'
                          variant='outline'
                          type='button'
                          onClick={handleQuantityDecrement}
                          disabled={quantitySold <= 1}
                          aria-label='Decrease'
                        >
                          <HugeiconsIcon
                            icon={MinusSignIcon}
                            className='stroke-2'
                          />
                        </InputGroupButton>
                        <InputGroupButton
                          size='icon-xs'
                          variant='outline'
                          type='button'
                          onClick={handleQuantityIncrement}
                          aria-label='Increase'
                        >
                          <HugeiconsIcon
                            icon={PlusSignIcon}
                            className='stroke-2'
                          />
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                  )}
                />
              </FieldContent>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor='notes'>Notes</FieldLabel>
            <FieldContent>
              <Controller
                name='notes'
                control={control}
                render={({ field }) => (
                  <Textarea
                    id='notes'
                    placeholder='Enter notes'
                    value={field.value ?? ''}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    className='min-h-40 flex-1 rounded-lg bg-white border-neutral-900 overflow-y-auto field-sizing-fixed'
                  />
                )}
              />
            </FieldContent>
          </Field>
          <DialogFooter>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create new sale'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
