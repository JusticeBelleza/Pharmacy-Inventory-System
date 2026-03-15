'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  Badge,
  Calendar,
  Card,
  CardContent,
  CardHeader,
  ScrollArea,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Typography,
} from '@/components/ui';
import type { DateRange } from 'react-day-picker';
import type {
  CalendarEvent,
  CalendarEventFilter,
  CalendarEventsResponse,
} from '@/types';

const EVENT_LABELS: Record<string, string> = {
  expired: 'Already expired',
  expiring_soon: 'Expiring in 7 days',
  expiring_14_days: 'Expiring in 14 days',
  expiring_later: 'Expiring in 30 days',
};

const EVENT_CLASSES: Record<string, string | undefined> = {
  destructive: undefined,
  warning: undefined,
  secondary: 'bg-blue-500/10 text-blue-600',
  default: 'bg-neutral-500/10 text-neutral-600',
};

const BORDER_COLORS: Record<string, string> = {
  expired: 'border-l-red-500',
  expiring_soon: 'border-l-amber-500',
  expiring_14_days: 'border-l-blue-400',
  expiring_later: 'border-l-neutral-400',
};

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function getDateRangeForFilter(filter: CalendarEventFilter): DateRange | undefined {
  const today = startOfDay(new Date());

  switch (filter) {
    case 'expired':
      return { from: undefined, to: today };
    case 'expiring_soon':
      return { from: addDays(today, 1), to: addDays(today, 7) };
    case 'expiring_14_days':
      return { from: addDays(today, 1), to: addDays(today, 14) };
    case 'expiring_later':
      return { from: addDays(today, 1), to: addDays(today, 30) };
    case 'month':
      return { from: startOfMonth(today), to: endOfMonth(today) };
    case 'all':
    default:
      return undefined;
  }
}

function EventCard({ event }: { event: CalendarEvent }) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-PH', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className={`
      rounded-md border border-neutral-200 border-l-4 ${BORDER_COLORS[event.type]}
      bg-accent px-3 py-2.5 flex flex-col gap-1
    `}>
      <div className='flex items-start justify-between gap-2'>
        <Badge
          variant={event.badge_variant}
          className={EVENT_CLASSES[event.badge_variant]}
        >
          {EVENT_LABELS[event.type] ?? event.title}
        </Badge>
        <Typography variant='mini' className='text-neutral-500 shrink-0'>
          {formattedDate}
        </Typography>
      </div>
      <Typography variant='mini'>
        Item quantity: <span className='font-bold'>{event.quantity}</span>
      </Typography>
      {event.generic_name && (
        <Typography variant='mini'>
          Generic name: <span className='font-bold'>{event.generic_name}</span>
        </Typography>
      )}
      {event.brand_name && (
        <Typography variant='mini'>
          Brand name: <span className='font-bold'>{event.brand_name}</span>
        </Typography>
      )}
    </div>
  );
}

export function EventsCard({ data, isLoading }: {
  data: CalendarEventsResponse | null;
  isLoading: boolean;
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const maxDate = useMemo(() => endOfMonth(addDays(today, 32)), [today]);

  const [range, setRange] = useState<DateRange | undefined>(undefined);
  const [filter, setFilter] = useState<CalendarEventFilter>('all');

  const handleFilterChange = useCallback((value: string) => {
    const newFilter = value as CalendarEventFilter;
    setFilter(newFilter);
    setRange(getDateRangeForFilter(newFilter));
  }, []);

  const filteredEvents = useMemo(() => {
    if (!data?.events) return [];

    let events = data.events;

    switch (filter) {
      case 'expired':
        events = events.filter((e) => e.type === 'expired');
        break;
      case 'expiring_soon':
        events = events.filter((e) => e.type === 'expiring_soon');
        break;
      case 'expiring_14_days':
        events = events.filter((e) =>
          e.type === 'expiring_soon' || e.type === 'expiring_14_days'
        );
        break;
      case 'expiring_later':
        events = events.filter((e) =>
          e.type === 'expiring_soon' ||
          e.type === 'expiring_14_days' ||
          e.type === 'expiring_later'
        );
        break;
    }

    if (range?.from || range?.to) {
      const rangeFrom = range.from ? startOfDay(range.from) : null;
      const rangeTo = range.to ? startOfDay(range.to) : null;

      events = events.filter((event) => {
        const eventDate = startOfDay(new Date(event.date));
        if (rangeFrom && eventDate < rangeFrom) return false;
        if (rangeTo && eventDate > rangeTo) return false;
        return true;
      });
    }

    return events;
  }, [data?.events, filter, range]);

  return (
    <Card className='
      h-full min-h-0 min-w-0 max-h-full col-span-2 rounded-xl
      bg-neutral-50 border border-neutral-900 shadow-md gap-5
    '>
      <CardHeader className='w-full'>
        <Calendar
          fixedWeeks
          mode='range'
          selected={range}
          onSelect={setRange}
          toDate={maxDate}
          className='w-full bg-transparent p-0'
        />
      </CardHeader>
      <CardContent className='flex-1 min-h-0 flex flex-col gap-2.5'>
        {isLoading ? (
          <Skeleton className='flex-1' />
        ) : (
            <>
              <div className='flex items-center justify-between gap-2'>
                <Select
                  value={filter}
                  onValueChange={handleFilterChange}
                >
                  <SelectTrigger className='rounded-md bg-white border-neutral-400'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Item filter</SelectLabel>
                      <SelectItem value='all'>All items</SelectItem>
                      <SelectItem value='month'>Current month</SelectItem>
                      <SelectItem value='expired'>Already expired</SelectItem>
                      <SelectItem value='expiring_soon'>Expiring within 7 days</SelectItem>
                      <SelectItem value='expiring_14_days'>Expiring within 14 days</SelectItem>
                      <SelectItem value='expiring_later'>Expiring within 30 days</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Typography variant='mini' className='shrink-0'>
                  <span className='font-bold'>{filteredEvents.length}</span>
                  {' '}items
                </Typography>
              </div>
              <ScrollArea className='flex-1 min-h-0'>
                <div className='flex flex-col gap-2.5 pr-3'>
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))
                  ) : (
                    <Typography variant='mini' className='text-neutral-400 text-center py-6'>
                      No items found
                    </Typography>
                  )}
                </div>
              </ScrollArea>
            </>
        )}
      </CardContent>
    </Card>
  );
}
