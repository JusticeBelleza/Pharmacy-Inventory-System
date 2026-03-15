'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Cancel01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useCallback, useEffect, useState } from 'react';
import { PaginatedFormField } from '@/components/features';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui';
import { useForm } from 'react-hook-form';
import { inventoryRequestFormPages, inventoryRequestFormSchema } from '@/schemas';
import type { InventoryRequestItem, InventoryRequestItemData } from '@/types';
import type { InventoryRequestFormValues } from '@/schemas';

const COL_SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
};

interface InventoryRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: InventoryRequestItem | null;
  mode: 'admin' | 'employee';
  onApprove?: (request: InventoryRequestItem) => void;
  onReject?: (request: InventoryRequestItem) => void;
  isActioning?: boolean;
}

function mapRequestToFormValues(
  data: InventoryRequestItemData,
): InventoryRequestFormValues {
  return {
    generic_name: data.generic_name ?? '',
    brand_name: data.brand_name ?? '',
    registration_number: data.registration_number ?? '',
    classification: data.classification ?? '',
    price: Number(data.price) || 0,
    quantity: data.quantity ?? 0,
    pharmacologic_category: data.pharmacologic_category ?? '',
    dosage_form: data.dosage_form ?? '',
    dosage_strength: data.dosage_strength ?? '',
    packaging: data.packaging ?? '',
    manufacturer: data.manufacturer ?? '',
    country_origin: data.country_origin ?? '',
    batch_number: data.batch_number ?? '',
    received_date: data.received_date ?? '',
    expiry_date: data.expiry_date ?? '',
    importer: data.importer ?? '',
    trader: data.trader ?? '',
    distributor: data.distributor ?? '',
    detail: '',
  };
}

const STATUS_VARIANTS = {
  pending: 'outline',
  approved: 'default',
  rejected: 'destructive',
} as const;

const STATUS_LABELS = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
} as const;

const TYPE_VARIANTS = {
  create: 'default',
  update: 'secondary',
} as const;

const TYPE_LABELS = {
  create: 'Create',
  update: 'Update',
} as const;

export function InventoryRequestDialog({
  open,
  onOpenChange,
  request,
  mode,
  onApprove,
  onReject,
  isActioning = false,
}: InventoryRequestDialogProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = inventoryRequestFormPages.slice(0, -1);
  const totalPages = pages.length;
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;
  const page = pages[currentPage];

  const form = useForm<InventoryRequestFormValues>({
    resolver: zodResolver(inventoryRequestFormSchema),
    defaultValues: request?.item_data
      ? mapRequestToFormValues(request.item_data)
      : undefined,
    mode: 'onBlur',
  });

  useEffect(() => {
    if (open && request?.item_data) {
      form.reset(mapRequestToFormValues(request.item_data));
      setCurrentPage(0);
    }
  }, [open, request, form]);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen) setCurrentPage(0);
      onOpenChange(nextOpen);
    },
    [onOpenChange],
  );

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleApprove = useCallback(() => {
    if (request && onApprove) onApprove(request);
  }, [request, onApprove]);

  const handleReject = useCallback(() => {
    if (request && onReject) onReject(request);
  }, [request, onReject]);

  const isPending = request?.status === 'pending';
  const canTakeAction = mode === 'admin' && isPending;

  const title = request?.type === 'create'
    ? 'Create item request'
    : 'Update item request';

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-[960px]'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            {title}
            {request && (
              <>
                <Badge variant={TYPE_VARIANTS[request.type]}>
                  {TYPE_LABELS[request.type]}
                </Badge>
                <Badge variant={STATUS_VARIANTS[request.status]}>
                  {STATUS_LABELS[request.status]}
                </Badge>
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            Page {currentPage + 1} of {totalPages}: {page?.title}
            {request && (
              <span className='ml-2 text-muted-foreground'>
                • Requested by <strong>{request.created_by}</strong>
              </span>
            )}
          </DialogDescription>
        </DialogHeader>
        {request && (
          <div className='bg-muted/50 rounded-lg p-4 space-y-2'>
            <p className='text-sm font-medium'>Request details:</p>
            {request.detail && (
              <p className='text-sm text-muted-foreground'>{request.detail}</p>
            )}
            {request.type === 'update' && request.item_data?.edited_fields?.length > 0 && (
              <div className='flex flex-wrap gap-2 pt-1'>
                {request.item_data.edited_fields.map((edit) => (
                  <div
                    key={edit.field}
                    className='text-xs bg-background rounded px-2 py-1 border'
                  >
                    <span className='font-medium'>{edit.field}:</span>{' '}
                    <span className='text-destructive line-through'>{edit.old_value}</span>{' '}
                    <span className='text-primary'>→ {edit.new_value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        <form className='flex flex-col gap-8'>
          <div className='grid grid-cols-6 gap-4 min-h-[296px]'>
            {page?.fields.map((fieldConfig) => (
              <div
                key={fieldConfig.name}
                className={COL_SPAN_CLASSES[fieldConfig.colSpan ?? 2]}
              >
                <PaginatedFormField
                  field={fieldConfig}
                  form={form}
                  readOnly
                />
              </div>
            ))}
          </div>
          <div className='flex items-center justify-between'>
            <div className='flex gap-4'>
              <Button
                type='button'
                variant='secondary'
                disabled={isFirstPage || isActioning}
                onClick={handlePrev}
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} className='stroke-2' />
                Previous page
              </Button>
              <Button
                type='button'
                variant='secondary'
                disabled={isLastPage || isActioning}
                onClick={handleNext}
              >
                Next page
                <HugeiconsIcon icon={ArrowRight02Icon} className='stroke-2' />
              </Button>
            </div>
            {canTakeAction && (
              <div className='flex gap-2'>
                <Button
                  type='button'
                  variant='destructive'
                  disabled={isActioning}
                  onClick={handleReject}
                >
                  {isActioning ? 'Processing...' : 'Reject'}
                  <HugeiconsIcon icon={Cancel01Icon} className='stroke-2' />
                </Button>
                <Button
                  type='button'
                  variant='default'
                  disabled={isActioning}
                  onClick={handleApprove}
                >
                  {isActioning ? 'Processing...' : 'Approve'}
                  <HugeiconsIcon icon={Tick02Icon} className='stroke-2' />
                </Button>
              </div>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
