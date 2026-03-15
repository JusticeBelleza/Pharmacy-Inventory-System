'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  PencilEdit02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PaginatedFormField } from '@/components/features';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui';
import type { FieldValues } from 'react-hook-form';
import type { PaginatedFormMode, PaginatedFormProps } from '@/types';

const COL_SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
};

export function PaginatedForm<TFormValues extends FieldValues>({
  open,
  onOpenChange,
  title,
  pages,
  schema,
  defaultValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Save new item',
  mode = 'create',
}: PaginatedFormProps<TFormValues>) {
  const [currentPage, setCurrentPage] = useState(0);
  const [currentMode, setCurrentMode] = useState<PaginatedFormMode>(mode);

  const form = useForm<TFormValues>({
    resolver: zodResolver(schema as any) as any,
    defaultValues,
    mode: 'onBlur',
  });

  const totalPages = pages.length;
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;
  const page = pages[currentPage];
  const isViewing = currentMode === 'view';

  const currentFieldNames = page.fields.map((field) => field.name);

  useEffect(() => {
    if (open) {
      form.reset(defaultValues);
      setCurrentPage(0);
      setCurrentMode(mode);
    }
  }, [open, mode, defaultValues, form]);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    if (!nextOpen) {
      form.reset(defaultValues);
      setCurrentPage(0);
      setCurrentMode(mode);
    }
    onOpenChange(nextOpen);
  }, [defaultValues, form, mode, onOpenChange]);

  const handleNext = useCallback(async () => {
    if (isViewing) {
      setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
      return;
    }
    const valid = await form.trigger(
      currentFieldNames as any,
    );
    if (valid) setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  }, [totalPages, currentFieldNames, form, isViewing]);

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleFormSubmit = useCallback(async (data: TFormValues) => {
    await onSubmit(data);
    handleOpenChange(false);
  }, [onSubmit, handleOpenChange]);

  const handleSwitchToEdit = useCallback(() => {
    setCurrentMode('edit');
  }, []);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-[960px]'>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Page {currentPage + 1} of {totalPages}: {page.title}
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className='flex flex-col gap-8'
        >
          <div className='grid grid-cols-6 gap-4 min-h-[296px]'>
            {page.fields.map((fieldConfig) => (
              <div
                key={fieldConfig.name}
                className={COL_SPAN_CLASSES[fieldConfig.colSpan ?? 2]}
              >
                <PaginatedFormField
                  field={fieldConfig}
                  form={form}
                  readOnly={isViewing}
                />
              </div>
            ))}
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex gap-4'>
              <Button
                type='button'
                variant='secondary'
                disabled={isFirstPage}
                onClick={handlePrev}
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} className='stroke-2' />
                Previous page
              </Button>
              <Button
                type='button'
                variant='secondary'
                disabled={isLastPage}
                onClick={handleNext}
              >
                Next page
                <HugeiconsIcon icon={ArrowRight02Icon} className='stroke-2' />
              </Button>
            </div>
            {isViewing ? (
              <Button
                type='button'
                onClick={handleSwitchToEdit}
              >
                Edit item
                <HugeiconsIcon icon={PencilEdit02Icon} className='stroke-2' />
              </Button>
            ) : (
              <Button
                type={isLastPage ? 'submit' : 'button'}
                disabled={!isLastPage || isSubmitting}
                onClick={!isLastPage ? handleNext : undefined}
              >
                {isSubmitting ? 'Saving...' : submitLabel}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
