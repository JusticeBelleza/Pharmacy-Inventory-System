'use client';

import {
  AlertCircleIcon,
  Calendar01Icon,
  MinusSignIcon,
  PlusSignIcon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { format } from 'date-fns';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import {
  Button,
  Calendar,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';
import type { PaginatedFormFieldProps } from '@/types';

const FIELD_CLASSES = 'h-14 rounded-lg bg-white border-neutral-900';

function parseNumericInput(value: string): number | undefined {
  if (value === '' || value === '-' || value === '.')
    return undefined;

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
        (filtered.startsWith('-') ? '-' : '')
        + filtered.replace(/-/g, '');
  }

  return filtered;
}

export function PaginatedFormField({
  field: fieldConfig,
  form,
  readOnly = false,
}: PaginatedFormFieldProps) {
  const { name, label, type, placeholder, options } = fieldConfig;
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => {
        const hasLabelError = (
          type === 'select' || type === 'date' || type === 'textarea'
        );
        const errorTooltip = fieldState.invalid && fieldState.error && (
          <Tooltip>
            <TooltipTrigger>
              <InputGroupButton variant='destructive' asChild>
                <HugeiconsIcon icon={AlertCircleIcon} className='stroke-2' aria-label='Alert' />
              </InputGroupButton>
            </TooltipTrigger>
            <TooltipContent>
              {fieldState.error.message}
            </TooltipContent>
          </Tooltip>
        );
        const input = (() => {
          switch (type) {
            case 'text':
              return (
                <InputGroup className={FIELD_CLASSES}>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    placeholder={placeholder}
                    disabled={readOnly}
                    aria-disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  />
                  {errorTooltip && (
                    <InputGroupAddon align='inline-end'>
                      {errorTooltip}
                    </InputGroupAddon>
                  )}
                </InputGroup>
              );
            case 'password':
              return (
                <InputGroup className={FIELD_CLASSES}>
                  <InputGroupInput
                    {...field}
                    id={field.name}
                    type={showPassword ? 'text' : 'password'}
                    placeholder={placeholder}
                    disabled={readOnly}
                    aria-disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  />
                  <InputGroupAddon align='inline-end'>
                    {errorTooltip}
                    <InputGroupButton
                      variant='ghost'
                      size='icon-xs'
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewOffSlashIcon : ViewIcon}
                        className='stroke-2'
                      />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              );
            case 'number':
              return (
                <InputGroup className={FIELD_CLASSES}>
                  <InputGroupInput
                    id={field.name}
                    type='text'
                    inputMode='decimal'
                    placeholder={placeholder}
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const filtered = filterNumericInput(e.target.value);
                      const parsed = parseNumericInput(filtered);
                      field.onChange(parsed);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  />
                  {errorTooltip && (
                    <InputGroupAddon align='inline-end'>
                      {errorTooltip}
                    </InputGroupAddon>
                  )}
                </InputGroup>
              );
            case 'currency':
              return (
                <InputGroup className={FIELD_CLASSES} aria-disabled={readOnly}>
                  <InputGroupAddon align='inline-start'>₱</InputGroupAddon>
                  <InputGroupInput
                    id={field.name}
                    type='text'
                    inputMode='decimal'
                    placeholder={placeholder}
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const filtered = filterNumericInput(e.target.value);
                      const parsed = parseNumericInput(filtered);
                      field.onChange(parsed);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    disabled={readOnly}
                    aria-disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  />
                  {errorTooltip && (
                    <InputGroupAddon align='inline-end'>
                      {errorTooltip}
                    </InputGroupAddon>
                  )}
                </InputGroup>
              );
            case 'stepper':
              return (
                <InputGroup aria-disabled={readOnly} className={FIELD_CLASSES}>
                  <InputGroupInput
                    id={field.name}
                    type='text'
                    inputMode='numeric'
                    placeholder={placeholder}
                    value={field.value ?? ''}
                    onChange={(e) => {
                      const filtered = filterNumericInput(e.target.value);
                      const parsed = parseNumericInput(filtered);
                      field.onChange(parsed);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    disabled={readOnly}
                    aria-disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  />
                  <InputGroupAddon align='inline-end'>
                    {errorTooltip}
                    <InputGroupButton
                      size='icon-xs'
                      variant='outline'
                      disabled={readOnly}
                      onClick={() => field.onChange(Math.max(0, (Number(field.value) || 0) - 1))}
                      aria-disabled={readOnly}
                      aria-label='Decrease'
                    >
                      <HugeiconsIcon icon={MinusSignIcon} className='stroke-2' />
                    </InputGroupButton>
                    <InputGroupButton
                      size='icon-xs'
                      variant='outline'
                      disabled={readOnly}
                      onClick={() => field.onChange((Number(field.value) || 0) + 1)}
                      aria-disabled={readOnly}
                      aria-label='Increase'
                    >
                      <HugeiconsIcon icon={PlusSignIcon} className='stroke-2' />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              );
            case 'select':
              return (
                <Select
                  value={field.value ?? ''}
                  onValueChange={field.onChange}
                  disabled={readOnly}
                  aria-disabled={readOnly}
                >
                  <SelectTrigger
                    id={field.name}
                    className='w-full data-[size=default]:h-14 rounded-lg bg-white border-neutral-900'
                    aria-disabled={readOnly}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                  <SelectContent position='popper'>
                    {options?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              );
            case 'date':
              return (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id={field.name}
                      variant='outline'
                      disabled={readOnly}
                      className={`
                        w-full justify-between text-left font-normal
                        ${FIELD_CLASSES}
                        ${!field.value ? 'text-muted-foreground' : ''}
                      `}
                      aria-disabled={readOnly}
                      aria-invalid={fieldState.invalid}
                    >
                      {field.value
                        ? format(new Date(field.value), 'MMMM d, yyyy')
                        : <span>{placeholder ?? 'Select date'}</span>
                      }
                      <HugeiconsIcon icon={Calendar01Icon} className='stroke-2' />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) => {
                        field.onChange(date ? format(date, 'yyyy-MM-dd') : '');
                      }}
                      captionLayout='dropdown'
                      fromYear={1900}
                      toYear={2100}
                    />
                  </PopoverContent>
                </Popover>
              );
            case 'textarea':
              return (
                <Textarea
                  {...field}
                  id={field.name}
                  placeholder={placeholder}
                  disabled={readOnly}
                  className='min-h-40 flex-1 rounded-lg bg-white border-neutral-900 overflow-y-auto field-sizing-fixed'
                  aria-invalid={fieldState.invalid}
                />
              );
            default:
              return null;
          }
        })();

        return (
          <Field className='h-full' aria-disabled={readOnly} data-invalid={fieldState.invalid}>
            <FieldLabel className='h-5' htmlFor={field.name}>
              {label}
              {hasLabelError && errorTooltip}
            </FieldLabel>
            <FieldContent>
              {input}
            </FieldContent>
          </Field>
        );
      }}
    />
  );
}
