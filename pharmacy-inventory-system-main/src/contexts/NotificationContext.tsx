'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useAuth } from '@/contexts';
import { apiGet } from '@/lib';
import type { ReactNode } from 'react';
import type {
  Notification,
  NotificationContextType,
  NotificationSummary,
  NotificationsResponse,
} from '@/types';

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

const EMPTY_SUMMARY: NotificationSummary = {
  total: 0,
  expired_count: 0,
  expiring_soon_count: 0,
  low_stock_count: 0,
  total_revenue: 0,
};

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [summary, setSummary] = useState<NotificationSummary>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiGet<NotificationsResponse>('/notifications');

      setNotifications(data.notifications ?? []);
      setSummary(data.summary ?? EMPTY_SUMMARY);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
      setError(
        error instanceof Error
          ? error.message
          : 'Failed to load notifications'
      );
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        summary: summary!,
        isLoading,
        error,
        isOpen,
        open,
        close,
        refresh: fetchNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);

  if (context === undefined) throw new Error(
    'useNotifications must be used within a NotificationProvider'
  );

  return context;
}
