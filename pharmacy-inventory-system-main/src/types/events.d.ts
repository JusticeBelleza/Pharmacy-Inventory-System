export type CalendarEventType =
  | 'expired'
  | 'expiring_soon'
  | 'expiring_14_days'
  | 'expiring_later';

export type CalendarEventBadgeVariant =
  | 'destructive'
  | 'warning'
  | 'secondary'
  | 'default';

export type CalendarEventFilter =
  | 'all'
  | 'month'
  | 'expired'
  | 'expiring_soon'
  | 'expiring_14_days'
  | 'expiring_later';

export interface CalendarEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  type: CalendarEventType;
  badge_variant: CalendarEventBadgeVariant;
  item_id: number;
  generic_name: string;
  brand_name: string;
  quantity: number;
}

export interface CalendarSummary {
  total_events: number;
  expired_count: number;
  expiring_soon_count: number;
  expiring_14_days_count: number;
  expiring_later_count: number;
}

export interface CalendarEventsResponse {
  events: CalendarEvent[];
  summary: CalendarSummary;
  timestamp: string;
}
