'use client';

import { Logout05Icon, Notification02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Badge,
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typography,
} from '@/components/ui';
import { useAuth, useNotifications } from '@/contexts';
import type { IconSvgElement } from '@hugeicons/react';
import type { SidebarAction, SidebarRoute } from '@/types';

function SidebarNavItem({ route }: { route: SidebarRoute }) {
  const pathname = usePathname();
  const current = pathname.startsWith(route.path);
  return (
    <Link
      href={route.path}
      className={`
        h-24 w-24 rounded-3xl
        ${current && 'bg-sidebar-primary/10'} ${!current && 'hover:bg-sidebar-accent'}
        flex flex-col items-center justify-center gap-2
      `}
    >
      <HugeiconsIcon
        aria-label={route.name}
        icon={route.icon}
        className={`
          size-8 stroke-2
          ${current && 'text-sidebar-primary fill-sidebar-primary/20'}
        `}
      />
      <Typography
        variant='small'
        weight='medium'
        className={`${current && 'text-sidebar-primary'} text-center`}
      >
        {route.name}
      </Typography>
    </Link>
  );
}

function SidebarActionItem({ action }: { action: SidebarAction }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={action.func}
          variant={`${action.type === 'danger' && 'destructive' || 'ghost'}`}
          className={`
            h-24 w-24 p-2 rounded-3xl cursor-pointer
            bg-transparent ${action.type === 'danger' && 'hover:bg-destructive/10' || 'hover:bg-accent'}
            flex items-center justify-center relative
          `}
        >
          <HugeiconsIcon
            aria-label={action.name}
            icon={action.icon}
            className={`
              size-8 stroke-2
              ${action.type === 'danger' && 'text-destructive'}
            `}
          />
          {action.badge && (
            <Badge
              variant='destructive'
              className='absolute top-4 left-12 text-sm'
            >
              {action.badge > 99 ? '99+' : action.badge}
            </Badge>
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side='right'>
        <Typography variant='small' weight='medium'>
          {action.name}
        </Typography>
      </TooltipContent>
    </Tooltip>
  );
}

export function Sidebar({ routes }: { routes: SidebarRoute[] }) {
  const { logout } = useAuth();
  const { open, summary } = useNotifications();

  return (
    <aside className='
      h-screen w-36 p-6
      bg-white border-r-2 border-neutral-400 shadow-2xl
      flex flex-col content-center justify-start gap-8
    '>
      <header className='w-full p-4'>
        <Image src='/logo.webp' alt='Logo' width={64} height={64} />
      </header>
      <nav className='w-full flex flex-col gap-2'>
        {
          routes.map((route, id) => (<SidebarNavItem key={id} route={route} />))
        }
      </nav>
      <footer className='w-full flex flex-col content-center justify-end mt-auto'>
        <SidebarActionItem action={{
            func: open,
            name:
              'Notifications' + (
                summary?.total ?
                ` (${summary.total > 99 ? '99+' : summary.total})` : ''
              ),
            icon: Notification02Icon,
            type: 'default',
            badge: summary?.total,
          }}
        />
        <SidebarActionItem action={{
            func: logout,
            name: 'Logout',
            icon: Logout05Icon,
            type: 'danger',
          }}
        />
      </footer>
    </aside>
  );
}
