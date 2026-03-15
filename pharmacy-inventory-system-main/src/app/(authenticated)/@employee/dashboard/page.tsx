'use client';

import { useCallback, useEffect, useState } from 'react';
import { DateLib } from 'react-day-picker';
import {
  EventsCard,
  InventoryReportExport,
  KpiCard,
  PageHeader,
  PerformanceCard,
} from '@/components/features';
import { apiGet } from '@/lib';
import type {
  CalendarEventsResponse,
  DashboardStatsResponse,
  ExpiryReport,
  ItemForecast,
  SalesAnalytics,
  StockSummary,
} from '@/types';

export default function Page() {
  const [stock, setStock] = useState<StockSummary | null>(null);
  const [sales, setSales] = useState<SalesAnalytics | null>(null);
  const [forecast, setForecast] = useState<ItemForecast[] | null>(null);
  const [report, setReport] = useState<ExpiryReport | null>(null);
  const [events, setEvents] = useState<CalendarEventsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async() => {
    setIsLoading(true);

    try {
      const [statsResponse, eventsResponse] = await Promise.all([
        apiGet<DashboardStatsResponse>('/inventory/dashboard/stats'),
        apiGet<CalendarEventsResponse>('/calendar/events'),
      ]);

      setStock(statsResponse.reports.stock_summary);
      setSales(statsResponse.reports.sales_analytics);
      setForecast(statsResponse.reports.item_forecast);
      setReport(statsResponse.reports.expiry_report);
      setEvents(eventsResponse);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const kpiData = [
    {
      title: 'Expired items',
      value: report?.to_be_removed_expired ?? 0,
      format: (value: number) => value.toLocaleString(),
    },
    {
      title: 'Expiring items',
      value: (
        (report?.almost_expired_1_week ?? 0) +
        (report?.almost_expired_2_weeks ?? 0) +
        (report?.expiring_30_days ?? 0)
      ),
      format: (value: number) => value.toLocaleString(),
    },
    {
      title: 'Low on stock',
      value: stock?.low_stock_count ?? 0,
      format: (value: number) => value.toLocaleString(),
    },
    {
      title: 'All items',
      value: stock?.total_items_in_stock ?? 0,
      format: (value: number) => value.toLocaleString(),
    },
    {
      title: `Revenue (${new DateLib().format(new Date(), 'MMM')})`,
      value: stock?.total_revenue ?? 0,
      format: (value: number) => new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
      }).format(value),
    },
  ];

  return (
    <div className='
      flex-1 min-h-0 min-w-0 max-h-full max-w-full
      flex flex-col gap-5
    '>
      <PageHeader title='Dashboard'>
        <div className='flex flex-1 items-center justify-end'>
          <InventoryReportExport />
        </div>
      </PageHeader>
      <main className='
        flex-1 min-h-0 min-w-0 max-h-full max-w-full
        grid grid-cols-9 gap-5
      '>
        <div className='
          flex-1 min-h-0 min-w-0 max-h-full max-w-full col-span-7
          flex flex-col gap-5
        '>
          <div className='h-40 grid grid-cols-5 gap-5'>
            {kpiData.map((data) => (
              <KpiCard
                key={data.title}
                title={data.title}
                value={data.value}
                format={data.format}
                isLoading={isLoading}
              />
            ))}
          </div>
          <PerformanceCard sales={sales} forecast={forecast} isLoading={isLoading} />
        </div>
        <EventsCard data={events} isLoading={isLoading} />
      </main>
    </div>
  );
}
