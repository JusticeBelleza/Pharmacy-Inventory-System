'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts';
import type { ReactNode } from 'react';

const PUBLIC_ROUTES = ['/login', '/reset'];
const AUTH_ONLY_ROUTES = ['/login', '/reset'];

export function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading, isInitialized } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isPublicRoute = PUBLIC_ROUTES.some(route => pathname.startsWith(route));
  const isAuthOnlyRoute = AUTH_ONLY_ROUTES.some(route => pathname.startsWith(route));
  const isReady = isInitialized && !isLoading;
  const shouldRedirectToLogin = isReady && !isAuthenticated && !isPublicRoute;
  const shouldRedirectToDashboard = isReady && isAuthenticated && isAuthOnlyRoute;

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (shouldRedirectToLogin) router.replace('/login');
    else if (shouldRedirectToDashboard) router.replace('/dashboard');
  }, [
    isInitialized,
    isLoading,
    shouldRedirectToLogin,
    shouldRedirectToDashboard,
    pathname,
    router,
    isAuthenticated,
    isPublicRoute,
    isAuthOnlyRoute
  ]);

  if (!isInitialized || isLoading) return null;
  if (shouldRedirectToLogin || shouldRedirectToDashboard) return null;

  return <>{children}</>;
}
