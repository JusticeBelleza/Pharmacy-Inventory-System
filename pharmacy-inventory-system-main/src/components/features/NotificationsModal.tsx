'use client';

import { Refresh04Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Empty,
  EmptyHeader,
  EmptyMedia,
  ScrollArea,
  Skeleton,
  Typography,
} from '@/components/ui';
import { useNotifications } from '@/contexts';
import type { Notification, NotificationBadgeVariant } from '@/types';

type NotificationType = Notification['type'];

const TYPE_LABELS: Record<NotificationType, string> = {
  expired: 'Expired item',
  expiring_soon: 'Expiring soon',
  low_stock: 'Low stock',
};

const BADGE_CLASSES: Record<NotificationBadgeVariant | 'default', string | undefined> = {
  destructive: 'bg-destructive/10 text-destructive',
  warning: 'bg-amber-500/10 text-amber-600',
  secondary: undefined,
  default: 'bg-neutral-500/10 text-neutral-600',
};

const TYPE_BORDER_COLORS: Record<NotificationType, string> = {
  expired: 'border-l-red-500',
  expiring_soon: 'border-l-amber-500',
  low_stock: 'border-l-blue-400',
};

export function NotificationsModal() {
  const {
    notifications,
    summary,
    isLoading,
    error,
    isOpen,
    close,
    refresh,
  } = useNotifications();

  const hasNotifications = notifications.length > 0;

  const notificationsByType = notifications.reduce<Record<NotificationType, Notification[]>>(
    (acc, notification) => {
      acc[notification.type] = acc[notification.type] || [];
      acc[notification.type].push(notification);
      return acc;
    },
    {
      expired: [],
      expiring_soon: [],
      low_stock: [],
    }
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent
        className='
          sm:max-w-xl max-w-xl w-full
          h-[480px] sm:h-[520px]
          flex flex-col
        '
      >
        <DialogHeader>
          <DialogTitle>
            Notifications {summary?.total ? `(${summary.total})` : ''}
          </DialogTitle>
          <DialogDescription>
            Inventory alerts that require your attention.
          </DialogDescription>
        </DialogHeader>

        <div className='mt-3 flex flex-col gap-3 flex-1 min-h-0'>
          {isLoading && (
            <div className='flex flex-col gap-2'>
              <Skeleton className='h-8 w-2/3' />
              <Skeleton className='h-24 w-full' />
              <Skeleton className='h-24 w-full' />
            </div>
          )}

          {!isLoading && error && (
            <Empty className='flex-1 min-h-0'>
              <EmptyHeader>
                <EmptyMedia />
                <Typography variant='small' weight='medium'>
                  Failed to load notifications
                </Typography>
                <Typography variant='mini' className='text-muted-foreground'>
                  {error}
                </Typography>
              </EmptyHeader>
              <Button variant='secondary' size='lg' onClick={refresh}>
                Retry
                <HugeiconsIcon icon={Refresh04Icon} className='stroke-2' />
              </Button>
            </Empty>
          )}

          {!isLoading && !error && !hasNotifications && (
            <Empty className='flex-1 min-h-0'>
              <EmptyHeader>
                <EmptyMedia />
                <Typography variant='small' weight='medium'>
                  You&apos;re all caught up
                </Typography>
                <Typography variant='mini' className='text-muted-foreground'>
                  There are currently no inventory alerts that need your attention.
                </Typography>
              </EmptyHeader>
            </Empty>
          )}

          {!isLoading && !error && hasNotifications && (
            <>
              <div className='flex items-center justify-start'>
                <Button
                  variant='secondary'
                  size='lg'
                  onClick={refresh}
                >
                  Refresh
                  <HugeiconsIcon icon={Refresh04Icon} className='stroke-2' />
                </Button>
              </div>

              <div className='flex-1 min-h-0'>
                <ScrollArea className='h-full'>
                  <div className='pr-3'>
                    <Accordion
                      type='multiple'
                      className='border-none'
                    >
                      {(Object.keys(TYPE_LABELS) as NotificationType[]).map((type) => {
                        const items = notificationsByType[type];
                        const count =
                          type === 'expired'
                            ? summary?.expired_count ?? items.length
                            : type === 'expiring_soon'
                            ? summary?.expiring_soon_count ?? items.length
                            : summary?.low_stock_count ?? items.length;

                        return (
                          <AccordionItem key={type} value={type}>
                            <AccordionTrigger>
                              <div className='flex items-center gap-2'>
                                <Typography variant='small' weight='medium'>
                                  {TYPE_LABELS[type]}
                                </Typography>
                                <Badge variant='outline'>
                                  {count}
                                </Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className='flex flex-col gap-2 py-2'>
                                {items.length > 0 ? (
                                  items.map((notification) => (
                                    <NotificationCard
                                      key={notification.id}
                                      notification={notification}
                                    />
                                  ))
                                ) : (
                                  <Typography
                                    variant='mini'
                                    className='text-neutral-400 text-center py-4'
                                  >
                                    No notifications in this category.
                                  </Typography>
                                )}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>
                </ScrollArea>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function NotificationCard({ notification }: { notification: Notification }) {
  const label = TYPE_LABELS[notification.type];
  const borderClass = TYPE_BORDER_COLORS[notification.type];
  const badgeVariant = notification.badge_variant ?? 'secondary';
  const badgeClass = BADGE_CLASSES[badgeVariant] ?? BADGE_CLASSES.default;

  return (
    <div
      className={`
        rounded-md border border-neutral-200 border-l-4 ${borderClass}
        bg-accent px-3 py-2.5 flex flex-col gap-1
      `}
    >
      <div className='flex items-start justify-between gap-2'>
        <Badge variant={badgeVariant} className={badgeClass}>
          {label ?? notification.title}
        </Badge>
        <Typography variant='mini' className='text-neutral-500 shrink-0'>
          Item ID: <span className='font-bold'>{notification.item_id}</span>
        </Typography>
      </div>
      <Typography variant='mini' weight='medium'>
        {notification.title}
      </Typography>
      {notification.description && (
        <Typography variant='mini' className='text-muted-foreground'>
          {notification.description}
        </Typography>
      )}
    </div>
  );
}
