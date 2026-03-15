import { EmployeeSidebar } from '@/components/features';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode; }) {
  return (
    <>
      <EmployeeSidebar />
      <div className='
        h-screen w-full min-h-0 min-w-0 max-h-full max-w-full p-10
        flex gap-5
      '>
        {children}
      </div>
    </>
  );
}
