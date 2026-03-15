'use client';

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ScrollArea,
  ScrollBar,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typography
} from '@/components/ui';
import type { ItemForecast, SalesAnalytics } from '@/types';
import type { ColumnDef } from '@tanstack/react-table';

const CHART_COLORS = [
  'var(--color-chart-5)',
  'var(--color-chart-4)',
  'var(--color-chart-3)',
  'var(--color-chart-2)',
  'var(--color-chart-1)',
];

function TruncatedCell({
  value,
  maxWidth = '100%'
}: { value: string, maxWidth?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className='block truncate' style={{ maxWidth }}>{value}</span>
      </TooltipTrigger>
      <TooltipContent>{value}</TooltipContent>
    </Tooltip>
  );
}

const columns: ColumnDef<ItemForecast>[] = [
  {
    accessorKey: 'generic_name',
    header: 'Generic name',
    cell: ({ getValue }) => <TruncatedCell value={getValue() as string} />,
    meta: { minWidth: 128, maxWidth: 192, },
  },
  {
    accessorKey: 'brand_name',
    header: 'Brand name',
    cell: ({ getValue }) => <TruncatedCell value={getValue() as string} />,
    meta: { minWidth: 128, maxWidth: 192, },
  },
  {
    accessorKey: 'avg_monthly_qty',
    header: 'Average monthly quantity',
    cell: ({ getValue }) => (
      <span className='tabular-nums'>
        {(getValue() as number).toLocaleString(
          'en-PH',
          { maximumFractionDigits: 1 }
        )}
      </span>
    ),
    meta: { minWidth: 80, maxWidth: 128, },
  },
  {
    accessorKey: 'current_qty',
    header: 'Current quantity',
    cell: ({ getValue }) => (
      <span className='tabular-nums'>
        {(getValue() as number).toLocaleString()}
      </span>
    ),
    meta: { minWidth: 80, maxWidth: 128, },
  },
  {
    accessorKey: 'months_remaining',
    header: 'Months left',
    cell: ({ getValue }) => {
      const value = getValue() as number;
      return (
        <span className={`tabular-nums ${value <= 1
          ? 'text-red-600 font-medium'
          : value <= 3 ? 'text-amber-600' : ''}
        `}>
          {value.toLocaleString('en-PH', { maximumFractionDigits: 1 })}
        </span>
      );
    },
    meta: { minWidth: 80, maxWidth: 128, },
  },
  {
    accessorKey: 'reorder_qty',
    header: 'Reorder quantity',
    cell: ({ getValue }) => (
      <span className='tabular-nums'>
        {(getValue() as number).toLocaleString()}
      </span>
    ),
    meta: { minWidth: 80, maxWidth: 128, },
  },
];

export function PerformanceCard({ sales, forecast, isLoading }: {
  sales: SalesAnalytics | null,
  forecast: ItemForecast[] | null,
  isLoading: boolean,
}) {
  const salesOverTimeConfig: ChartConfig = {
    sold_units: {
      label: 'Sold units',
      color: CHART_COLORS[0],
    },
    unsold_units: {
      label: 'Unsold units',
      color: CHART_COLORS[1],
    },
  } satisfies ChartConfig;

  const topRevenueItemsConfig: ChartConfig = {
    revenue: {
      label: 'Revenue',
      color: CHART_COLORS[0],
    },
  } satisfies ChartConfig;

  const salesOverTimeData =
    sales?.performance_over_time.labels.map((label, i) => ({
      date: label,
      sold_units: sales?.performance_over_time.sold_units[i] ?? 0,
      unsold_units: sales?.performance_over_time.unsold_units[i] ?? 0,
    })) ?? [];

  const topRevenueItemsData =
    sales?.most_bought_items
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)
      .map((item) => ({
        name: item.brand || item.name,
        revenue: item.revenue,
      })) ?? [];

  const forecastData = useMemo(() => forecast ?? [], [forecast]);

  const forecastTable = useReactTable({
    columns,
    data: forecastData,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) return (
    <Card className='
      flex-1 min-h-0 min-w-0 max-h-full max-w-full rounded-xl
      bg-neutral-50 border border-neutral-900 shadow-md
    '>
      <CardHeader>
        <Typography
          variant='heading3'
          weight='medium'
          className='text-xl md:text-2xl'
        >
          Performance analytics
        </Typography>
      </CardHeader>
      <CardContent className='flex-1 min-h-0 min-w-0 max-h-full max-w-full grid grid-rows-2 gap-5'>
        <div className='flex-1 min-h-0 min-w-0 max-h-full max-w-full grid grid-cols-2 gap-5'>
          <Skeleton className='flex-1' />
          <Skeleton className='flex-1' />
        </div>
        <Skeleton className='flex-1' />
      </CardContent>
    </Card>
  );

  return (
    <Card className='
      flex-1 min-h-0 min-w-0 max-h-full max-w-full rounded-xl
      bg-neutral-50 border border-neutral-900 shadow-md
    '>
      <CardHeader>
        <Typography
          variant='heading3'
          weight='medium'
          className='text-xl md:text-2xl'
        >
          Performance analytics
        </Typography>
      </CardHeader>
      <CardContent className='flex-1 min-h-0 min-w-0 max-h-full max-w-full grid grid-rows-2 gap-5'>
        <div className='flex-1 min-h-0 min-w-0 max-h-full max-w-full grid grid-cols-2 gap-5'>
          <Card className='flex-1 min-h-0 min-w-0 max-h-full max-w-full rounded-xl bg-white border border-neutral-600 shadow-sm'>
            <CardHeader>
              <Typography
                variant='heading4'
                weight='medium'
                className='text-base md:text-lg'
              >
                Sold units over time
              </Typography>
            </CardHeader>
            <CardContent className='flex-1 min-h-0 min-w-0 max-h-full max-w-full'>
              <ChartContainer config={salesOverTimeConfig} className='flex-1 min-h-0 min-w-0 h-full w-full max-h-full max-w-full'>
                <AreaChart data={salesOverTimeData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey='date'
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value: string) => (
                      new Date(value).toLocaleDateString(
                        'en-PH',
                        { month: 'short', day: 'numeric' }
                      )
                    )}
                  />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} width={50} />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        labelFormatter={(value: string) => (
                          new Date(value).toLocaleDateString(
                            'en-PH',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            }
                          )
                        )}
                      />
                    }
                  />
                  <Area
                    dataKey='sold_units'
                    type='natural'
                    stroke='var(--color-chart-5)'
                    strokeWidth={2}
                    dot={{ r: 4, fill: 'var(--color-chart-5)' }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className='flex-1 min-h-0 min-w-0 max-h-full max-w-full rounded-xl bg-white border border-neutral-600 shadow-sm'>
            <CardHeader>
              <Typography
                variant='heading4'
                weight='medium'
                className='text-base md:text-lg'
              >
                Top revenue items
              </Typography>
            </CardHeader>
            <CardContent className='flex-1 min-h-0 min-w-0 max-h-full max-w-full'>
              <ChartContainer config={topRevenueItemsConfig} className='flex-1 min-h-0 min-w-0 h-full w-full max-h-full max-w-full'>
                <BarChart data={topRevenueItemsData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey='name'
                    hide={true}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 11 }}
                    interval={0}
                    angle={-20}
                    textAnchor='end'
                    height={50}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    width={60}
                    tickFormatter={(value) => `₱${(Number(value) / 1000).toFixed(0)}k`}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value) => (new Intl.NumberFormat('en-PH', ({
                          style: 'currency',
                          currency: 'PHP',
                        })).format(Number(value)))}
                      />
                    }
                  />
                  <Bar dataKey='revenue' fill='var(--color-chart-5)' radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
        <ScrollArea
          className='
            flex-1 min-h-0 min-w-0 max-h-full max-w-full rounded-xl
            bg-white border border-neutral-600 shadow-sm
            flex flex-col overflow-hidden
          '
        >
          <Table className='w-full max-w-full bg-white'>
            <TableHeader className='bg-neutral-200 sticky top-0'>
              {forecastTable.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className='border-neutral-300'>
                  {headerGroup.headers.map((header) => {
                    const meta = header.column.columnDef.meta as {
                      minWidth?: number;
                      maxWidth?: number;
                    } | undefined;
                    return (
                      <TableHead
                        key={header.id}
                        className='text-sm font-semibold h-9 px-3'
                        style={{
                          minWidth: meta?.minWidth,
                          maxWidth: meta?.maxWidth,
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )
                        }
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody className='bg-white'>
              {forecastTable.getRowModel().rows.length > 0
                ? forecastTable.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} className='border-neutral-200 h-9'>
                    {row.getVisibleCells().map((cell) => {
                      const meta = cell.column.columnDef.meta as {
                        minWidth?: number,
                        maxWidth?: number,
                      } | undefined;
                      return (
                        <TableCell
                          key={cell.id}
                          className='text-sm px-3 py-1.5'
                          style={{
                            minWidth: meta?.minWidth,
                            maxWidth: meta?.maxWidth,
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className='h-20 text-center text-sm text-muted-foreground'
                    >
                      No forecast data available
                    </TableCell>
                  </TableRow>
                )
              }
            </TableBody>
          </Table>
          <ScrollBar orientation='vertical' />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
