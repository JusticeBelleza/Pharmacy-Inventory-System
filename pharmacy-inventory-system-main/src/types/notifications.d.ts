export type NotificationBadgeVariant =
  | 'destructive'
  | 'warning'
  | 'secondary';

export type NotificationType =
  | 'expired'
  | 'expiring_soon'
  | 'low_stock';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  item_id: number;
  badge_variant: NotificationBadgeVariant;
}

export interface NotificationSummary {
  total: number;
  expired_count: number;
  expiring_soon_count: number;
  low_stock_count: number;
  total_revenue: number;
}

export interface NotificationsResponse {
  notifications: Notification[];
  summary: NotificationSummary;
}

export interface NotificationContextType {
  notifications: Notification[];
  summary: NotificationSummary;
  error: string | null;
  isLoading: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  refresh: () => Promise<void>;
}
