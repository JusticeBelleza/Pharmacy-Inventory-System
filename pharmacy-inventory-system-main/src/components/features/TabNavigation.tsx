'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib';
import type { Tab } from '@/types';

export function TabNavigation({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();

  return (
    <nav
      className='
        h-14 p-2 rounded-lg
        bg-white border border-neutral-600 shadow-sm
        inline-flex items-center gap-2
      '
    >
      {tabs.map((tab, id) => (
        <Link
          key={id}
          href={tab.href}
          className={cn(
            'px-6 py-2 rounded-md text-center text-base font-medium transition-all',
            pathname.startsWith(tab.href)
              ? 'bg-primary/10 text-primary'
              : 'text-foreground hover:bg-accent hover:text-foreground/80'
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
