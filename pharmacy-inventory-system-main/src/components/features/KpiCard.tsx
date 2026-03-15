'use client';

import {
  Card,
  CardContent,
  CardHeader,
  Skeleton,
  Typography,
} from '@/components/ui';

interface KpiCardProps {
  title: string;
  value: number | null;
  format: (value: number) => string;
  isLoading: boolean;
}

export function KpiCard({ title, value, format, isLoading }: KpiCardProps) {
  return (
    <Card className='
      h-full rounded-xl
      bg-neutral-50 border border-neutral-900 shadow-md
    '>
      <CardHeader>
        <Typography
          variant='heading4'
          weight='medium'
          className='text-base md:text-lg'
        >
          {title}
        </Typography>
      </CardHeader>
      <CardContent className='flex items-center'>
        {isLoading
          ? (
            <Skeleton className='h-8 w-full' />
          ) : (
            <Typography
              variant='paragraph'
              weight='bold'
              className='text-2xl md:text-3xl text-blue-900'
            >
              {!!value ? format(value) : 'N/A'}
            </Typography>
          )
        }
      </CardContent>
    </Card>
  );
}
