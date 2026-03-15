'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircleIcon,
  PencilEdit02Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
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
  FieldTitle,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';
import {
  createUserFormSchema,
  editUserFormSchema,
  CREATE_USER_FORM_DEFAULT_VALUES,
} from '@/schemas';
import type { CreateUserFormValues, EditUserFormValues } from '@/schemas';
import type { PaginatedFormMode, UserFormDialogProps } from '@/types';

const FIELD_CLASSES = 'h-14 rounded-lg bg-white border-neutral-900';

const ROLE_OPTIONS = [
  { label: 'Admin', value: 'admin' },
  { label: 'Employee', value: 'employee' },
];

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

export function UserFormDialog({
  open,
  onOpenChange,
  title,
  mode = 'create',
  defaultValues = CREATE_USER_FORM_DEFAULT_VALUES,
  isSubmitting = false,
  submitLabel = 'Create new user',
  onSubmit,
}: UserFormDialogProps) {
  const isCreate = mode === 'create';
  const [currentMode, setCurrentMode] = useState(mode);
  const readOnly = currentMode === 'view';
  const [showPassword, setShowPassword] = useState(false);

  const schema = isCreate ? createUserFormSchema : editUserFormSchema;

  const form = useForm<CreateUserFormValues | EditUserFormValues>({
    resolver: zodResolver(schema as any) as any,
    defaultValues,
  });

  useEffect(() => {
    if (open) {
      form.reset(defaultValues);
      setCurrentMode(mode);
      setShowPassword(false);
    }
  }, [open, defaultValues, mode, form]);

  const handleOpenChange = useCallback((value: boolean) => {
    if (!value) form.reset(defaultValues);
    onOpenChange(value);
  }, [onOpenChange, form, defaultValues]);

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await onSubmit(data);
      handleOpenChange(false);
    } catch {}
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-xl'>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
          <div className='grid grid-cols-2 gap-4'>
            <Controller
              name='first_name'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>First name</FieldLabel>
                  <FieldContent>
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        placeholder='Enter first name'
                        disabled={readOnly}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
            <Controller
              name='last_name'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>Last name</FieldLabel>
                  <FieldContent>
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        placeholder='Enter last name'
                        disabled={readOnly}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
            <Controller
              name='email'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>Email</FieldLabel>
                  <FieldContent>
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        placeholder='Enter email address'
                        disabled={readOnly}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
            <Controller
              name='role'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={!isCreate} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>
                    User role
                    {fieldState.invalid && (
                      <ErrorTooltip message={fieldState.error?.message} />
                    )}
                  </FieldLabel>
                  <FieldContent>
                    <Select
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                      disabled={!isCreate}
                    >
                      <SelectTrigger
                        id={field.name}
                        className='w-full data-[size=default]:h-14 rounded-lg bg-white border-neutral-900'
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder='Select role' />
                      </SelectTrigger>
                      <SelectContent position='popper'>
                        {ROLE_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FieldContent>
                </Field>
              )}
            />
            <Controller
              name='phone_number'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>Phone number</FieldLabel>
                  <FieldContent>
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        placeholder='Enter phone number'
                        disabled={readOnly}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
            <Controller
              name='telephone'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className='h-5'>Telephone</FieldLabel>
                  <FieldContent>
                    <InputGroup className={FIELD_CLASSES}>
                      <InputGroupInput
                        {...field}
                        id={field.name}
                        placeholder='Enter telephone number'
                        disabled={readOnly}
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <InputGroupAddon align='inline-end'>
                          <ErrorTooltip message={fieldState.error?.message} />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                  </FieldContent>
                </Field>
              )}
            />
            <div className='col-span-2'>
              <Controller
                name='password'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field aria-disabled={readOnly} data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className='h-5'>
                      {isCreate ? 'Password' : 'New password'}
                    </FieldLabel>
                    <FieldContent>
                      <InputGroup className={FIELD_CLASSES}>
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          type={showPassword ? 'text' : 'password'}
                          placeholder={isCreate ? 'Enter password' : 'Leave empty to keep current'}
                          disabled={readOnly}
                          aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon align='inline-end'>
                          {fieldState.invalid && (
                            <ErrorTooltip message={fieldState.error?.message} />
                          )}
                          <InputGroupButton
                            type='button'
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
                    </FieldContent>
                  </Field>
                )}
              />
            </div>
          </div>
          <DialogFooter>
            {readOnly ? (
              <Button
                type='button'
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentMode('edit');
                }}
              >
                Edit user
                <HugeiconsIcon icon={PencilEdit02Icon} className='stroke-2' />
              </Button>
            ) : (
                <Button type='submit' disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : 'Save changes'}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
