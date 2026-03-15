'use client';

import { ArrowLeft01Icon, ArrowLeftDoubleIcon, ArrowRight01Icon, ArrowRightDoubleIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useCallback, useEffect, useState } from 'react';
import {
  Button,
  Input,
  Typography,
} from '@/components/ui';

import type { ChangeEvent, KeyboardEvent } from 'react';
import type { TablePaginationProps } from '@/types';

export function TablePagination({
  page,
  pages,
  hasNext,
  hasPrev,
  onPageChange,
}: TablePaginationProps) {
  const [input, setInput] = useState(String(page));

  useEffect(() => {
    setInput(String(page));
  }, [page]);

  useEffect(() => {
    if (pages > 0 && page > pages) onPageChange(pages);
  }, [page, pages, onPageChange]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleInputBlur = useCallback(() => {
    const parsed = parseInt(input, 10);

    if (!isNaN(parsed) && parsed >= 1 && parsed <= pages && parsed !== page)
      onPageChange(parsed);
    else
      setInput(String(page));
  }, [input, page, pages, onPageChange]);

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleInputBlur();
  };

  const goToFirstPage = useCallback(() => {
    if (hasPrev) onPageChange(1);
  }, [hasPrev, onPageChange]);

  const goToLastPage = useCallback(() => {
    if (hasNext) onPageChange(pages);
  }, [hasNext, onPageChange]);

  const goToNextPage = useCallback(() => {
    if (hasNext) onPageChange(page + 1);
  }, [hasNext, page, onPageChange]);

  const goToPreviousPage = useCallback(() => {
    if (hasPrev) onPageChange(page - 1);
  }, [hasPrev, page, onPageChange]);

  return (
    <div className='h-14 w-full flex items-center justify-center gap-8'>
      <div className='flex items-center justify-center gap-4'>
        <Button
          variant='secondary'
          size='icon-lg'
          disabled={!hasPrev}
          onClick={goToFirstPage}
          className='
            size-14 rounded-lg
            bg-white border-neutral-900 shadow-sm
            disabled:cursor-not-allowed
          '
        >
          <HugeiconsIcon
            icon={ArrowLeftDoubleIcon}
            className='size-8 stroke-2'
          />
        </Button>
        <Button
          variant='secondary'
          size='icon-lg'
          disabled={!hasPrev}
          onClick={goToPreviousPage}
          className='
            size-14 rounded-lg
            bg-white border-neutral-900 shadow-sm
            disabled:cursor-not-allowed
          '
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} className='size-8 stroke-2' />
        </Button>
      </div>
      <div className='flex items-center justify-center gap-4'>
        <Typography>Page</Typography>
        <Input
          className='
            size-14 rounded-lg p-0
            bg-white border-neutral-900 shadow-sm
            text-base text-center font-medium
          '
          value={input}
          onBlur={handleInputBlur}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
        />
        <Typography>of</Typography>
        <Typography weight='medium'>{pages}</Typography>
      </div>
      <div className='flex items-center justify-center gap-4'>
        <Button
          variant='secondary'
          size='icon-lg'
          disabled={!hasNext}
          onClick={goToNextPage}
          className='
            size-14 rounded-lg
            bg-white border-neutral-900 shadow-sm
            disabled:cursor-not-allowed
          '
        >
          <HugeiconsIcon icon={ArrowRight01Icon} className='size-8 stroke-2' />
        </Button>
        <Button
          variant='secondary'
          size='icon-lg'
          disabled={!hasNext}
          onClick={goToLastPage}
          className='
            size-14 rounded-lg
            bg-white border-neutral-900 shadow-sm
            disabled:cursor-not-allowed
          '
        >
          <HugeiconsIcon
            icon={ArrowRightDoubleIcon}
            className='size-8 stroke-2'
          />
        </Button>
      </div>
    </div>
  );
}
