'use client';

import { useEffect } from 'react';
import { NotificationsModal } from '@/components/features';
import {
  useAuth,
  InventorySearchProvider,
  NotificationProvider,
} from '@/contexts';
import type { ReactNode } from 'react';

export default function Layout(
  { admin, employee }:
  { admin: ReactNode; employee: ReactNode; }
) {
  const { isAuthenticated, isLoading, isInitialized, role, refresh } = useAuth();

  useEffect(() => {
    if (isInitialized && !isLoading && isAuthenticated && !role)
      refresh();
  }, [isAuthenticated, isLoading, isInitialized, role, refresh]);

  if (!isInitialized || isLoading || !role) return null;

  return (
    <InventorySearchProvider>
      <NotificationProvider>
        <div className='
          min-h-screen min-w-screen
          flex
        bg-neutral-100
        '>
          {role === 'admin' ? admin : employee}
        </div>
        <NotificationsModal />
      </NotificationProvider>
    </InventorySearchProvider>
  );
}
