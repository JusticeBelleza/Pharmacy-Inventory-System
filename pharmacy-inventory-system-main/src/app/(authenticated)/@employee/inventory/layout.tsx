import { PageHeader, TabNavigation } from '@/components/features';
import type { ReactNode } from 'react';

const tabs = [
  { label: 'All items', href: '/inventory/all-items' },
  { label: 'Item requests', href: '/inventory/requests' },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className='
      h-full w-full  min-h-0 min-w-0 max-h-full max-w-full
      flex flex-col gap-5
    '>
      <PageHeader title='Inventory'>
        <TabNavigation tabs={tabs} />
      </PageHeader>
      <div className='h-full w-full min-h-0 min-w-0 max-h-full max-w-full'>
        {children}
      </div>
    </div>
  );
}
